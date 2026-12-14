export function isInstitutionalEmail(email) {
  if (!email || typeof email !== "string") return false;
  const normalized = email.trim().toLowerCase();
  const parts = normalized.split("@");
  if (parts.length !== 2) return false;

  const [localPart, domain] = parts;
  if (!localPart || !domain) return false;
  if (domain === "ac.bd") return false;

  return domain.endsWith(".ac.bd");
}

export function normalizeEmail(email) {
  return (email || "").trim().toLowerCase();
}
