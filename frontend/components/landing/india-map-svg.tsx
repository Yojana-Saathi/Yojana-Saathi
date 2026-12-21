"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { Feature, FeatureCollection, Geometry, Position } from "geojson";
import polylabel from "polylabel";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { STATE_BY_TOPO_NAME, type StateMeta } from "@/lib/india-states";
import { YojanaBuffer } from "@/components/ui/yojana-buffer";

const VIEW_W = 600;
const VIEW_H = 660;

interface StateProperties {
  st_nm?: string;
  st_code?: string;
}

interface ComputedStateFeature {
  meta: StateMeta;
  geo: Feature<Geometry, StateProperties>;
  d: string;
  bounds: [[number, number], [number, number]];
  pin: [number, number];
}

export interface IndiaMapSvgProps {
  selectedCode: string | null;
  onSelect: (code: string | null) => void;
  schemeCounts: Record<string, number>;
  reducedMotion: boolean;
  isMobile: boolean;
  lang: "en" | "hi";
}

function ringArea(ring: number[][]): number {
  let area = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    area += (ring[j][0] + ring[i][0]) * (ring[j][1] - ring[i][1]);
  }
  return Math.abs(area / 2);
}

function projectRing(
  ring: Position[],
  proj: (coords: [number, number]) => [number, number] | null
): number[][] {
  const out: number[][] = [];
  for (const pt of ring) {
    const p = proj([pt[0], pt[1]]);
    if (p && Number.isFinite(p[0]) && Number.isFinite(p[1])) {
      out.push(p);
    }
  }
  return out;
}

function computeVisualCenter(
  geom: Geometry,
  proj: (coords: [number, number]) => [number, number] | null,
  fallbackCentroid: [number, number]
): [number, number] {
  try {
    if (geom.type === "Polygon") {
      const rings = geom.coordinates
        .map((r) => projectRing(r, proj))
        .filter((r) => r.length >= 4);
      if (rings.length > 0) {
        const pt = polylabel(rings, 0.5);
        if (Number.isFinite(pt[0]) && Number.isFinite(pt[1])) {
          return [pt[0], pt[1]];
        }
      }
    } else if (geom.type === "MultiPolygon") {
      let bestRings: number[][][] | null = null;
      let bestArea = -1;
      for (const poly of geom.coordinates) {
        const rings = poly
          .map((r) => projectRing(r, proj))
          .filter((r) => r.length >= 4);
        if (rings.length === 0) continue;
        const area = ringArea(rings[0]);
        if (area > bestArea) {
          bestArea = area;
          bestRings = rings;
        }
      }
      if (bestRings) {
        const pt = polylabel(bestRings, 0.5);
        if (Number.isFinite(pt[0]) && Number.isFinite(pt[1])) {
          return [pt[0], pt[1]];
        }
      }
    }
  } catch {
    // Fall back to d3 centroid if polygon is degenerate
  }
  return fallbackCentroid;
}

