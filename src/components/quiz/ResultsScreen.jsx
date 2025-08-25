import { useState } from 'react';
import { RotateCcw, ClipboardList, ArrowLeft, CheckCircle, XCircle } from 'lucide-react';

// The component now accepts the questions and user answers as props
export default function ResultsScreen({ score, totalQuestions, onRestart, quizQuestions, userAnswers }) {
  const [showReview, setShowReview] = useState(false);

  const accuracy = Math.round((score / totalQuestions) * 100);

  // --- Dynamic Feedback based on Score ---
  let feedback = {};
  if (accuracy >= 90) {
    feedback = {
      message: "Excellent! You've mastered the material.",
      color: "green",
    };
  } else if (accuracy >= 70) {
    feedback = {
      message: "Great job! You're well on your way.",
      color: "blue",
    };
  } else if (accuracy >= 50) {
    feedback = {
      message: "Good effort! A little more study will make a big difference.",
      color: "yellow",
    };
  } else {
    feedback = {
      message: "Keep practicing! Reviewing your answers is a great next step.",
      color: "red",
    };
  }

  const feedbackColors = {
    green: 'bg-green-100 border-green-500 text-green-800',
    blue: 'bg-blue-100 border-blue-500 text-blue-800',
    yellow: 'bg-yellow-100 border-yellow-500 text-yellow-800',
    red: 'bg-red-100 border-red-500 text-red-800',
  };

  // --- Main Render Logic ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-4xl">
        {showReview ? (
          // --- ANSWER REVIEW VIEW ---
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">Answer Review</h2>
              <button
                onClick={() => setShowReview(false)}
                className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" /> Back to Summary
              </button>
            </div>
            <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-4">
              {quizQuestions.map((question, index) => {
                const userAnswer = userAnswers[index];
                const isCorrect = userAnswer?.isCorrect;

                return (
                  <div key={question.id} className={`p-4 rounded-lg border-2 ${isCorrect ? 'border-green-300' : 'border-red-300'}`}>
                    <h3 className="font-semibold text-lg mb-3">{index + 1}. {question.question}</h3>
                    <div className="space-y-2 mb-3">
                      {question.options.map((option, optionIndex) => {
                        const isCorrectAnswer = optionIndex === question.correct;
                        const isUserSelection = optionIndex === userAnswer?.selected;
                        
                        let optionStyle = 'border-gray-200';
                        if (isCorrectAnswer) {
                          optionStyle = 'bg-green-100 border-green-500 text-green-900 font-semibold';
                        } else if (isUserSelection && !isCorrect) {
                          optionStyle = 'bg-red-100 border-red-500 text-red-900 font-semibold';
                        }
                        
                        return (
                          <div key={optionIndex} className={`flex items-center p-3 rounded border ${optionStyle}`}>
                            {isCorrectAnswer && <CheckCircle className="w-5 h-5 mr-2 text-green-600 flex-shrink-0" />}
                            {!isCorrectAnswer && isUserSelection && <XCircle className="w-5 h-5 mr-2 text-red-600 flex-shrink-0" />}
                            <span>{option}</span>
                          </div>
                        );
                      })}
                    </div>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-md">
                      <span className="font-semibold">Explanation:</span> {question.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          // --- SUMMARY VIEW ---
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Quiz Complete!</h1>
            <div className={`p-4 rounded-lg border-2 mb-6 ${feedbackColors[feedback.color]}`}>
              <p className="text-lg font-medium">{feedback.message}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-100 p-6 rounded-lg">
                <div className="text-sm font-semibold text-gray-600 uppercase">Score</div>
                <div className="text-5xl font-bold text-gray-800">{score}<span className="text-3xl text-gray-500">/{totalQuestions}</span></div>
              </div>
              <div className="bg-gray-100 p-6 rounded-lg">
                <div className="text-sm font-semibold text-gray-600 uppercase">Accuracy</div>
                <div className="text-5xl font-bold text-gray-800">{accuracy}<span className="text-3xl text-gray-500">%</span></div>
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <button
                onClick={onRestart}
                className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition-transform transform hover:scale-105 duration-300"
              >
                <RotateCcw className="w-5 h-5" /> Try Again
              </button>
              <button
                onClick={() => setShowReview(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-lg transition-transform transform hover:scale-105 duration-300"
              >
                <ClipboardList className="w-5 h-5" /> Review Answers
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}