import React from 'react';

export default function ProgressStats({ answeredCount, totalQuestions, score }) {
    // --- FIX IS HERE ---
    // Calculate accuracy, but prevent dividing by zero if no questions are answered
    const accuracy = answeredCount > 0 ? (score / answeredCount) * 100 : 0;
    // Calculate the progress percentage
    const progress = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

    return (
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">AWS Cloud Practitioner</h1>
            <h2 className="text-xl text-gray-600 mb-4">Certification Quiz</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white p-4 rounded-lg shadow-md">
                    <div className="text-2xl font-bold text-blue-600">{answeredCount}/{totalQuestions}</div>
                    <div className="text-sm text-gray-600">Answered</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md">
                    <div className="text-2xl font-bold text-green-600">{score}</div>
                    <div className="text-sm text-gray-600">Correct</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md">
                    <div className="text-2xl font-bold text-purple-600">{Math.round(accuracy)}%</div>
                    <div className="text-sm text-gray-600">Accuracy</div>
                </div>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                <div
                    className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        </div>
    );
}