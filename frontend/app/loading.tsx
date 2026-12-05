export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-warm-paper">
      <div className="flex flex-col items-center gap-3">
        <div
          className="h-8 w-8 animate-spin rounded-full border-2 border-ink-navy/15 border-t-chakra-blue"
          aria-hidden="true"
        />
        <p className="text-sm font-medium text-ink-navy/70">Loading…</p>
      </div>
    </div>
  );
}
