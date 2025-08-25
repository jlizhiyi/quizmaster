// src/components/quiz/QuizControls.jsx
import React from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Check } from 'lucide-react';

export default function QuizControls({
  prevQuestion,
  resetQuiz,
  nextQuestion,
  submitAnswer,
  selectedAnswer,
  showResult,
  isLastQuestion, // New prop
  onFinishQuiz, // New prop
}) {
  return (
    <div className="flex justify-center items-center gap-4 mb-8">
      <button
        onClick={prevQuestion}
        className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition-colors duration-200"
      >
        <ChevronLeft className="w-5 h-5" /> Previous
      </button>

      {/* This is the main button logic */}
      {!showResult ? (
        <button
          onClick={submitAnswer}
          disabled={selectedAnswer === null}
          className={`px-8 py-3 rounded-lg font-medium transition-colors duration-200 text-lg ${
            selectedAnswer !== null ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Submit
        </button>
      ) : isLastQuestion ? (
        <button
          onClick={onFinishQuiz}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg transition-colors duration-200 text-lg font-semibold"
        >
          Finish Quiz <Check className="w-5 h-5" />
        </button>
      ) : (
        <button
          onClick={nextQuestion}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition-colors duration-200 text-lg font-semibold"
        >
          Next Question <ChevronRight className="w-5 h-5" />
        </button>
      )}

      <button
        onClick={resetQuiz}
        className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg transition-colors duration-200"
      >
        <RotateCcw className="w-5 h-5" /> Reset
      </button>
    </div>
  );
}