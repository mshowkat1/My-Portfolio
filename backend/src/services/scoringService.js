// Rule-based MVP scoring:
// 1) Answer length
// 2) Presence of technical keywords
// 3) Structured writing hints (bullet points / numbered list)
export const scoreAnswer = ({ answerText, keywords = [] }) => {
  const normalized = answerText.trim();
  const wordCount = normalized ? normalized.split(/\s+/).length : 0;
  const lowerAnswer = normalized.toLowerCase();

  const matchedKeywords = keywords.filter((keyword) =>
    lowerAnswer.includes(keyword.toLowerCase())
  ).length;

  const keywordRatio = keywords.length ? matchedKeywords / keywords.length : 0;
  const hasStructure = /(^\s*[-*•]\s+)|(^\s*\d+[.)]\s+)/m.test(normalized);

  const lengthScore = Math.min(100, wordCount * 2);
  const technicalScore = Math.round((lengthScore * 0.4) + (keywordRatio * 100 * 0.6));
  const communicationScore = Math.round((lengthScore * 0.6) + (hasStructure ? 30 : 10));
  const overallScore = Math.round((technicalScore + communicationScore) / 2);

  return {
    technicalScore: Math.max(0, Math.min(100, technicalScore)),
    communicationScore: Math.max(0, Math.min(100, communicationScore)),
    overallScore: Math.max(0, Math.min(100, overallScore))
  };
};

export const feedbackForScore = (score) => {
  if (score >= 80) return 'Excellent performance. You demonstrated clear, technical, and structured responses.';
  if (score >= 60) return 'Good job. Your answers are solid, but there is room to improve depth and clarity.';
  if (score >= 40) return 'Average performance. Try improving technical detail and communication structure.';
  return 'Needs improvement. Focus on fundamentals, concise structure, and relevant terminology.';
};
