export type Category =
  | "peptides"
  | "bioregulators"
  | "neuroactives"
  | "modulators"
  | "blends";

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  sizes: { label: string; price: number }[];
  purity: string;
  badge?: "New" | "Best Seller" | "Sale" | "Popular";
  description: string;
  mechanism: string;
  tags: string[];
  inStock: boolean;
  emoji: string;
};

export const products: Product[] = [
  // ── PEPTIDES ────────────────────────────────────────────────────────────────
  {
    id: "bpc-157-5mg",
    name: "BPC-157",
    category: "peptides",
    price: 52,
    sizes: [
      { label: "5mg", price: 52 },
      { label: "10mg", price: 97 },
      { label: "15mg", price: 139 },
    ],
    purity: "≥99%",
    badge: "Best Seller",
    description:
      "Body Protection Compound-157. Pentadecapeptide derived from human gastric juice with extensively studied regenerative properties in preclinical models.",
    mechanism: "Angiogenesis, tendon-to-bone healing, GI mucosal protection",
    tags: ["healing", "gut", "tendon", "angiogenesis"],
    inStock: true,
    emoji: "🧬",
  },
  {
    id: "tb-500-5mg",
    name: "TB-500 (Thymosin Beta-4)",
    category: "peptides",
    price: 78,
    sizes: [
      { label: "5mg", price: 78 },
      { label: "10mg", price: 140 },
    ],
    purity: "≥98%",
    badge: "Popular",
    description:
      "Synthetic version of the actin-sequestering protein Thymosin Beta-4. Studied for tissue repair, angiogenesis, and inflammatory modulation.",
    mechanism: "Actin binding, cell migration, inflammatory modulation",
    tags: ["healing", "recovery", "inflammation", "actin"],
    inStock: true,
    emoji: "🔬",
  },
  {
    id: "aod-9604-10mg",
    name: "AOD-9604",
    category: "peptides",
    price: 74,
    sizes: [
      { label: "10mg", price: 74 },
      { label: "20mg", price: 134 },
    ],
    purity: "≥99%",
    badge: "New",
    description:
      "Modified fragment (176–191) of human growth hormone. Studied for fat metabolism effects without proliferative GH side effects.",
    mechanism: "β3-adrenergic receptor activation, lipolysis stimulation",
    tags: ["metabolic", "fat", "GH-fragment"],
    inStock: true,
    emoji: "⚗️",
  },
  {
    id: "ghk-cu-50mg",
    name: "GHK-Cu (Copper Peptide)",
    category: "peptides",
    price: 68,
    sizes: [
      { label: "50mg", price: 68 },
      { label: "100mg", price: 119 },
    ],
    purity: "≥99%",
    description:
      "Glycine-histidine-lysine copper complex. Naturally occurring human plasma peptide studied for collagen synthesis, wound healing, and antioxidant activity.",
    mechanism: "Copper transport, collagen/elastin synthesis, SOD activation",
    tags: ["skin", "collagen", "wound", "antioxidant"],
    inStock: true,
    emoji: "💎",
  },
  {
    id: "ipamorelin-5mg",
    name: "Ipamorelin",
    category: "peptides",
    price: 44,
    sizes: [
      { label: "5mg", price: 44 },
      { label: "10mg", price: 82 },
    ],
    purity: "≥99%",
    badge: "Popular",
    description:
      "Selective GHRP-1 analog with high GH-releasing potency and minimal cortisol/prolactin activity. Studied for GH pulse amplification.",
    mechanism: "Ghrelin receptor agonist, selective GH secretagogue",
    tags: ["GH", "secretagogue", "GHRP", "body composition"],
    inStock: true,
    emoji: "🧪",
  },
  {
    id: "cjc-1295-dac-2mg",
    name: "CJC-1295 w/ DAC",
    category: "peptides",
    price: 48,
    sizes: [
      { label: "2mg", price: 48 },
      { label: "5mg", price: 112 },
    ],
    purity: "≥98%",
    description:
      "Long-acting GHRH analog with Drug Affinity Complex. Extended half-life enables persistent GH axis stimulation in research models.",
    mechanism: "GHRH receptor agonist, albumin binding via DAC",
    tags: ["GH", "GHRH", "long-acting", "secretagogue"],
    inStock: true,
    emoji: "🧪",
  },
  {
    id: "sermorelin-2mg",
    name: "Sermorelin",
    category: "peptides",
    price: 38,
    sizes: [
      { label: "2mg", price: 38 },
      { label: "5mg", price: 84 },
      { label: "15mg", price: 220 },
    ],
    purity: "≥98%",
    description:
      "Synthetic analogue of endogenous GHRH (1–29). Studied for GH secretion stimulation through pituitary GHRH-receptor activation.",
    mechanism: "GHRH receptor agonist, pituitary GH pulse release",
    tags: ["GH", "GHRH", "pituitary", "secretagogue"],
    inStock: true,
    emoji: "🧪",
  },
  {
    id: "igf1-lr3-1mg",
    name: "IGF-1 LR3",
    category: "peptides",
    price: 64,
    sizes: [
      { label: "1mg", price: 64 },
      { label: "5mg", price: 289 },
    ],
    purity: "≥98%",
    description:
      "Long-R3 variant of Insulin-like Growth Factor-1 with reduced IGFBP binding affinity and extended systemic half-life.",
    mechanism: "IGF-1R agonist, mTOR/PI3K/Akt activation, myogenesis",
    tags: ["IGF", "muscle", "anabolic", "mTOR"],
    inStock: true,
    emoji: "🧪",
  },
  {
    id: "melanotan-ii-10mg",
    name: "Melanotan II",
    category: "peptides",
    price: 42,
    sizes: [
      { label: "10mg", price: 42 },
      { label: "20mg", price: 78 },
    ],
    purity: "≥99%",
    description:
      "Cyclic alpha-MSH analog studied for melanogenesis, sexual function, and appetite modulation via MC receptor pathways.",
    mechanism: "MC1R/MC3R/MC4R agonist, melanin synthesis stimulation",
    tags: ["melanogenesis", "MC receptor", "tanning"],
    inStock: true,
    emoji: "🧪",
  },
  {
    id: "nad-500mg",
    name: "NAD+",
    category: "peptides",
    price: 74,
    sizes: [
      { label: "500mg / 5ml", price: 74 },
      { label: "1000mg / 10ml", price: 134 },
    ],
    purity: "≥99%",
    badge: "Popular",
    description:
      "Nicotinamide Adenine Dinucleotide. Coenzyme central to cellular energy metabolism studied for sirtuins activation and mitochondrial function.",
    mechanism: "Sirtuin activation, PARP modulation, mitochondrial NAD+ repletion",
    tags: ["longevity", "NAD", "sirtuin", "mitochondria"],
    inStock: true,
    emoji: "⚡",
  },
  {
    id: "thymosin-alpha1-5mg",
    name: "Thymosin Alpha-1",
    category: "peptides",
    price: 89,
    sizes: [
      { label: "5mg", price: 89 },
      { label: "10mg", price: 164 },
    ],
    purity: "≥99%",
    description:
      "Thymic peptide studied for immunomodulation, antiviral defense, and T-cell maturation. Used as reference compound in immune research.",
    mechanism: "TLR signaling, dendritic cell activation, T-cell differentiation",
    tags: ["immune", "thymus", "antiviral", "T-cell"],
    inStock: true,
    emoji: "🛡️",
  },
  {
    id: "tesamorelin-2mg",
    name: "Tesamorelin",
    category: "peptides",
    price: 62,
    sizes: [
      { label: "2mg", price: 62 },
      { label: "5mg", price: 139 },
    ],
    purity: "≥98%",
    description:
      "Stabilized GHRH analog with trans-3-hexenoic acid modification. Studied for visceral adiposity reduction and GH axis modulation.",
    mechanism: "GHRH receptor agonist, GH-mediated lipolysis",
    tags: ["GHRH", "GH", "adiposity", "metabolic"],
    inStock: true,
    emoji: "🧪",
  },
  {
    id: "pt-141-10mg",
    name: "PT-141 (Bremelanotide)",
    category: "peptides",
    price: 58,
    sizes: [
      { label: "10mg", price: 58 },
      { label: "20mg", price: 108 },
    ],
    purity: "≥99%",
    description:
      "Cyclic peptide analog of α-MSH. Studied for sexual function through central melanocortin receptor pathways.",
    mechanism: "MC3R/MC4R agonist, dopamine pathway modulation",
    tags: ["melanocortin", "MC4R", "CNS"],
    inStock: true,
    emoji: "🧪",
  },
  {
    id: "oxytocin-5mg",
    name: "Oxytocin",
    category: "peptides",
    price: 32,
    sizes: [
      { label: "5mg", price: 32 },
      { label: "10mg", price: 58 },
    ],
    purity: "≥98%",
    description:
      "Neuropeptide hormone studied for prosocial behavior, stress modulation, and cardiac protective effects in vitro.",
    mechanism: "OTR agonist, HPA axis modulation, vagal activation",
    tags: ["neuropeptide", "stress", "cardiac", "CNS"],
    inStock: true,
    emoji: "🧪",
  },
  {
    id: "retatrutide-5mg",
    name: "Retatrutide",
    category: "peptides",
    price: 149,
    sizes: [
      { label: "5mg", price: 149 },
      { label: "10mg", price: 279 },
      { label: "15mg", price: 399 },
    ],
    purity: "≥98%",
    badge: "New",
    description:
      "Triple receptor agonist (GLP-1R, GIPR, GcgR). Investigational compound currently in Phase 3 clinical trials. The most comprehensive incretinomimetic studied to date.",
    mechanism: "GLP-1R + GIPR + GcgR triple agonism, energy expenditure amplification",
    tags: ["GLP-1", "metabolic", "incretin", "investigational"],
    inStock: true,
    emoji: "🔬",
  },
  {
    id: "semaglutide-5mg",
    name: "Semaglutide",
    category: "peptides",
    price: 129,
    sizes: [
      { label: "5mg", price: 129 },
      { label: "10mg", price: 239 },
    ],
    purity: "≥98%",
    description:
      "Long-acting GLP-1 receptor agonist with C18 fatty acid modification. Reference compound for GLP-1 pathway research.",
    mechanism: "GLP-1R agonism, insulin secretion, glucagon suppression",
    tags: ["GLP-1", "metabolic", "incretin"],
    inStock: true,
    emoji: "🧪",
  },
  {
    id: "adipotide-10mg",
    name: "Adipotide (FTPP)",
    category: "peptides",
    price: 68,
    sizes: [
      { label: "10mg", price: 68 },
      { label: "20mg", price: 119 },
    ],
    purity: "≥98%",
    description:
      "Proapoptotic peptide targeting vasculature of white adipose tissue. Studied via PROHIBITIN receptor-mediated adipocyte apoptosis.",
    mechanism: "PROHIBITIN targeting, adipose vasculature apoptosis",
    tags: ["adipose", "metabolic", "proapoptotic"],
    inStock: true,
    emoji: "🧪",
  },
  {
    id: "semax-30mg",
    name: "Semax",
    category: "neuroactives",
    price: 74,
    sizes: [
      { label: "30mg / 3ml", price: 74 },
      { label: "60mg / 6ml", price: 139 },
    ],
    purity: "≥99%",
    badge: "Popular",
    description:
      "ACTH(4-7) analog with Pro-Gly-Pro extension. Studied for BDNF upregulation, neuroprotection, and cognitive enhancement in rodent models.",
    mechanism: "BDNF/VEGF upregulation, dopaminergic modulation",
    tags: ["nootropic", "BDNF", "neuroprotection", "ACTH"],
    inStock: true,
    emoji: "🧠",
  },
  {
    id: "n-acetyl-semax-amidate-30mg",
    name: "N-Acetyl Semax Amidate",
    category: "neuroactives",
    price: 82,
    sizes: [
      { label: "30mg / 3ml", price: 82 },
    ],
    purity: "≥99%",
    badge: "New",
    description:
      "Doubly modified Semax (N-acetylation + C-terminal amidation). More potent and metabolically stable than standard Semax.",
    mechanism: "Enhanced BDNF stimulation, extended CNS half-life",
    tags: ["nootropic", "BDNF", "neuroprotection", "modified"],
    inStock: true,
    emoji: "🧠",
  },
  {
    id: "selank-5mg",
    name: "Selank",
    category: "neuroactives",
    price: 44,
    sizes: [
      { label: "5mg", price: 44 },
      { label: "10mg", price: 82 },
    ],
    purity: "≥99%",
    description:
      "Tuftsin-derived heptapeptide studied for anxiolytic effects, BDNF modulation, and immune-cognitive crosstalk.",
    mechanism: "GABA-A modulation, enkephalin degradation inhibition, BDNF",
    tags: ["nootropic", "anxiolytic", "GABA", "neuropeptide"],
    inStock: true,
    emoji: "🧠",
  },
  {
    id: "ara-290-10mg",
    name: "ARA-290 (Cibinitide)",
    category: "peptides",
    price: 94,
    sizes: [
      { label: "10mg", price: 94 },
      { label: "50mg", price: 389 },
    ],
    purity: "≥99%",
    description:
      "Helix B surface peptide of erythropoietin. Non-erythropoietic EPO analog studied for neuroprotection and anti-inflammatory signaling.",
    mechanism: "EPOR/βcR heterodimer activation, NF-κB suppression",
    tags: ["neuroprotection", "EPO", "inflammation", "nerve"],
    inStock: true,
    emoji: "🧪",
  },
  {
    id: "dsip-2mg",
    name: "DSIP (Delta Sleep-Inducing Peptide)",
    category: "peptides",
    price: 28,
    sizes: [
      { label: "2mg", price: 28 },
      { label: "5mg", price: 58 },
    ],
    purity: "≥98%",
    description:
      "Neuropeptide studied for sleep regulation, stress modulation, and pituitary hormone release in animal models.",
    mechanism: "Somatostatin modulation, LH/GH pulsatility, delta-wave sleep induction",
    tags: ["sleep", "neuropeptide", "GH", "stress"],
    inStock: true,
    emoji: "🌙",
  },
  {
    id: "mots-c-10mg",
    name: "MOTS-C",
    category: "peptides",
    price: 72,
    sizes: [
      { label: "10mg", price: 72 },
      { label: "20mg", price: 134 },
    ],
    purity: "≥98%",
    badge: "New",
    description:
      "Mitochondria-derived peptide encoded in 12S rRNA. Studied for insulin sensitization, AMPK activation, and metabolic homeostasis.",
    mechanism: "AMPK activation, AICAR mimicry, mitochondrial stress signaling",
    tags: ["mitochondria", "AMPK", "insulin", "longevity"],
    inStock: true,
    emoji: "⚡",
  },
  {
    id: "ss31-elamipretide-5mg",
    name: "SS-31 (Elamipretide)",
    category: "peptides",
    price: 44,
    sizes: [
      { label: "5mg", price: 44 },
      { label: "10mg", price: 82 },
    ],
    purity: "≥98%",
    description:
      "Mitochondria-targeted antioxidant peptide. Studied for cardioprotection, mitochondrial membrane stabilization, and oxidative stress reduction.",
    mechanism: "Cardiolipin binding, ROS scavenging, ETC complex stabilization",
    tags: ["mitochondria", "cardioprotection", "antioxidant", "ETC"],
    inStock: true,
    emoji: "🧪",
  },

  // ── BIOREGULATORS ───────────────────────────────────────────────────────────
  {
    id: "epithalon-10mg",
    name: "Epithalon (Epitalon)",
    category: "bioregulators",
    price: 49,
    sizes: [
      { label: "10mg", price: 49 },
      { label: "50mg", price: 198 },
    ],
    purity: "≥99%",
    badge: "Popular",
    description:
      "Ala-Glu-Asp-Gly tetrapeptide isolated from bovine pineal gland. Studied for telomerase activation and circadian rhythm modulation.",
    mechanism: "Telomerase activation, pineal melatonin regulation, p53 normalization",
    tags: ["longevity", "telomerase", "pineal", "circadian"],
    inStock: true,
    emoji: "🔮",
  },
  {
    id: "thymalin-10mg",
    name: "Thymalin",
    category: "bioregulators",
    price: 54,
    sizes: [
      { label: "10mg", price: 54 },
      { label: "20mg", price: 98 },
    ],
    purity: "≥98%",
    description:
      "Thymic bioregulator peptide complex studied for T-lymphocyte differentiation, immune reconstitution, and thymic involution reversal.",
    mechanism: "Thymic microenvironment restoration, T-cell maturation signaling",
    tags: ["immune", "thymus", "T-cell", "bioregulator"],
    inStock: true,
    emoji: "🛡️",
  },
  {
    id: "pinealon-10mg",
    name: "Pinealon",
    category: "bioregulators",
    price: 52,
    sizes: [
      { label: "10mg", price: 52 },
      { label: "20mg", price: 96 },
    ],
    purity: "≥98%",
    description:
      "Glu-Asp-Arg tripeptide bioregulator of pineal origin. Studied for neuroprotection, melatonin normalization, and cognitive aging research.",
    mechanism: "Pineal gland peptide bioregulation, melatonin synthesis modulation",
    tags: ["pineal", "neuroprotection", "circadian", "bioregulator"],
    inStock: true,
    emoji: "🌙",
  },
  {
    id: "cortagen-10mg",
    name: "Cortagen",
    category: "bioregulators",
    price: 54,
    sizes: [
      { label: "10mg", price: 54 },
    ],
    purity: "≥98%",
    description:
      "Ala-Glu-Asp-Pro tetrapeptide bioregulator studied for nervous system tissue regulation and neuroplasticity in preclinical models.",
    mechanism: "CNS bioregulation, neuronal protein synthesis normalization",
    tags: ["CNS", "neuroprotection", "bioregulator"],
    inStock: true,
    emoji: "🧠",
  },
  {
    id: "vilon-5mg",
    name: "Vilon",
    category: "bioregulators",
    price: 44,
    sizes: [
      { label: "5mg", price: 44 },
      { label: "10mg", price: 78 },
    ],
    purity: "≥98%",
    description:
      "Lys-Glu dipeptide thymic bioregulator. Studied for immune restoration, lymphocyte activation, and anti-aging effects in model systems.",
    mechanism: "Thymic peptide bioregulation, NK and T-cell modulation",
    tags: ["immune", "thymic", "dipeptide", "bioregulator"],
    inStock: true,
    emoji: "🛡️",
  },

  // ── NEUROACTIVES ─────────────────────────────────────────────────────────────
  {
    id: "kpv-250mcg-caps",
    name: "KPV (Lys-Pro-Val)",
    category: "neuroactives",
    price: 62,
    sizes: [
      { label: "250mcg × 60 caps", price: 62 },
      { label: "500mcg × 60 caps", price: 112 },
    ],
    purity: "≥99%",
    badge: "New",
    description:
      "Alpha-MSH C-terminal tripeptide. Studied for anti-inflammatory, gut mucosal protection, and MC1R-mediated immune modulation.",
    mechanism: "MC1R agonism, NF-κB suppression, gut epithelial barrier protection",
    tags: ["anti-inflammatory", "gut", "MC1R", "mucosal"],
    inStock: true,
    emoji: "💊",
  },
  {
    id: "ll-37-5mg",
    name: "LL-37 (CAP-18)",
    category: "peptides",
    price: 72,
    sizes: [
      { label: "5mg", price: 72 },
      { label: "10mg", price: 134 },
    ],
    purity: "≥98%",
    description:
      "Only member of the human cathelicidin family. Studied for antimicrobial activity, wound healing, angiogenesis, and immune modulation.",
    mechanism: "Membrane disruption, TLR4 modulation, angiogenesis via FPRL1",
    tags: ["antimicrobial", "cathelicidin", "wound", "immune"],
    inStock: true,
    emoji: "🧪",
  },

  // ── BLENDS ──────────────────────────────────────────────────────────────────
  {
    id: "bpc-157-tb500-blend",
    name: "BPC-157 + TB-500 Blend",
    category: "blends",
    price: 119,
    sizes: [
      { label: "5mg + 5mg", price: 119 },
      { label: "10mg + 10mg", price: 219 },
    ],
    purity: "≥98%",
    badge: "Best Seller",
    description:
      "Co-lyophilized BPC-157 and TB-500 blend. Studied for synergistic tissue repair — BPC-157 for local healing initiation, TB-500 for systemic actin-mediated repair.",
    mechanism: "Dual angiogenesis + actin-polymerization pathway activation",
    tags: ["healing", "blend", "recovery", "tendon"],
    inStock: true,
    emoji: "⚗️",
  },
  {
    id: "cjc-ipamorelin-blend",
    name: "CJC-1295 + Ipamorelin Blend",
    category: "blends",
    price: 84,
    sizes: [
      { label: "2mg + 2mg", price: 84 },
      { label: "5mg + 5mg", price: 189 },
    ],
    purity: "≥98%",
    badge: "Popular",
    description:
      "Synergistic GHRH + GHRP stack. CJC-1295 establishes GH axis priming while Ipamorelin amplifies GH pulse amplitude for research into GH secretion kinetics.",
    mechanism: "Dual GHRH + GHRP receptor activation, pulsatile GH amplification",
    tags: ["GH", "secretagogue", "blend", "GHRH", "GHRP"],
    inStock: true,
    emoji: "⚗️",
  },
  {
    id: "bpc157-tb500-mgf-blend",
    name: "BPC-157 + TB-500 + MGF Blend",
    category: "blends",
    price: 164,
    sizes: [
      { label: "10mg + 7.5mg + 1mg", price: 164 },
    ],
    purity: "≥98%",
    badge: "New",
    description:
      "Triple-action repair blend combining BPC-157, TB-500, and Mechano Growth Factor for comprehensive musculoskeletal and connective tissue research.",
    mechanism: "Angiogenesis + actin repair + IGF-1Ec satellite cell activation",
    tags: ["healing", "blend", "MGF", "muscle", "advanced"],
    inStock: true,
    emoji: "⚗️",
  },

  // ── MODULATORS ──────────────────────────────────────────────────────────────
  {
    id: "cagrilintide-5mg",
    name: "Cagrilintide",
    category: "modulators",
    price: 118,
    sizes: [
      { label: "5mg", price: 118 },
      { label: "10mg", price: 219 },
    ],
    purity: "≥98%",
    badge: "New",
    description:
      "Long-acting amylin analog. Studied in combination with semaglutide for additive metabolic effects and satiety pathway modulation.",
    mechanism: "Amylin receptor agonism, hypothalamic satiety signaling",
    tags: ["amylin", "metabolic", "satiety", "incretin"],
    inStock: true,
    emoji: "🔬",
  },
  {
    id: "follistatin-344-1mg",
    name: "Follistatin-344",
    category: "modulators",
    price: 154,
    sizes: [
      { label: "1mg", price: 154 },
      { label: "2mg", price: 289 },
    ],
    purity: "≥98%",
    description:
      "Isoform 344 of Follistatin. Studied for myostatin and activin antagonism, muscle hypertrophy pathway research.",
    mechanism: "Myostatin/activin binding and neutralization, SMAD2/3 suppression",
    tags: ["myostatin", "muscle", "activin", "TGF-β"],
    inStock: true,
    emoji: "🔬",
  },
  {
    id: "ghrp-2-5mg",
    name: "GHRP-2",
    category: "modulators",
    price: 22,
    sizes: [
      { label: "5mg", price: 22 },
      { label: "10mg", price: 38 },
    ],
    purity: "≥98%",
    description:
      "Second-generation growth hormone releasing peptide. Studied for GH secretion with ghrelin receptor (GHSR-1a) activation.",
    mechanism: "GHSR-1a agonist, GH pulse stimulation, appetite modulation",
    tags: ["GH", "GHRP", "secretagogue", "ghrelin"],
    inStock: true,
    emoji: "🧪",
  },
  {
    id: "hgh-fragment-176-191",
    name: "HGH Fragment 176-191",
    category: "modulators",
    price: 48,
    sizes: [
      { label: "5mg", price: 48 },
      { label: "10mg", price: 89 },
    ],
    purity: "≥98%",
    description:
      "C-terminal fragment of human growth hormone (residues 176–191). Studied for selective lipolytic activity without proliferative GH effects.",
    mechanism: "β-adrenergic pathway activation, selective adipose lipolysis",
    tags: ["GH-fragment", "metabolic", "lipolysis", "fat"],
    inStock: true,
    emoji: "🧪",
  },
];

export const categories: { id: Category; label: string; description: string; emoji: string }[] = [
  { id: "peptides", label: "Peptides", description: "Research-grade lyophilized peptides, HPLC/MS verified", emoji: "🧬" },
  { id: "bioregulators", label: "Bioregulators", description: "Khavinson-class short peptide bioregulators for organ-specific research", emoji: "🔮" },
  { id: "neuroactives", label: "Neuroactives", description: "CNS-active peptides and nootropic research compounds", emoji: "🧠" },
  { id: "modulators", label: "Modulators", description: "Receptor modulators, GH secretagogues, and metabolic compounds", emoji: "⚗️" },
  { id: "blends", label: "Blends", description: "Co-lyophilized multi-peptide research formulations", emoji: "🔬" },
];

export function getByCategory(cat: Category): Product[] {
  return products.filter((p) => p.category === cat);
}

export function getFeatured(): Product[] {
  return products.filter((p) => p.badge === "Best Seller" || p.badge === "Popular").slice(0, 6);
}

export function getNew(): Product[] {
  return products.filter((p) => p.badge === "New");
}
