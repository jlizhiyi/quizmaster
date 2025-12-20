import { useState } from 'react';
import { awsQuestions } from '../data/quizzes/aws';
import { generateQuiz } from '../utils/quizUtils';

// Import our new screens
import WelcomeScreen from '../components/quiz/WelcomeScreen';
import ResultsScreen from '../components/quiz/ResultsScreen';

// Import the existing quiz components
import ProgressStats from '../components/quiz/ProgressStats';
import QuestionCard from '../components/quiz/QuestionCard';
import QuizControls from '../components/quiz/QuizControls';
import QuestionNavigator from '../components/quiz/QuestionNavigator';
import ConceptModal from '../components/quiz/ConceptModal';

const QUIZ_LENGTH = 10;

export default function AWSQuizPage() {
  // New state to manage the quiz phase: 'welcome', 'in_progress', 'results'
  const [quizState, setQuizState] = useState('welcome');

  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [activeConcept, setActiveConcept] = useState(null);

  // --- State Transition Handlers ---
  const handleStartQuiz = () => {
    setQuizQuestions(generateQuiz(awsQuestions, QUIZ_LENGTH));
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setUserAnswers({});
    setScore(0);
    setQuizState('in_progress');
  };

  const handleFinishQuiz = () => {
    setQuizState('results');
  };

  const handleRestartQuiz = () => {
    setQuizState('welcome');
  };

  // --- In-Quiz Handlers ---
  const handleAnswerSelect = (optionIndex) => {
    if (userAnswers[currentQuestionIndex] === undefined) {
      setSelectedAnswer(optionIndex);
    }
  };

  const submitAnswer = () => {
    if (selectedAnswer === null) return;
    const question = quizQuestions[currentQuestionIndex];
    const isCorrect = selectedAnswer === question.correct;

    if (isCorrect) {
      setScore(prevScore => prevScore + 1);
    }
    
    setUserAnswers(prevAnswers => ({
      ...prevAnswers,
      [currentQuestionIndex]: {
        selected: selectedAnswer,
        isCorrect: isCorrect,
      }
    }));
  };

  const nextQuestion = () => {
    setCurrentQuestionIndex(prev => prev + 1);
    setSelectedAnswer(null);
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setSelectedAnswer(null);
    }
  };

  const handleNavClick = (index) => {
    setCurrentQuestionIndex(index);
    setSelectedAnswer(null);
  };

  const handleResetQuiz = () => {
    setQuizQuestions(generateQuiz(awsQuestions, QUIZ_LENGTH));
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setUserAnswers({});
    setScore(0);
    // Stays in 'in_progress' state, just resets the quiz
  };

  const handleConceptClick = (concept) => {
    setActiveConcept(concept);
  };

  // --- Conditional Rendering ---
  if (quizState === 'welcome') {
    return <WelcomeScreen onStartQuiz={handleStartQuiz} />;
  }

  if (quizState === 'results') {
    return (
      <ResultsScreen 
        score={score} 
        totalQuestions={quizQuestions.length} 
        onRestart={handleRestartQuiz}
        quizQuestions={quizQuestions} // Pass down the questions
        userAnswers={userAnswers}     // Pass down the user's answers
      />
    );
  }

  // --- Render the main quiz view if state is 'in_progress' ---
  const question = quizQuestions[currentQuestionIndex];
  const showResult = userAnswers[currentQuestionIndex] !== undefined;
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <ProgressStats
          answeredCount={Object.keys(userAnswers).length}
          totalQuestions={quizQuestions.length}
          score={score}
        />
        <div className="text-center mb-6">
          <span className="bg-white px-4 py-2 rounded-full shadow-md text-gray-700 font-medium">
            Question {currentQuestionIndex + 1} of {quizQuestions.length}
          </span>
        </div>
        <QuestionCard 
          question={question}
          selectedAnswer={userAnswers[currentQuestionIndex]?.selected ?? selectedAnswer}
          handleAnswerSelect={handleAnswerSelect}
          showResult={showResult}
          onConceptClick={handleConceptClick}
        />
        <QuizControls 
          prevQuestion={prevQuestion}
          nextQuestion={nextQuestion}
          submitAnswer={submitAnswer}
          selectedAnswer={selectedAnswer}
          showResult={showResult}
          isLastQuestion={currentQuestionIndex === quizQuestions.length - 1}
          onFinishQuiz={handleFinishQuiz}
          resetQuiz={handleResetQuiz}
        />
        <QuestionNavigator
          questions={quizQuestions}
          currentQuestionIndex={currentQuestionIndex}
          userAnswers={userAnswers}
          handleNavClick={handleNavClick}
        />
        <ConceptModal 
          concept={activeConcept} 
          onClose={() => setActiveConcept(null)} 
        />
      </div>
    </div>
  );
}