const TRAVEL = [
  ["Train", "Comfortable for long routes"],
  ["Bus", "Budget-friendly"],
  ["Flight", "Fastest option"],
  ["Own vehicle", "Self-drive or hired car"],
  ["Help me choose", "We suggest the best fit"],
];
const STAY = [
  ["Dharamshala", "Simple, close to temples"],
  ["Budget", "Clean and basic"],
  ["Standard", "Comfortable mid-range"],
  ["Premium", "Extra comfort"],
  ["No stay needed", "Day visit only"],
];
const NEEDS = [
  ["Mobility support", ""],
  ["Wheelchair access", ""],
  ["Medical facility nearby", ""],
];
const validDate = (value) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(+date) && date.toISOString().startsWith(value);
};
const today = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(new Date());
const validText = (value, max) => typeof value === "string" && value.trim() && value.length <= max;
const includes = (list, value) => list.some(([label]) => label === value);

function validate(d, step) {
  switch (step) {
    case 1:
      if (typeof d.destination !== "string" || !/^(pkg:)?[a-z0-9-]{1,50}$/.test(d.destination))
        return "Choose a destination.";
      break;
    case 2:
      if (typeof d.flexible !== "boolean") return "Check your dates.";
      if (!d.flexible) {
        if (!validDate(d.start) || d.start < today())
          return "Choose today or a later start date, or select flexible dates.";
        if (d.end !== "" && (!validDate(d.end) || d.end < d.start))
          return "End date must be on or after the start date.";
      }
      break;
    case 3:
      if (
        ![d.adults, d.children, d.seniors].every((n) => Number.isInteger(n) && n >= 0 && n <= 20) ||
        d.adults + d.seniors < 1
      )
        return "Include an adult or senior and up to 20 people per category.";
      break;
    case 4:
      if (!includes(TRAVEL, d.travel)) return "Select a travel preference.";
      break;
    case 5:
      if (d.stay !== null && !includes(STAY, d.stay)) return "Check your stay preference.";
      break;
    case 6:
      if (
        !Array.isArray(d.needs) ||
        d.needs.length > 3 ||
        !d.needs.every((v) => includes(NEEDS, v)) ||
        d.language !== "English" ||
        typeof d.notes !== "string" ||
        d.notes.length > 500
      )
        return "Check your preferences and notes.";
      break;
    case 7:
      if (!validText(d.name, 100)) return "Enter your name.";
      if (
        !validText(d.contact, 160) ||
        !(
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.contact) ||
          (/^\+?[\d ()-]+$/.test(d.contact) && /^\d{8,15}$/.test(d.contact.replace(/\D/g, "")))
        )
      )
        return "Enter a valid phone number or email.";
      if (d.consent !== true) return "Please tick the consent box.";
  }
  return "";
}
module.exports = { TRAVEL, STAY, NEEDS, validate, today };
