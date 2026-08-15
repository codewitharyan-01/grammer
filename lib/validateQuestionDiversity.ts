import { partAQuestions } from '../data/partA';
import { partBQuestions } from '../data/partB';
import { partCQuestions } from '../data/partC';

const allQuestions = [...partAQuestions, ...partBQuestions, ...partCQuestions];

function normalize(text: string): string {
  if (!text) return "";
  return text
    .toLowerCase()
    .replace(/[^\w\s]/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function validateQuestions() {
  let hasErrors = false;
  console.log('--- Validating Question Diversity ---');

  if (partAQuestions.length !== 50) {
    console.error(`Part A must have 50 questions, found ${partAQuestions.length}`);
    hasErrors = true;
  }
  if (partBQuestions.length !== 50) {
    console.error(`Part B must have 50 questions, found ${partBQuestions.length}`);
    hasErrors = true;
  }
  if (partCQuestions.length !== 50) {
    console.error(`Part C must have 50 questions, found ${partCQuestions.length}`);
    hasErrors = true;
  }

  const ids = new Set<string>();
  const questionTexts = new Set<string>();
  const optionsCombos = new Set<string>();

  const answerDist = { A: 0, B: 0, C: 0, D: 0 };
  const partADist = { A: 0, B: 0, C: 0, D: 0 };
  const partBDist = { A: 0, B: 0, C: 0, D: 0 };
  const partCDist = { A: 0, B: 0, C: 0, D: 0 };

  allQuestions.forEach((q) => {
    // 1. Check ID uniqueness
    if (ids.has(q.id)) {
      console.error(`Duplicate ID found: ${q.id}`);
      hasErrors = true;
    }
    ids.add(q.id);

    // 2. Check Question Text uniqueness
    const normText = normalize(q.question);
    if (questionTexts.has(normText)) {
      console.error(`Duplicate question text found: ${q.question} (ID: ${q.id})`);
      hasErrors = true;
    }
    questionTexts.add(normText);

    // 3. Check exact Options Combo uniqueness
    const optCombo = q.options.map(o => normalize(o.text)).sort().join('|');
    if (optionsCombos.has(optCombo)) {
      console.error(`Duplicate options combo found for ID: ${q.id}`);
      hasErrors = true;
    }
    optionsCombos.add(optCombo);

    // 4. Validate fields exist
    if (!q.detailedExplanation || !q.grammarRule || !q.takeaway) {
      console.error(`Missing explanation fields in ID: ${q.id}`);
      hasErrors = true;
    }

    if (!q.optionExplanations?.A || !q.optionExplanations?.B || !q.optionExplanations?.C || !q.optionExplanations?.D) {
      console.error(`Missing option explanations in ID: ${q.id}`);
      hasErrors = true;
    }

    if (q.options.length !== 4) {
      console.error(`Question ${q.id} does not have exactly 4 options.`);
      hasErrors = true;
    }

    // Record correct option distribution
    answerDist[q.correctOption]++;
    if (q.part === 'partA') partADist[q.correctOption]++;
    if (q.part === 'partB') partBDist[q.correctOption]++;
    if (q.part === 'partC') partCDist[q.correctOption]++;
  });

  // Validate distributions (15% to 35% per part = 7.5 to 17.5 questions per part)
  const checkDist = (dist: Record<string, number>, partName: string) => {
    Object.keys(dist).forEach((opt) => {
      const count = dist[opt as keyof typeof dist];
      if (count < 7 || count > 18) {
         console.error(`${partName} Option ${opt} is out of bounds (15-35%). Found: ${count}/50`);
         hasErrors = true;
      }
    });
  };

  checkDist(partADist, 'Part A');
  checkDist(partBDist, 'Part B');
  checkDist(partCDist, 'Part C');

  if (hasErrors) {
    console.error('Validation FAILED.');
    process.exit(1);
  } else {
    console.log('Validation PASSED! 150 unique questions verified.');
    console.log('Answer Distribution:', answerDist);
  }
}

validateQuestions();
