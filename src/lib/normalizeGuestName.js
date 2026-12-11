export default function normalizeGuestName(name) {
  return name.normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();
}
