// Shared by the browser and the API so both agree on what is valid.
export const SERVICES = {
  ai: { label: "AI automation or agents", weeks: 4, first: "Map the manual task you want automated" },
  web: { label: "Website or web app", weeks: 3, first: "List the pages and user actions you need" },
  cloud: { label: "Cloud setup or migration", weeks: 3, first: "Audit current hosting and costs" },
  seo: { label: "SEO and digital growth", weeks: 6, first: "Audit current traffic and search ranking" },
};
export const SIZES = { small: ["One focused feature", 1], medium: ["A full product", 2], large: ["Several connected systems", 3] };
export const TIMELINES = { urgent: "Within 1 month", normal: "1 to 3 months", flexible: "Flexible" };

export function makePlan({ service, size, timeline }) {
  const s = SERVICES[service];
  const weeks = s.weeks * SIZES[size][1];
  return {
    weeks,
    tight: timeline === "urgent" && weeks > 4,
    steps: [s.first, "Agree on scope and a first milestone", "Build, review weekly, then launch"],
  };
}

export function validate(d = {}) {
  const errors = {};
  const text = (v) => (typeof v === "string" ? v.trim() : "");
  if (!Object.hasOwn(SERVICES, d.service)) errors.service = "Choose a service.";
  if (!Object.hasOwn(SIZES, d.size)) errors.size = "Choose a project size.";
  if (!Object.hasOwn(TIMELINES, d.timeline)) errors.timeline = "Choose a timeline.";
  if (text(d.name).length < 2 || text(d.name).length > 80) errors.name = "Enter your name (2 to 80 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text(d.email)) || text(d.email).length > 120) errors.email = "Enter a valid email address.";
  if (text(d.details).length < 20 || text(d.details).length > 1000) errors.details = "Describe the project in 20 to 1000 characters.";
  return errors;
}
