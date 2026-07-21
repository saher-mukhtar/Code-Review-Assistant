const reviewOutput = document.getElementById('reviewOutput');
const inputCode = document.getElementById('inputCode');
const demoAction = document.getElementById('demoAction');
const runReview = document.getElementById('runReview');
const resetCode = document.getElementById('resetCode');

const defaultSnippet = `// Example JavaScript function
function calculateScore(review) {
  return review.lines.length * review.qualityFactor;
}`;

function buildReview(code) {
  if (!code.trim()) {
    return {
      summary: 'No code was provided.',
      strengths: ['The demo is ready for your input.'],
      improvements: ['Paste a code snippet above and click Run review.'],
    };
  }

  const suggestions = [];
  const strength = ['The code is concise and uses a simple structure.'];

  if (code.includes('review.lines.length')) {
    suggestions.push('Validate the `review` object before accessing nested properties.');
  }
  if (code.includes('function') && !code.includes('const ') && !code.includes('let ')) {
    suggestions.push('Consider using a stable variable declaration style for consistency.');
  }
  if (!code.includes('return')) {
    suggestions.push('Ensure the function returns a useful value or document why no return is required.');
  }

  if (!suggestions.length) {
    suggestions.push('The code looks clean and readable. Add comments if the logic grows more complex.');
  }

  return {
    summary: 'This demo review identifies key quality improvements and safety checks to make your snippet more robust.',
    strengths: strength,
    improvements: suggestions,
  };
}

function renderReview(review) {
  reviewOutput.innerHTML = `
    <p>${review.summary}</p>
    <div>
      <strong>Strengths</strong>
      <ul>${review.strengths.map(item => `<li>${item}</li>`).join('')}</ul>
    </div>
    <div>
      <strong>Improvement suggestions</strong>
      <ul>${review.improvements.map(item => `<li>${item}</li>`).join('')}</ul>
    </div>
  `;
}

function analyzeSnippet(code) {
  const review = buildReview(code);
  renderReview(review);
}

demoAction.addEventListener('click', () => {
  inputCode.value = defaultSnippet;
  analyzeSnippet(defaultSnippet);
});

runReview.addEventListener('click', () => {
  analyzeSnippet(inputCode.value || defaultSnippet);
});

resetCode.addEventListener('click', () => {
  inputCode.value = defaultSnippet;
  reviewOutput.innerHTML = '<p>Sample code has been restored. Click Run review to inspect it.</p>';
});

inputCode.value = defaultSnippet;
