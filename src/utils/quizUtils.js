/**
 * Shuffles an array in place using the Fisher-Yates algorithm.
 * @param {Array} array - The array to shuffle.
 * @returns {Array} The shuffled array.
 */

const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
};

/**
 * Generates a new quiz session.
 * @param {Array} allQuestions - The pool of all available questions.
 * @param {number} numQuestions - The number of questions to include in the quiz.
 * @returns {Array} The selected and shuffled questions for the quiz session.
 */

export const generateQuiz = (allQuestions, numQuestions) => {
    if (!allQuestions?.length) return [];
    const shuffledQuestions = shuffleArray([...allQuestions]).slice(0, numQuestions);
    return shuffledQuestions.map(question => {
        const correctAnswer = question.options[question.correct];
        const shuffledOptions = shuffleArray([...question.options]);
        const newCorrectIndex = shuffledOptions.indexOf(correctAnswer);
        return {
            ...question,
            options: shuffledOptions,
            correct: newCorrectIndex
        };
    });
};