export function IndiaMapSvg({
  selectedCode,
  onSelect,
  schemeCounts,
  reducedMotion,
  isMobile,
  lang,
}: IndiaMapSvgProps) {
  const [topology, setTopology] = useState<Topology | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);

  const cameraRef = useRef<SVGGElement>(null);
  const pinRef = useRef<SVGGElement>(null);
  const pulseRef = useRef<SVGCircleElement>(null);
  const hasPinMountedRef = useRef(false);
  const camStateRef = useRef({ x: 0, y: 0, k: 1 });
  const pinStateRef = useRef({ x: 0, y: 0, k: 1, opacity: 0 });

  useEffect(() => {
    let active = true;
    fetch("/data/india-states.topo.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load India map data");
        return res.json();
      })
      .then((data: Topology) => {
        if (active) setTopology(data);
      })
      .catch(() => {
        if (active) setLoadError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const computedStates = useMemo<ComputedStateFeature[]>(() => {
    if (!topology) return [];
    const statesObj = topology.objects.states as GeometryCollection<StateProperties>;
    if (!statesObj) return [];

    const fc = feature(topology, statesObj) as FeatureCollection<Geometry, StateProperties>;

    const mainlandFeatures = fc.features.filter((f) => {
      const name = (f.properties?.st_nm || "").toLowerCase();
      const meta = STATE_BY_TOPO_NAME.get(name);
      return meta && !meta.inset;
    });

    const mainlandCollection: FeatureCollection<Geometry, StateProperties> = {
      type: "FeatureCollection",
      features: mainlandFeatures,
    };

    const mainlandProj = geoMercator().fitExtent(
      [
        [24, 24],
        [VIEW_W - 24, VIEW_H - 36],
      ],
      mainlandCollection
    );
    const mainlandPath = geoPath(mainlandProj);

    const ldFeature = fc.features.find(
      (f) => STATE_BY_TOPO_NAME.get((f.properties?.st_nm || "").toLowerCase())?.inset === "lakshadweep"
    );
    const anFeature = fc.features.find(
      (f) => STATE_BY_TOPO_NAME.get((f.properties?.st_nm || "").toLowerCase())?.inset === "andaman"
    );

    const ldProj = ldFeature
      ? geoMercator().fitExtent(
          [
            [36, 512],
            [114, 606],
          ],
          ldFeature
        )
      : mainlandProj;
    const ldPath = geoPath(ldProj);

    const anProj = anFeature
      ? geoMercator().fitExtent(
          [
            [474, 476],
            [564, 606],
          ],
          anFeature
        )
      : mainlandProj;
    const anPath = geoPath(anProj);

    const items: ComputedStateFeature[] = [];
    for (const geo of fc.features) {
      const stName = (geo.properties?.st_nm || "").toLowerCase();
      const meta = STATE_BY_TOPO_NAME.get(stName);
      if (!meta) continue;

      const activeProj =
        meta.inset === "lakshadweep"
          ? ldProj
          : meta.inset === "andaman"
            ? anProj
            : mainlandProj;
      const activePath =
        meta.inset === "lakshadweep"
          ? ldPath
          : meta.inset === "andaman"
            ? anPath
            : mainlandPath;

      const d = activePath(geo) || "";
      const bounds = activePath.bounds(geo);
      const centroid = activePath.centroid(geo);
      const safeCentroid: [number, number] = [
        Number.isFinite(centroid[0]) ? centroid[0] : (bounds[0][0] + bounds[1][0]) / 2,
        Number.isFinite(centroid[1]) ? centroid[1] : (bounds[0][1] + bounds[1][1]) / 2,
      ];
      const pin = computeVisualCenter(geo.geometry, activeProj, safeCentroid);

      items.push({ meta, geo, d, bounds, pin });
    }

    return items;
  }, [topology]);

  const selectedFeature = useMemo(
    () => computedStates.find((s) => s.meta.code === selectedCode) ?? null,
    [computedStates, selectedCode]
  );

  const hoveredFeature = useMemo(
    () => computedStates.find((s) => s.meta.code === hoveredCode) ?? null,
    [computedStates, hoveredCode]
  );

  // Coordinated camera + pin animation (~700ms, power2.inOut, no bounce)
  useEffect(() => {
    const camEl = cameraRef.current;
    const pinEl = pinRef.current;
    if (!camEl) return;

    const dur = reducedMotion ? 0 : 0.7;

    const applyCam = () => {
      const { x, y, k } = camStateRef.current;
      camEl.setAttribute(
        "transform",
        `translate(${x.toFixed(2)}, ${y.toFixed(2)}) scale(${k.toFixed(4)})`
      );
    };

    const applyPin = () => {
      if (!pinEl) return;
      const { x, y, k, opacity } = pinStateRef.current;
      pinEl.setAttribute(
        "transform",
        `translate(${x.toFixed(2)}, ${y.toFixed(2)}) scale(${k.toFixed(4)})`
      );
      pinEl.style.opacity = String(opacity);
    };

    if (!selectedFeature) {
      gsap.to(camStateRef.current, {
        x: 0,
        y: 0,
        k: 1,
        duration: dur,
        ease: "power2.inOut",
        overwrite: "auto",
        onUpdate: applyCam,
      });
      if (pinEl) {
        gsap.to(pinStateRef.current, {
          opacity: 0,
          duration: reducedMotion ? 0 : 0.25,
          ease: "power2.out",
          overwrite: "auto",
          onUpdate: applyPin,
        });
      }
      return;
    }

    const [[x0, y0], [x1, y1]] = selectedFeature.bounds;
    const bw = Math.max(14, x1 - x0);
    const bh = Math.max(14, y1 - y0);
    const maxScale = isMobile ? 2.5 : 4.0;
    const fitScale = 0.62 / Math.max(bw / VIEW_W, bh / VIEW_H);
    const targetScale = Math.max(1.15, Math.min(maxScale, fitScale));

    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    const tx = VIEW_W / 2 - targetScale * cx;
    const ty = VIEW_H / 2 - targetScale * cy;

    gsap.to(camStateRef.current, {
      x: tx,
      y: ty,
      k: targetScale,
      duration: dur,
      ease: "power2.inOut",
      overwrite: "auto",
      onUpdate: applyCam,
    });

    if (pinEl) {
      const [px, py] = selectedFeature.pin;
      const pinScale = 1 / targetScale;

      if (!hasPinMountedRef.current || reducedMotion) {
        pinStateRef.current = { x: px, y: py, k: pinScale, opacity: reducedMotion ? 1 : 0 };
        applyPin();
        hasPinMountedRef.current = true;
      }

      gsap.to(pinStateRef.current, {
        x: px,
        y: py,
        k: pinScale,
        opacity: 1,
        duration: dur,
        ease: "power2.inOut",
        overwrite: "auto",
        onUpdate: applyPin,
        onComplete: () => {
          if (!reducedMotion && pulseRef.current) {
            gsap.fromTo(
              pulseRef.current,
              { scale: 1, opacity: 0.65, transformOrigin: "center center" },
              { scale: 2.1, opacity: 0, duration: 0.55, ease: "power2.out" }
            );
          }
        },
      });
    }
  }, [selectedFeature, reducedMotion, isMobile]);

  if (loadError) {
    return (
      <div className="flex aspect-[10/11] w-full items-center justify-center rounded-2xl border border-ink-navy/15 bg-surface-elevated p-6 text-center text-sm text-slate-blue">
        Unable to load map geometry. Use the state selector above to browse schemes.
      </div>
    );
  }

  if (!topology || computedStates.length === 0) {
    return (
      <YojanaBuffer
        variant="compact"
        title={lang === "hi" ? "भारत कवरेज मानचित्र" : "India Coverage Map"}
        message={
          lang === "hi"
            ? "28 राज्यों और 8 केंद्र शासित प्रदेशों की सीमाएँ लोड हो रही हैं…"
            : "Loading 28 States & 8 UTs…"
        }
        lang={lang}
        className="aspect-[10/11] rounded-2xl border border-ink-navy/10"
      />
    );
  }

  const mainlandStates = computedStates.filter((s) => !s.meta.inset);
  const insetStates = computedStates.filter((s) => Boolean(s.meta.inset));

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-ink-navy/15 bg-surface-elevated">
      {/* Top-right reset button when zoomed in */}
      {selectedFeature && (
        <button
          type="button"
          onClick={() => onSelect(null)}
          className="absolute right-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-ink-navy/20 bg-surface-elevated/95 px-3 py-1.5 text-xs font-semibold text-ink-navy transition-colors hover:border-ink-navy hover:bg-surface-muted cursor-pointer"
        >
          <span aria-hidden="true">↺</span>
          {lang === "hi" ? "पूरा भारत दिखाएँ" : "Show all India"}
        </button>
      )}

      {/* Floating hover label (>= 12px) */}
      {hoveredFeature && (
        <div
          className="pointer-events-none absolute left-3 top-3 z-20 rounded-md bg-ink-navy px-2.5 py-1 text-xs font-semibold text-white"
          aria-hidden="true"
        >
          {lang === "hi" ? hoveredFeature.meta.nameHi : hoveredFeature.meta.name}
          <span className="ml-1.5 text-saffron">
            · {schemeCounts[hoveredFeature.meta.code] ?? 0}
          </span>
        </div>
      )}

      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="block h-auto w-full select-none touch-manipulation"
        role="region"
        aria-label={
          lang === "hi"
            ? "भारत के 28 राज्यों और 8 केंद्र शासित प्रदेशों का इंटरैक्टिव मानचित्र"
            : "Interactive map of India's 28 States and 8 Union Territories"
        }
        onClick={(e) => {
          if (e.target === e.currentTarget && selectedCode) {
            onSelect(null);
          }
        }}
      >
        {/* Subtle warm-paper backdrop */}
        <rect
          x={0}
          y={0}
          width={VIEW_W}
          height={VIEW_H}
          fill="#FBF7F1"
          onClick={() => {
            if (selectedCode) onSelect(null);
          }}
        />

        {/* Single transformable camera group */}
        <g ref={cameraRef}>
          {/* Mainland States & UTs */}
          {mainlandStates.map(({ meta, d }) => {
            const isSelected = selectedCode === meta.code;
            const isHovered = hoveredCode === meta.code;
            const isDimmed = Boolean(selectedCode) && !isSelected;
            const count = schemeCounts[meta.code] ?? 0;

            return (
              <path
                key={meta.code}
                d={d}
                tabIndex={0}
                role="button"
                aria-pressed={isSelected}
                aria-label={`${meta.name} (${meta.type}), ${count} state schemes`}
                vectorEffect="non-scaling-stroke"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(isSelected ? null : meta.code);
                }}
                onMouseEnter={() => setHoveredCode(meta.code)}
                onMouseLeave={() => setHoveredCode((prev) => (prev === meta.code ? null : prev))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(isSelected ? null : meta.code);
                  }
                }}
                style={{ opacity: isDimmed ? 0.55 : 1 }}
                className={cn(
                  "cursor-pointer stroke-white transition-[fill,opacity] duration-200 focus:outline-none focus-visible:stroke-ink-navy focus-visible:stroke-[2px]",
                  isSelected
                    ? "fill-[#FF9933]"
                    : isHovered
                      ? "fill-[#D6E0EE]"
                      : "fill-[#ECE6DB]"
                )}
                strokeWidth={1.1}
                strokeLinejoin="round"
              />
            );
          })}

          {/* Corner Inset Frames: Lakshadweep (bottom-left) & Andaman & Nicobar (bottom-right) */}
          <g>
            <rect
              x={24}
              y={500}
              width={102}
              height={132}
              rx={10}
              fill="#FFFFFF"
              fillOpacity={0.75}
              stroke="#0B1E3D"
              strokeOpacity={0.18}
              vectorEffect="non-scaling-stroke"
            />
            <text
              x={75}
              y={623}
              textAnchor="middle"
              fill="#2C4870"
              fontSize={12}
              fontWeight={600}
            >
              Lakshadweep
            </text>

            <rect
              x={460}
              y={464}
              width={118}
              height={168}
              rx={10}
              fill="#FFFFFF"
              fillOpacity={0.75}
              stroke="#0B1E3D"
              strokeOpacity={0.18}
              vectorEffect="non-scaling-stroke"
            />
            <text
              x={519}
              y={623}
              textAnchor="middle"
              fill="#2C4870"
              fontSize={12}
              fontWeight={600}
            >
              Andaman &amp; Nicobar
            </text>
          </g>

          {/* Inset UT Paths */}
          {insetStates.map(({ meta, d }) => {
            const isSelected = selectedCode === meta.code;
            const isHovered = hoveredCode === meta.code;
            const isDimmed = Boolean(selectedCode) && !isSelected;
            const count = schemeCounts[meta.code] ?? 0;

            return (
              <path
                key={meta.code}
                d={d}
                tabIndex={0}
                role="button"
                aria-pressed={isSelected}
                aria-label={`${meta.name} (${meta.type}), ${count} state schemes`}
                vectorEffect="non-scaling-stroke"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(isSelected ? null : meta.code);
                }}
                onMouseEnter={() => setHoveredCode(meta.code)}
                onMouseLeave={() => setHoveredCode((prev) => (prev === meta.code ? null : prev))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(isSelected ? null : meta.code);
                  }
                }}
                style={{ opacity: isDimmed ? 0.55 : 1 }}
                className={cn(
                  "cursor-pointer stroke-white transition-[fill,opacity] duration-200 focus:outline-none focus-visible:stroke-ink-navy focus-visible:stroke-[2px]",
                  isSelected
                    ? "fill-[#FF9933]"
                    : isHovered
                      ? "fill-[#D6E0EE]"
                      : "fill-[#ECE6DB]"
                )}
                strokeWidth={1.1}
                strokeLinejoin="round"
              />
            );
          })}

          {/* Gliding Pin: Navy ring with Saffron dot + single pulse ring */}
          <g
            ref={pinRef}
            style={{ opacity: 0, pointerEvents: "none" }}
            aria-hidden="true"
          >
            <circle
              ref={pulseRef}
              cx={0}
              cy={0}
              r={10}
              fill="none"
              stroke="#FF9933"
              strokeWidth={2}
              opacity={0}
            />
            <circle
              cx={0}
              cy={0}
              r={9}
              fill="#FFFFFF"
              stroke="#0B1E3D"
              strokeWidth={2.5}
            />
            <circle cx={0} cy={0} r={4} fill="#FF9933" />
          </g>
        </g>
      </svg>
    </div>
  );
}
