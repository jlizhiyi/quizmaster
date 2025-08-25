import React from 'react';

export default function WelcomeScreen({ onStartQuiz }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-blue-50 to-indigo-100 text-center p-4">
      <div className="bg-white p-10 rounded-xl shadow-2xl max-w-2xl">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          AWS Certification Quiz
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Test your knowledge for the AWS Cloud Practitioner exam. You'll face 10 randomly selected questions. Good luck!
        </p>
        <button
          onClick={onStartQuiz}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-lg text-xl transition-transform transform hover:scale-105 duration-300 shadow-lg"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
}