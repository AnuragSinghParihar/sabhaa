/**
 * PROPOSED launch pricing. Not final: confirm against real AI cost per company
 * (measure the first 10 customers) before charging anyone.
 * Prices are per month, in rupees, before GST.
 */
export const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: 1999,
    for: "One shop, clinic or agency getting started",
    posts: 12,
    features: ["1 brand", "12 posts a month", "Instagram + LinkedIn", "Posters in 3 sizes", "2 languages", "Approve from your phone"],
  },
  {
    id: "growth",
    name: "Growth",
    price: 4999,
    popular: true,
    for: "A business that posts almost every day",
    posts: 30,
    features: ["1 brand", "30 posts a month", "Reels included", "Festival calendar", "3 team members", "Rejection reasons teach the council"],
  },
  {
    id: "pro",
    name: "Pro",
    price: 9999,
    for: "Multi-branch businesses and small agencies",
    posts: 75,
    features: ["Up to 3 brands", "75 posts a month", "Autopilot mode", "10 team members", "Priority rendering", "Custom compliance rules"],
  },
] as const;
