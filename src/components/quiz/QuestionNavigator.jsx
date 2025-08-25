import React from 'react';

export default function QuestionNavigator({
    questions,
    currentQuestionIndex,
    userAnswers,
    handleNavClick
}) {
    return (
        <div className="flex justify-center mt-8 gap-2 flex-wrap">
            {questions.map((_, index) => {
                const hasAnswer = userAnswers[index];
                const isCorrect = hasAnswer && hasAnswer.isCorrect;
                const isIncorrect = hasAnswer && !hasAnswer.isCorrect;

                return (
                    <button
                        key={index}
                        onClick={() => handleNavClick(index)}
                        aria-label={`Go to question ${index + 1}`}
                        className={`w-3 h-3 rounded-full transition-all duration-200 ${index === currentQuestionIndex
                                ? 'bg-blue-600 scale-125'
                                : isCorrect
                                    ? 'bg-green-400 hover:bg-green-500'
                                    : isIncorrect
                                        ? 'bg-red-400 hover:bg-red-500'
                                        : 'bg-gray-300 hover:bg-gray-400'
                            }`}
                    />
                );
            })}
        </div>
    );
}
