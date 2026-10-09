export type Scan = {
  website: string; name: string; title: string; description: string; logo: string; icon: string;
  colours: string[]; fonts: string[]; headings: string[]; phone: string; email: string;
  social: { instagram: string; linkedin: string; facebook: string; youtube: string; x: string; whatsapp: string };
  thin: boolean; words: number;
};

export type Company = {
  name: string; industry: string; city: string; language: string;
  logo: string; logoTransparent: string; website: string;
  social: { instagram: string; linkedin: string; facebook: string; youtube: string };
  description: string; colours: string[]; fonts: string[]; phone: string; email: string;
  banned: string[]; requiredLine: string;
};

export const INDUSTRIES = ["Loans & finance", "Clinic & healthcare", "Education & coaching", "Real estate", "Retail & shop", "Restaurant & food", "Marketing agency", "Other"];
export const LANGUAGES = ["Hindi", "Marathi", "Gujarati", "Tamil", "Telugu", "Kannada", "Bengali", "English only"];

/**
 * Starter rules per industry. They are sensible defaults, not legal advice:
 * each company reviews and edits them during set-up.
 */
export const RULES: Record<string, { banned: string[]; requiredLine: string }> = {
  "Loans & finance": { banned: ["guaranteed approval", "100% approval", "loan for everyone", "no documents needed", "lowest interest rate"], requiredLine: "T&C apply. Loans subject to eligibility and lender approval." },
  "Clinic & healthcare": { banned: ["guaranteed cure", "100% cure", "no side effects", "best doctor", "permanent solution"], requiredLine: "Results vary from person to person. Please consult a doctor." },
  "Education & coaching": { banned: ["guaranteed rank", "guaranteed selection", "100% placement", "guaranteed job"], requiredLine: "Results depend on individual effort." },
  "Real estate": { banned: ["guaranteed returns", "assured appreciation", "risk-free investment"], requiredLine: "T&C apply. Subject to availability." },
  "Retail & shop": { banned: ["lowest price guaranteed", "100% original guaranteed"], requiredLine: "T&C apply. Offer valid while stocks last." },
  "Restaurant & food": { banned: ["100% healthy", "cures", "guaranteed weight loss"], requiredLine: "" },
  "Marketing agency": { banned: ["guaranteed results", "guaranteed followers", "#1 agency"], requiredLine: "" },
  Other: { banned: ["guaranteed results", "100% guaranteed"], requiredLine: "" },
};
