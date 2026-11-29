export type QuizScoreQuestion = {
  id: string;
  options: string[];
  correctIndex: number;
};

export function scoreQuiz(questions: QuizScoreQuestion[], answers: Record<string, number>) {
  let correct = 0;
  for (const question of questions) {
    const chosen = answers[question.id];
    const inRange =
      Number.isInteger(chosen) && chosen >= 0 && chosen < question.options.length;
    if (inRange && chosen === question.correctIndex) correct += 1;
  }
  return {
    correct,
    total: questions.length,
    score: questions.length === 0 ? 0 : correct / questions.length,
  };
}