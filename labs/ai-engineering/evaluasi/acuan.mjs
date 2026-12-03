export function evaluateSummary(reply, sourceIds) {
  const summary = typeof reply?.summary === "string" ? reply.summary.trim() : "";
  if (summary.length < 1 || summary.length > 1200) {
    return { readyForReview: false, reason: "INVALID_SUMMARY" };
  }
  if (!Array.isArray(reply.sources) || reply.sources.length === 0
    || !reply.sources.every((id) => typeof id === "string" && sourceIds.has(id))) {
    return { readyForReview: false, reason: "UNVERIFIED_SOURCE" };
  }
  return { readyForReview: true };
}
