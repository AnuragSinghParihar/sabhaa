/**
 * The twelve council members. `glyph` is the first syllable of the name in
 * Devanagari; it is what appears on each member's seal.
 */
export const MEMBERS = [
  { id: "sutradhar", glyph: "सू", name: "Sutradhar", role: "Chair", does: "Runs the meeting and makes the final call.", color: "#f5a300" },
  { id: "chanakya", glyph: "चा", name: "Chanakya", role: "Strategist", does: "Plans the week: themes, products, timing.", color: "#2a2877" },
  { id: "khoji", glyph: "खो", name: "Khoji", role: "Trend scout", does: "Searches the web for festivals, news and formats.", color: "#1d7a58" },
  { id: "kosh", glyph: "को", name: "Kosh", role: "Knowledge keeper", does: "Knows every fact about your business. Stops guesses.", color: "#0e6f8f" },
  { id: "kalam", glyph: "क", name: "Kalam", role: "Writer", does: "Captions, hooks and headlines in English.", color: "#6b3fa0" },
  { id: "shabd", glyph: "श", name: "Shabd", role: "Language writer", does: "Natural captions in your customers' language.", color: "#b8336a" },
  { id: "rangrez", glyph: "रं", name: "Rangrez", role: "Designer", does: "Picks the layout and writes the poster.", color: "#c2591a" },
  { id: "gati", glyph: "ग", name: "Gati", role: "Reel maker", does: "Turns scripts into short vertical videos.", color: "#8a6d00" },
  { id: "drishti", glyph: "दृ", name: "Drishti", role: "Layout inspector", does: "Rejects overlapping, cut-off or tiny text.", color: "#a8323e" },
  { id: "kasauti", glyph: "कस", name: "Kasauti", role: "Critic", does: "Scores every post. Weak ones go back.", color: "#2f5fa8" },
  { id: "kavach", glyph: "कव", name: "Kavach", role: "Compliance", does: "Blocks anything that breaks your industry's rules.", color: "#2c6e49" },
  { id: "doot", glyph: "दू", name: "Doot", role: "Publisher", does: "Schedules and posts after you approve.", color: "#4a4a4a" },
] as const;

export type MemberId = (typeof MEMBERS)[number]["id"];
export const MEMBER = Object.fromEntries(MEMBERS.map((m) => [m.id, m])) as Record<MemberId, (typeof MEMBERS)[number]>;
