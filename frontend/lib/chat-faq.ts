export interface CannedQA {
  id: string;
  category: string;
  question: string;
  keywords: string[];
  /** Weighted phrases that strongly identify this topic */
  strongTerms: string[];
  answer: string;
}

export const CANNED_QA_LIST: CannedQA[] = [
  // ── 1–6: Agriculture & Farmers ───────────────────────────────────────────
  {
    id: "pm-kisan",
    category: "Agriculture",
    question: "What is PM-KISAN and who gets ₹6,000?",
    strongTerms: ["pm-kisan", "pm kisan", "6000", "6,000", "samman nidhi"],
    keywords: ["farmer", "kisan", "land", "installment", "agriculture", "yearly", "income support"],
    answer:
      "**PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)** provides **₹6,000 per year** in three equal installments of ₹2,000 directly to the bank accounts of eligible landholding farmer families.\n\n**Eligibility:**\n- Cultivable landholding farmer families (husband, wife, and minor children) as per state land records.\n- Excludes institutional landholders, income-tax payers, constitutional post holders, and serving/retired government employees (above Group D).\n\n**Documents needed:** Aadhaar Card, land ownership records (Khatauni/ROR), and an Aadhaar-seeded bank account.",
  },
  {
    id: "pmfby",
    category: "Agriculture",
    question: "How do I apply for Pradhan Mantri Fasal Bima Yojana (PMFBY)?",
    strongTerms: ["pmfby", "fasal bima", "crop insurance"],
    keywords: ["crop", "insurance", "farmer", "premium", "kharif", "rabi", "disaster", "loss"],
    answer:
      "**Pradhan Mantri Fasal Bima Yojana (PMFBY)** insures farmers against crop loss due to natural calamities, pests, or diseases.\n\n**Premium rates:**\n- **Kharif crops:** maximum 2% of sum insured\n- **Rabi crops:** maximum 1.5%\n- **Horticultural / commercial crops:** maximum 5%\n\n**How to apply:** Enroll via the official portal (`pmfby.gov.in`), your nearest Common Service Centre (CSC), or your Kisan Credit Card (KCC) bank branch before the seasonal cut-off date with Aadhaar, land/tenancy proof, and sowing certificate.",
  },
  {
    id: "kcc",
    category: "Agriculture",
    question: "What is the Kisan Credit Card (KCC) scheme and its interest rate?",
    strongTerms: ["kisan credit card", "kcc"],
    keywords: ["credit", "loan", "interest", "farmer", "crop loan", "4%", "subsidy"],
    answer:
      "**Kisan Credit Card (KCC)** gives farmers timely short-term credit for seeds, fertilizers, equipment, and allied activities like dairy and fisheries.\n\n**Key benefits:**\n- Base interest rate of **7% p.a.**, with an additional **3% prompt repayment incentive**, bringing the effective rate down to **4% p.a.** for loans up to ₹3 lakh.\n- Collateral-free loans up to ₹1.60 lakh.\n\n**Documents:** Aadhaar, PAN/Voter ID, land records, and passport photos at any scheduled commercial or cooperative bank.",
  },
  {
    id: "soil-health-card",
    category: "Agriculture",
    question: "How does the Soil Health Card scheme help farmers?",
    strongTerms: ["soil health card", "soil testing"],
    keywords: ["soil", "fertilizer", "nutrients", "testing", "farm", "yield"],
    answer:
      "The **Soil Health Card (SHC)** scheme provides farmers with a crop-wise report of soil nutrient status (12 parameters including N, P, K, pH, and micronutrients) every two years.\n\n**Benefits:**\n- Recommends exact fertilizer and organic manure dosages to cut input costs and improve yield.\n- Free soil sampling via state agriculture departments and Krishi Vigyan Kendras (KVKs).",
  },
  {
    id: "kalia-odisha",
    category: "Agriculture",
    question: "What is Odisha's KALIA / CM-KISAN scheme?",
    strongTerms: ["kalia", "cm-kisan", "cm kisan"],
    keywords: ["odisha", "landless", "cultivator", "sharecropper", "farmer", "odisha scheme"],
    answer:
      "**KALIA (now aligned with CM-KISAN in Odisha)** supports small/marginal farmers and landless agricultural households in Odisha.\n\n**Benefits:**\n- Financial assistance for cultivation and livelihood support for landless agricultural labourers (goat rearing, poultry, fishery, mushroom farming).\n- Interest-free crop loans up to ₹50,000.\n\n**Eligibility:** Permanent residents of Odisha who are small/marginal farmers or landless agricultural workers (excluding income-tax payers and regular government staff).",
  },
  {
    id: "pm-kusum",
    category: "Agriculture",
    question: "Can farmers get solar pumps under PM-KUSUM?",
    strongTerms: ["pm-kusum", "pm kusum", "solar pump"],
    keywords: ["solar", "irrigation", "pump", "electricity", "farmer", "subsidy"],
    answer:
      "**PM-KUSUM** helps farmers install standalone solar agriculture pumps and solarize grid-connected pumps.\n\n**Financial support:**\n- Up to **60% subsidy** (30% Central + 30% State) on standalone solar pumps.\n- Up to **30% bank loan** available, so farmers pay roughly 10% upfront.\n- Surplus solar power can also be sold back to local DISCOMs for extra income.",
  },

  // ── 7–11: Health & Insurance ─────────────────────────────────────────────
  {
    id: "ayushman-pmjay",
    category: "Health",
    question: "Am I eligible for Ayushman Bharat ₹5L health cover?",
    strongTerms: ["ayushman", "pm-jay", "pmjay", "5 lakh", "5l", "golden card"],
    keywords: ["health", "hospital", "insurance", "medical", "treatment", "cashless", "ab-pmjay"],
    answer:
      "**Ayushman Bharat PM-JAY** provides **₹5 lakh per family per year** for cashless secondary and tertiary hospitalization across empaneled public and private hospitals.\n\n**Who qualifies:**\n- Economically vulnerable rural and urban families listed in SECC-2011 / state ration card databases.\n- **All senior citizens aged 70+**, regardless of income, under the expanded PM-JAY senior cover.\n\n**Documents:** Aadhaar Card and Ration Card / PM-JAY family ID. Check eligibility at `beneficiary.nha.gov.in`.",
  },
  {
    id: "pmmvy",
    category: "Health",
    question: "What is Pradhan Mantri Matru Vandana Yojana (PMMVY) maternity benefit?",
    strongTerms: ["pmmvy", "matru vandana", "maternity benefit"],
    keywords: ["pregnant", "mother", "delivery", "childbirth", "women", "5000", "6000"],
    answer:
      "**Pradhan Mantri Matru Vandana Yojana (PMMVY)** provides direct cash maternity support to pregnant women and lactating mothers for wage loss and nutrition.\n\n**Benefit:**\n- **₹5,000** in installments for the first living child.\n- **₹6,000** in a single installment for the second child if it is a **girl child**.\n\n**How to apply:** Register at your local Anganwadi Centre or health facility with Aadhaar, MCP (Mother & Child Protection) card, and bank account details.",
  },
  {
    id: "jsy",
    category: "Health",
    question: "What is Janani Suraksha Yojana (JSY)?",
    strongTerms: ["janani suraksha", "jsy"],
    keywords: ["institutional delivery", "pregnant", "hospital delivery", "mother", "cash"],
    answer:
      "**Janani Suraksha Yojana (JSY)** promotes safe institutional deliveries to reduce maternal and neonatal mortality.\n\n**Cash assistance:**\n- In Low Performing States (LPS), **₹1,400** (rural) / **₹1,000** (urban) for all pregnant women delivering in government or accredited private hospitals.\n- In High Performing States (HPS), **₹700** (rural) / **₹600** (urban) for BPL, SC, and ST mothers.",
  },
  {
    id: "pmsby-pmjjby",
    category: "Health",
    question: "How do PMSBY and PMJJBY insurance schemes work?",
    strongTerms: ["pmsby", "pmjjby", "suraksha bima", "jeevan jyoti"],
    keywords: ["accident insurance", "life insurance", "20 rupees", "436", "2 lakh"],
    answer:
      "These are low-cost social security insurance schemes linked directly to your savings bank account:\n\n- **PMSBY (Accidental Insurance):** **₹20/year** for **₹2 lakh** cover on accidental death or total permanent disability (ages 18–70).\n- **PMJJBY (Life Insurance):** **₹436/year** for **₹2 lakh** life cover for death due to any reason (ages 18–50).\n\nYou can activate both through your bank branch, net banking, or BC agent.",
  },
  {
    id: "state-health-cover",
    category: "Health",
    question: "What documents are required for state health schemes like DDSSY or Chiranjeevi?",
    strongTerms: ["ddssy", "deen dayal swasthya", "chiranjeevi", "state health"],
    keywords: ["health card", "domicile", "residency", "goa", "rajasthan", "documents"],
    answer:
      "State health assurance schemes (such as Goa's **DDSSY**, Rajasthan's **Ayushman Arogya / Chiranjeevi**, or Odisha's **Gopabandhu Jan Arogya**) typically require:\n\n1. **Aadhaar Card** of all family members\n2. **State Domicile / Residence Proof** (voter ID, ration card, or electricity bill)\n3. **Ration Card / Family ID** (and income certificate if applying under BPL/EWS slabs)\n\nUse YojanaSaathi's **State Coverage Map** on the home page to view health schemes in your state.",
  },

  // ── 12–16: Education & Youth ─────────────────────────────────────────────
  {
    id: "sc-obc-scholarship",
    category: "Education",
    question: "Can I get scholarships for higher education under SC, ST, or OBC schemes?",
    strongTerms: ["scholarship", "post-matric", "nsp", "obc", "sc", "st"],
    keywords: ["education", "college", "tuition", "student", "fees", "stipend", "higher education"],
    answer:
      "Yes! Under **Central & State Post-Matric Scholarships** (applied via `scholarships.gov.in` or state portals), students pursuing Class 11 to PhD receive tuition fee reimbursement plus a monthly maintenance allowance.\n\n**Typical eligibility:**\n- SC / ST / OBC / EWS / Minority category certificate\n- Annual family income within scheme cap (commonly **₹2.5 lakh** for SC/ST/OBC central post-matric schemes)\n- Minimum 50% in the previous qualifying exam (varies by scheme)\n\n**Documents:** Caste certificate, income certificate, Aadhaar, previous marksheet, and bonafide institution certificate.",
  },
  {
    id: "pmkvy",
    category: "Education",
    question: "What skills and training programs are available for rural unemployed youth?",
    strongTerms: ["pmkvy", "skill india", "kaushal vikas", "rural youth", "training"],
    keywords: ["skills", "job", "employment", "vocational", "certificate", "unemployed", "youth"],
    answer:
      "**Pradhan Mantri Kaushal Vikas Yojana (PMKVY 4.0)** and **DDU-GKY** offer **free industry-certified skill training** and placement support for youth aged 15–45.\n\n**Benefits:**\n- Zero training fees for short-term courses (IT, healthcare, electronics, retail, solar, hospitality).\n- Travel/boarding support for rural youth under **DDU-GKY**.\n- Government-recognized Skill India certificate.\n\nRegister at `skillindiadigital.gov.in` with Aadhaar and educational certificates.",
  },
  {
    id: "bihar-student-credit",
    category: "Education",
    question: "How does the Bihar Student Credit Card scheme work?",
    strongTerms: ["bihar student credit", "student credit card"],
    keywords: ["bihar", "education loan", "college", "4 lakh", "12th pass"],
    answer:
      "The **Bihar Student Credit Card Scheme** provides education loans up to **₹4 lakh** at minimal interest (4% general, **1% for women, transgender, and divyang applicants**) to 12th-pass residents of Bihar pursuing higher or technical education.\n\n**Eligibility:** Bihar resident, passed Class 12, aged up to 25 (30 for PG), admitted to a recognized institution.",
  },
  {
    id: "nmmss",
    category: "Education",
    question: "What is the National Means-cum-Merit Scholarship (NMMSS)?",
    strongTerms: ["nmmss", "means-cum-merit", "class 8 scholarship"],
    keywords: ["school", "class 9", "class 12", "12000", "merit", "student"],
    answer:
      "**NMMSS** awards **₹12,000 per year** (₹1,000/month) to meritorious students from economically weaker sections from **Class 9 to Class 12** to prevent school dropouts.\n\n**Eligibility:** Studying in a government, local body, or government-aided school; parental income **≤ ₹3.50 lakh/year**; minimum 55% in Class 7/8 (5% relaxation for SC/ST) and clearing the state-level NMMSS exam.",
  },
  {
    id: "pm-vidyalaxmi",
    category: "Education",
    question: "What is PM-Vidyalaxmi for higher education loans?",
    strongTerms: ["pm-vidyalaxmi", "vidyalaxmi"],
    keywords: ["education loan", "collateral free", "interest subvention", "higher education"],
    answer:
      "**PM-Vidyalaxmi** offers **collateral-free, guarantor-free education loans** to students admitted to India's top Quality Higher Education Institutions (QHEIs).\n\n**Interest subvention:**\n- **3% interest subvention** on loans up to ₹10 lakh for families with annual income up to ₹8 lakh.\n- Full interest subvention for families with annual income up to ₹4.5 lakh (under PM-USP CSIS).",
  },

  // ── 17–21: Women & Child Welfare ─────────────────────────────────────────
  {
    id: "sukanya-samriddhi",
    category: "Women & Child",
    question: "What is Sukanya Samriddhi Yojana (SSY)?",
    strongTerms: ["sukanya samriddhi", "ssy", "girl child savings"],
    keywords: ["girl", "daughter", "tax free", "interest", "post office", "account"],
    answer:
      "**Sukanya Samriddhi Yojana (SSY)** is a government-backed savings scheme for a girl child's higher education and marriage.\n\n**Key features:**\n- High tax-free interest rate (8.2% p.a. subject to quarterly government revision) and **EEE tax exemption** under Section 80C.\n- Open an account for a girl child **below 10 years** at any post office or authorized bank with just **₹250** minimum deposit.",
  },
  {
    id: "ujjwala",
    category: "Women & Child",
    question: "How can women get a free LPG connection under PM Ujjwala Yojana?",
    strongTerms: ["ujjwala", "lpg", "gas connection", "pmuy"],
    keywords: ["cylinder", "cooking gas", "bpl", "women", "stove", "subsidy"],
    answer:
      "**Pradhan Mantri Ujjwala Yojana (Ujjwala 2.0)** provides a **deposit-free LPG connection**, along with the first refill and a hotplate stove free of cost, to adult women from eligible BPL/low-income households.\n\n**Documents:** Aadhaar, ration card (or self-declaration for migrants under Ujjwala 2.0), and bank passbook. Apply at `pmuy.gov.in` or your nearest LPG distributor.",
  },
  {
    id: "state-women-cash",
    category: "Women & Child",
    question: "What are state women cash-transfer schemes like Subhadra, Ladli Behna, or Majhi Ladki Bahin?",
    strongTerms: ["subhadra", "ladli behna", "majhi ladki", "gruha lakshmi", "kalaignar magalir"],
    keywords: ["women", "monthly", "1500", "1250", "1000", "50000", "cash transfer"],
    answer:
      "Several states run direct monthly or annual cash-assistance schemes for women:\n\n- **Odisha — Subhadra Yojana:** ₹10,000/year (₹50,000 over 5 years) for eligible women aged 21–60.\n- **Madhya Pradesh — Ladli Behna:** Monthly ₹1,250 DBT support.\n- **Maharashtra — Majhi Ladki Bahin:** Monthly ₹1,500 DBT for women aged 21–65 (income ≤ ₹2.5L).\n- **Karnataka — Gruha Lakshmi:** ₹2,000/month to women heads of households.\n\nSelect your state on YojanaSaathi's map or search by state name on `/schemes` to see exact eligibility.",
  },
  {
    id: "lakhpati-didi",
    category: "Women & Child",
    question: "What is the Lakhpati Didi / SHG scheme for women entrepreneurs?",
    strongTerms: ["lakhpati didi", "self help group", "shg"],
    keywords: ["women", "entrepreneur", "microenterprise", "loan", "nrlm", "livelihood"],
    answer:
      "Under **DAY-NRLM's Lakhpati Didi** initiative, women in rural Self-Help Groups (SHGs) receive skill training, financial literacy, and low-interest revolving funds/bank linkage to build sustainable micro-enterprises earning **₹1 lakh+ annually**.\n\nContact your local Gram Panchayat or State Rural Livelihood Mission (SRLM) block office to join an SHG.",
  },
  {
    id: "amma-two-wheeler",
    category: "Women & Child",
    question: "How does the Amma Two Wheeler Scheme assist working women?",
    strongTerms: ["amma two wheeler", "two wheeler scheme", "scooter subsidy"],
    keywords: ["working women", "tamil nadu", "scooty", "commute", "subsidy"],
    answer:
      "Tamil Nadu's **Amma Two Wheeler Scheme** supports working women (unorganized sector, retail, self-employed, ASHA/Anganwadi workers) in purchasing a gearless/auto-geared two-wheeler.\n\n**Subsidy:** Up to **50% of the vehicle cost or ₹25,000** (whichever is less), for resident working women aged 18–45 with annual income below ₹2.5 lakh and a valid driving licence.",
  },

  // ── 22–26: Housing, Pensions & Financial Inclusion ───────────────────────
  {
    id: "pmay",
    category: "Housing",
    question: "How do I qualify for PM Awas Yojana (PMAY) housing assistance?",
    strongTerms: ["pmay", "awas yojana", "housing", "pucca house"],
    keywords: ["home", "house", "subsidy", "ews", "lig", "rural", "urban", "1.20 lakh"],
    answer:
      "**Pradhan Mantri Awas Yojana (PMAY-Gramin & PMAY-Urban 2.0)** helps families without a pucca house build or buy one.\n\n**Support:**\n- **PMAY-G (Rural):** **₹1.20 lakh** in plains (₹1.30 lakh in hilly/difficult areas) + MGNREGA wage support & toilet assistance.\n- **PMAY-U 2.0 (Urban):** Interest subsidy / Beneficiary-Led Construction support for EWS (income ≤ ₹3L), LIG (≤ ₹6L), and MIG (≤ ₹9L) families who do not own a pucca house anywhere in India.",
  },
  {
    id: "pm-svanidhi",
    category: "Livelihood",
    question: "What is PM SVANidhi for street vendors?",
    strongTerms: ["svanidhi", "street vendor", "hawker"],
    keywords: ["working capital", "10000", "20000", "50000", "vendor", "loan", "digital"],
    answer:
      "**PM SVANidhi** provides collateral-free working capital loans to urban and peri-urban street vendors:\n\n- **1st tranche:** up to **₹10,000**\n- **2nd tranche:** up to **₹20,000** (on timely repayment)\n- **3rd tranche:** up to **₹50,000**\n\nIncludes a **7% interest subsidy** and cashback rewards for digital UPI transactions.",
  },
  {
    id: "mudra-loan",
    category: "Finance",
    question: "How can small businesses get a PM Mudra Yojana (PMMY) loan?",
    strongTerms: ["mudra", "pmmy", "shishu", "kishore", "tarun"],
    keywords: ["business loan", "msme", "micro enterprise", "collateral free", "shop", "startup"],
    answer:
      "**Pradhan Mantri Mudra Yojana (PMMY)** offers collateral-free loans for non-farm micro/small businesses across four tiers:\n\n- **Shishu:** up to ₹50,000\n- **Kishore:** ₹50,001 to ₹5 lakh\n- **Tarun:** ₹5 lakh to ₹10 lakh\n- **Tarun Plus:** ₹10 lakh to ₹20 lakh (for entrepreneurs who successfully repaid earlier Tarun loans)\n\nApply through any public/private bank, NBFC, or `jansamarth.in`.",
  },
  {
    id: "atal-pension",
    category: "Pension",
    question: "What is Atal Pension Yojana (APY) and who can join?",
    strongTerms: ["atal pension", "apy", "guaranteed pension"],
    keywords: ["pension", "60 years", "retirement", "unorganized", "1000", "5000"],
    answer:
      "**Atal Pension Yojana (APY)** guarantees a fixed monthly pension of **₹1,000 to ₹5,000** starting at age 60 for Indian citizens in the unorganized sector.\n\n**Eligibility:** Aged **18–40 years**, holding a savings bank or post office account, and **not an income-tax payer** (for enrollments from Oct 2022 onwards). Monthly contribution depends on joining age and chosen pension slab.",
  },
  {
    id: "pm-vishwakarma",
    category: "Livelihood",
    question: "Who is eligible for the PM Vishwakarma artisan scheme?",
    strongTerms: ["vishwakarma", "artisan", "craftsman"],
    keywords: ["carpenter", "tailor", "blacksmith", "potter", "toolkit", "15000", "5% loan"],
    answer:
      "**PM Vishwakarma** supports 18 traditional trades (carpenters, blacksmiths, potters, tailors, barbers, goldsmiths, masons, cobblers, etc.).\n\n**Benefits:**\n- PM Vishwakarma Certificate & ID card\n- **₹15,000 toolkit e-voucher** + ₹500/day training stipend\n- Collateral-free enterprise loans up to **₹3 lakh** (₹1L + ₹2L) at a concessional **5% interest rate**.",
  },

  // ── 27–30: YojanaSaathi Platform, Privacy & How It Works ─────────────────
  {
    id: "how-yojanasaathi-works",
    category: "Platform",
    question: "How does YojanaSaathi check my eligibility?",
    strongTerms: ["how does yojanasaathi work", "how it works", "deterministic", "match score"],
    keywords: ["eligibility", "engine", "rules", "profile", "how to use", "yojanasaathi"],
    answer:
      "YojanaSaathi uses a **100% deterministic rule-based engine** — never AI guesswork — to score your eligibility:\n\n1. **Citizen Profile:** Enter your age, state, income, occupation, category, and available documents once.\n2. **Rule Evaluation:** Every scheme in our 4,700+ database is checked row-by-row against published age, income, residency, and occupation caps.\n3. **Checklist & Draft:** You get ranked matches, exact missing documents, and a pre-filled application draft.",
  },
  {
    id: "does-yojanasaathi-use-ai",
    category: "Platform",
    question: "Does YojanaSaathi use AI to decide scheme eligibility?",
    strongTerms: ["use ai", "ai decide", "hallucination", "rule engine"],
    keywords: ["ai", "llm", "accurate", "deterministic", "scoring", "trusted"],
    answer:
      "**No — AI never decides your eligibility.** All match scores and pass/fail checks are computed deterministically from verified scheme rules.\n\nThe assistant only uses pre-verified Q&A entries and plain-language guidance to explain rules, required documents, and application steps.",
  },
  {
    id: "data-privacy",
    category: "Platform",
    question: "Is my personal data and document vault safe on YojanaSaathi?",
    strongTerms: ["privacy", "safe", "encrypted", "document vault", "data security"],
    keywords: ["security", "aadhaar", "aadhar", "private", "supabase", "rls", "delete"],
    answer:
      "Yes. Your profile and uploaded documents are protected with **Row-Level Security (RLS)** and encrypted storage, accessible only to your authenticated account.\n\nYojanaSaathi is an **independent open-source civic platform** — we never sell citizen data or share it with third-party advertisers.",
  },
  {
    id: "how-to-apply",
    category: "Platform",
    question: "Can I apply directly on YojanaSaathi or on government portals?",
    strongTerms: ["apply directly", "government portal", "official link", "csc"],
    keywords: ["apply", "submit", "application", "portal", "link", "where to apply"],
    answer:
      "YojanaSaathi helps you **discover eligible schemes, verify missing documents, and prepare your application draft**, and then links you directly to the **official government portal** (or tells you the nearest CSC / Gram Panchayat / bank branch) where final submission takes place.\n\nTo start matching your profile, click **Find Your Schemes** in the top navigation bar.",
  },
];

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[₹,?!.'"/()[\]:;-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Matches a user message against the 30 pre-fed YojanaSaathi Q&As.
 * Returns the canned answer directly so common queries resolve instantaneously
 * without calling any external AI model.
 */
export function findCannedAnswer(
  userMessage: string
): { id: string; matchedQuestion: string; reply: string } | null {
  const norm = normalizeText(userMessage);
  if (!norm || norm.length < 3) return null;

  let best: CannedQA | null = null;
  let bestScore = 0;

  for (const item of CANNED_QA_LIST) {
    const qNorm = normalizeText(item.question);
    if (norm === qNorm) {
      return { id: item.id, matchedQuestion: item.question, reply: item.answer };
    }

    let score = 0;

    // Strong phrase matches (scheme names, exact identifiers)
    for (const term of item.strongTerms) {
      const tNorm = normalizeText(term);
      if (tNorm && norm.includes(tNorm)) {
        score += 5;
      }
    }

    // Keyword matches
    for (const kw of item.keywords) {
      const kNorm = normalizeText(kw);
      if (kNorm && norm.includes(kNorm)) {
        score += 1.5;
      }
    }

    // Question word overlap bonus
    const qWords = qNorm.split(" ").filter((w) => w.length > 3);
    const userWords = new Set(norm.split(" "));
    let overlap = 0;
    for (const w of qWords) {
      if (userWords.has(w)) overlap += 1;
    }
    if (qWords.length > 0 && overlap / qWords.length >= 0.5) {
      score += 4;
    }

    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  // Require at least one strong term (5) or multiple matching keywords (>= 3)
  if (best && bestScore >= 3) {
    return { id: best.id, matchedQuestion: best.question, reply: best.answer };
  }

  return null;
}
