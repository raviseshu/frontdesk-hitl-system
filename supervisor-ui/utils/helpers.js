/**
 * Extract keywords from a question
 */
function extractKeywords(question) {
  const stopWords = new Set([
    'do','you','have','what','is','the','a','an','are','can','could','how','when','where','who'
  ]);
  return question
    .toLowerCase()
    .split(/\s+/)
    .filter(w => w.length > 3 && !stopWords.has(w))
    .slice(0,5);
}

/**
 * Format ISO timestamp to local string
 */
function formatTime(isoString) {
  if (!isoString) return 'N/A';
  return new Date(isoString).toLocaleString();
}

module.exports = { extractKeywords, formatTime };
