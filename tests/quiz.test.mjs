import assert from 'node:assert/strict';
import test from 'node:test';
import { QUIZ_QUESTIONS, evaluateAnswers } from '../src/domain/quiz.ts';

test('QUIZ_QUESTIONS contains exactly 8 questions with 3 unique style options each', () => {
  assert.equal(QUIZ_QUESTIONS.length, 8);
  for (const q of QUIZ_QUESTIONS) {
    assert.equal(q.options.length, 3);
    const styles = new Set(q.options.map((o) => o.style));
    assert.deepEqual(styles, new Set(['visual', 'auditori', 'kinestetik']));
  }
});

test('evaluateAnswers identifies single dominant learning style', () => {
  const answers = {
    q1: 'visual',
    q2: 'visual',
    q3: 'visual',
    q4: 'visual',
    q5: 'visual',
    q6: 'auditori',
    q7: 'kinestetik',
    q8: 'auditori',
  };
  const result = evaluateAnswers(answers);
  assert.equal(result.isCombined, false);
  assert.deepEqual(result.primaryStyles, ['visual']);
  assert.deepEqual(result.breakdown, { visual: 5, auditori: 2, kinestetik: 1 });
  assert.equal(result.tips.length, 4);
});

test('evaluateAnswers handles tie cleanly with combined tips', () => {
  const answers = {
    q1: 'auditori',
    q2: 'auditori',
    q3: 'auditori',
    q4: 'auditori',
    q5: 'kinestetik',
    q6: 'kinestetik',
    q7: 'kinestetik',
    q8: 'kinestetik',
  };
  const result = evaluateAnswers(answers);
  assert.equal(result.isCombined, true);
  assert.deepEqual(result.primaryStyles, ['auditori', 'kinestetik']);
  assert.equal(result.tips.length, 4);
});
