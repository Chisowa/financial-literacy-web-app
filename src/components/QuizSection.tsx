import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { CheckCircle, XCircle, Award, Trophy, Star } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const quizQuestions: Question[] = [
  {
    id: 1,
    question: "What percentage of your income should you ideally save each month?",
    options: ["5%", "10%", "20%", "50%"],
    correct: 2,
    explanation: "Financial experts recommend saving at least 20% of your income for emergencies and future goals."
  },
  {
    id: 2,
    question: "In Zambia, what is the best first step when starting to save money?",
    options: ["Buy expensive items", "Open a bank account", "Spend on business", "Give loans to friends"],
    correct: 1,
    explanation: "Opening a bank account keeps your money safe and helps you track your savings progress."
  },
  {
    id: 3,
    question: "If you earn ZMW 2,000 per month, how much should you save?",
    options: ["ZMW 100", "ZMW 200", "ZMW 400", "ZMW 800"],
    correct: 2,
    explanation: "ZMW 400 represents 20% of ZMW 2,000, which is the recommended savings rate."
  }
];

const QuizSection = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === quizQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    setShowResult(true);
    
    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setQuizComplete(true);
      }
    }, 2000);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizComplete(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage >= 80) return { message: "Excellent! You're a financial literacy star!", icon: Trophy, color: "text-warning" };
    if (percentage >= 60) return { message: "Good job! Keep learning and growing!", icon: Award, color: "text-success" };
    return { message: "Keep practicing! Every step counts!", icon: Star, color: "text-primary" };
  };

  if (quizComplete) {
    const scoreMessage = getScoreMessage();
    const ScoreIcon = scoreMessage.icon;
    
    return (
      <section className="py-16 px-4 bg-gradient-to-br from-success/5 to-primary/5">
        <div className="container mx-auto">
          <Card className="max-w-2xl mx-auto p-8 text-center animate-bounce-in">
            <div className={`w-20 h-20 ${scoreMessage.color} bg-current/10 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-glow`}>
              <ScoreIcon className={`w-10 h-10 ${scoreMessage.color}`} />
            </div>
            
            <h2 className="text-3xl font-display font-bold mb-4">Quiz Complete! 🎉</h2>
            <p className="text-xl mb-6">{scoreMessage.message}</p>
            
            <div className="bg-muted rounded-xl p-6 mb-8">
              <h3 className="text-2xl font-bold text-primary mb-2">Your Score</h3>
              <p className="text-4xl font-bold text-gradient">{score} / {quizQuestions.length}</p>
              <p className="text-muted-foreground mt-2">
                {Math.round((score / quizQuestions.length) * 100)}% Correct
              </p>
            </div>
            
            <div className="space-y-4">
              <Button className="btn-primary w-full" onClick={resetQuiz}>
                Take Quiz Again
              </Button>
              <p className="text-sm text-muted-foreground">
                Badge earned: Financial Basics Explorer! 🏆
              </p>
            </div>
          </Card>
        </div>
      </section>
    );
  }

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-success/5 to-primary/5">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-gradient">
            Financial Literacy Quiz
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Test your knowledge and earn badges! Answer questions about budgeting, saving, and money management.
          </p>
        </div>

        <Card className="max-w-3xl mx-auto p-8">
          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Question {currentQuestion + 1} of {quizQuestions.length}</span>
              <span className="text-sm font-medium">{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>

          {!showResult ? (
            <div className="animate-slide-up">
              {/* Question */}
              <h3 className="text-2xl font-display font-bold mb-8 text-center">
                {question.question}
              </h3>

              {/* Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={`p-4 rounded-xl border-2 text-left transition-all duration-300 ${
                      selectedAnswer === index
                        ? 'border-primary bg-primary/10 shadow-lg'
                        : 'border-border hover:border-primary/50 hover:bg-accent'
                    }`}
                  >
                    <span className="font-semibold">{String.fromCharCode(65 + index)}. </span>
                    {option}
                  </button>
                ))}
              </div>

              {/* Submit button */}
              <Button 
                className="btn-primary w-full text-lg"
                disabled={selectedAnswer === null}
                onClick={handleNextQuestion}
              >
                {currentQuestion === quizQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'}
              </Button>
            </div>
          ) : (
            <div className="text-center animate-bounce-in">
              {/* Result */}
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
                selectedAnswer === question.correct ? 'bg-success/20 text-success' : 'bg-destructive/20 text-destructive'
              }`}>
                {selectedAnswer === question.correct ? (
                  <CheckCircle className="w-10 h-10" />
                ) : (
                  <XCircle className="w-10 h-10" />
                )}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {selectedAnswer === question.correct ? 'Correct! 🎉' : 'Not quite right 🤔'}
              </h3>

              <div className="bg-muted rounded-xl p-6 mb-6">
                <p className="text-muted-foreground mb-2">Explanation:</p>
                <p className="font-medium">{question.explanation}</p>
              </div>

              <p className="text-muted-foreground">
                {currentQuestion < quizQuestions.length - 1 ? 'Moving to next question...' : 'Calculating your score...'}
              </p>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
};

export default QuizSection;