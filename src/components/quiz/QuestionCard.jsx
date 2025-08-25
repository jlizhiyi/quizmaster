import React from 'react';
import { CheckCircle, X } from 'lucide-react';

export default function QuestionCard({
    question,
    selectedAnswer,
    handleAnswerSelect,
    showResult
}) {
    if (!question) return <div className="text-center p-8">Loading question...</div>;

    return (
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-6 leading-relaxed">
                    {question.question}
                </h3>
                <div className="space-y-3">
                    {question.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleAnswerSelect(index)}
                            disabled={showResult}
                            className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${showResult
                                    ? index === question.correct
                                        ? 'border-green-500 bg-green-50 text-green-800'
                                        : index === selectedAnswer && index !== question.correct
                                            ? 'border-red-500 bg-red-50 text-red-800'
                                            : 'border-gray-200 bg-gray-50 text-gray-600'
                                    : selectedAnswer === index
                                        ? 'border-blue-500 bg-blue-50 text-blue-800'
                                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                }`}
                        >
                            <div className="flex items-center">
                                <span className="font-medium mr-3">{String.fromCharCode(65 + index)}.</span>
                                <span>{option}</span>
                                {showResult && index === question.correct && <CheckCircle className="w-5 h-5 text-green-600 ml-auto" />}
                                {showResult && index === selectedAnswer && index !== question.correct && <X className="w-5 h-5 text-red-600 ml-auto" />}
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {showResult && (
                <div className="mb-6">
                    <div className={`p-4 rounded-lg ${selectedAnswer === question.correct ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
                        <div className={`font-semibold mb-2 ${selectedAnswer === question.correct ? 'text-green-800' : 'text-red-800'}`}>
                            {selectedAnswer === question.correct ? 'Correct!' : 'Incorrect'}
                        </div>
                        <div className="text-gray-700 text-sm leading-relaxed">{question.explanation}</div>
                    </div>
                </div>
            )}
        </div>
    );
}
