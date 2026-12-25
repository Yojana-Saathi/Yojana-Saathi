import type { Scheme } from "@/lib/api";

export interface DocumentMeta {
  id: string;
  label: string;
  hint: string;
}

export const DOCUMENT_META_MAP: Record<string, DocumentMeta> = {
  aadhaar: {
    id: "aadhaar",
    label: "Aadhaar Card",
    hint: "12-digit Unique Identification Number (UIDAI)",
  },
  ration_card: {
    id: "ration_card",
    label: "Ration Card",
    hint: "BPL / APL / Antyodaya household food security card",
  },
  income_certificate: {
    id: "income_certificate",
    label: "Income Certificate",
    hint: "Issued by Tehsildar / Revenue authority verifying annual income",
  },
  caste_certificate: {
    id: "caste_certificate",
    label: "Caste / Category Certificate",
    hint: "SC / ST / OBC / EWS certificate from competent authority",
  },
  domicile_certificate: {
    id: "domicile_certificate",
    label: "Domicile / Residence Certificate",
    hint: "Proof of state residency",
  },
  bank_passbook: {
    id: "bank_passbook",
    label: "Bank Passbook (DBT / Aadhaar-seeded)",
    hint: "Active savings / Jan Dhan account for direct benefit transfer",
  },
  land_record: {
    id: "land_record",
    label: "Land Record / Khatian (ROR)",
    hint: "Proof of agricultural land ownership or tenancy",
  },
  disability_certificate: {
    id: "disability_certificate",
    label: "Disability Certificate (UDID)",
    hint: "40%+ disability certificate from government medical board",
  },
  education_marksheet: {
    id: "education_marksheet",
    label: "Education Marksheet / Bonafide",
    hint: "Latest board / university marksheet or enrollment proof",
  },
  voter_id: {
    id: "voter_id",
    label: "Voter ID Card (EPIC)",
    hint: "Electors' Photo Identity Card",
  },
};

export function formatDocumentLabel(raw: string): DocumentMeta {
  const key = raw.trim().toLowerCase().replace(/[\s-]+/g, "_");
  if (DOCUMENT_META_MAP[key]) return DOCUMENT_META_MAP[key];

  // Fallback for human-readable or custom document strings
  const pretty = raw
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    id: key,
    label: pretty,
    hint: "Supporting document required by issuing authority",
  };
}

export interface DerivedDocument extends DocumentMeta {
  source: "listed" | "rule";
}

/**
 * Combines explicit `required_documents` with documents implied by `eligibility_rules`
 * and `scheme_category` so citizens always see a complete, human-readable checklist.
 */
export function getCompleteSchemeDocuments(scheme: Scheme): DerivedDocument[] {
  const seen = new Map<string, DerivedDocument>();

  const add = (raw: string, source: "listed" | "rule") => {
    const meta = formatDocumentLabel(raw);
    if (!seen.has(meta.id)) {
      seen.set(meta.id, { ...meta, source });
    }
  };

  for (const doc of scheme.required_documents || []) {
    if (doc && doc.trim()) add(doc, "listed");
  }

  const rules = (scheme.eligibility_rules || {}) as Record<string, unknown>;
  const cat = (scheme.scheme_category || "").toLowerCase();

  if (rules.max_annual_income != null) {
    add("income_certificate", "rule");
  }
  if (rules.bpl_required === true) {
    add("ration_card", "rule");
  }
  if (Array.isArray(rules.allowed_social_categories) && rules.allowed_social_categories.length > 0) {
    add("caste_certificate", "rule");
  }
  if (Array.isArray(rules.required_disability_status) && rules.required_disability_status.length > 0) {
    add("disability_certificate", "rule");
  }
  if (Array.isArray(rules.allowed_states) && rules.allowed_states.length > 0) {
    add("domicile_certificate", "rule");
  }
  const occs = Array.isArray(rules.allowed_occupations)
    ? rules.allowed_occupations.map((o) => String(o).toLowerCase())
    : [];
  if (
    rules.min_land_acres != null ||
    rules.max_land_acres != null ||
    occs.includes("farmer") ||
    cat.includes("agri")
  ) {
    add("land_record", "rule");
  }
  if (
    (rules.min_education && String(rules.min_education).toLowerCase() !== "none") ||
    cat.includes("educat") ||
    cat.includes("scholar")
  ) {
    add("education_marksheet", "rule");
  }
  if (scheme.benefit_value_estimate && /₹|rs|inr|\d/i.test(scheme.benefit_value_estimate)) {
    add("bank_passbook", "rule");
  }

  if (seen.size === 0) {
    add("aadhaar", "rule");
    add("bank_passbook", "rule");
    add("domicile_certificate", "rule");
  }

  return Array.from(seen.values());
}
