import React from 'react';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

// Added two new props: isLastQuestion and onFinishQuiz
export default function QuizControls({ 
  prevQuestion, 
  nextQuestion,
  submitAnswer,
  selectedAnswer,
  showResult,
  isLastQuestion,
  onFinishQuiz,
  onReset
}) {
  return (
    <div className="flex justify-between items-center gap-4 mb-8">
      <button
        onClick={prevQuestion}
        className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition-colors duration-200"
      >
        <ChevronLeft className="w-5 h-5" /> Previous
      </button>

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
        // On the last question, show a "Finish" button
        <button
          onClick={onFinishQuiz}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg transition-colors duration-200 text-lg font-semibold"
        >
          Finish Quiz <CheckCircle className="w-5 h-5" />
        </button>
      ) : (
        // Otherwise, show the "Next Question" button
        <button
          onClick={nextQuestion}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition-colors duration-200 text-lg font-semibold"
        >
          Next Question <ChevronRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}