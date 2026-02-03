import React, { useState, useEffect } from 'react';
import { Trophy, RefreshCw, Check, X, Brain, Clock } from 'lucide-react';

export default function QuizApp() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [answers, setAnswers] = useState([]);

  const questions = [
    {
      question: "O'zbekistonning poytaxti qaysi shahar?",
      options: ["Samarqand", "Toshkent", "Buxoro", "Farg'ona"],
      correct: 1,
      category: "Geografiya"
    },
    {
      question: "Quyoshdan Yerga yorug'lik necha daqiqada yetib keladi?",
      options: ["5 daqiqa", "8 daqiqa", "10 daqiqa", "15 daqiqa"],
      correct: 1,
      category: "Fan"
    },
    {
      question: "Dunyodagi eng baland tog' qaysi?",
      options: ["K2", "Everest", "Kilimanjaro", "Elbrus"],
      correct: 1,
      category: "Geografiya"
    },
    {
      question: "Python dasturlash tili qachon yaratilgan?",
      options: ["1989", "1991", "1995", "2000"],
      correct: 1,
      category: "Texnologiya"
    },
    {
      question: "Insonning qancha suyagi bor?",
      options: ["186", "206", "226", "246"],
      correct: 1,
      category: "Biologiya"
    },
    {
      question: "FIFA Jahon chempionati birinchi marta qachon bo'lib o'tgan?",
      options: ["1926", "1930", "1934", "1938"],
      correct: 1,
      category: "Sport"
    },
    {
      question: "Qaysi element kimyoviy jadvalda 'Au' belgisi bilan belgilanadi?",
      options: ["Kumush", "Oltin", "Platina", "Alyuminiy"],
      correct: 1,
      category: "Kimyo"
    },
    {
      question: "Kompyuterda 1 kilobayt necha baytga teng?",
      options: ["100 bayt", "1000 bayt", "1024 bayt", "1048 bayt"],
      correct: 2,
      category: "Texnologiya"
    },
    {
      question: "Amir Temur qaysi asrda yashagan?",
      options: ["12-asr", "13-asr", "14-asr", "15-asr"],
      correct: 2,
      category: "Tarix"
    },
    {
      question: "Eng katta okean qaysi?",
      options: ["Atlantika", "Hind", "Tinch", "Shimoliy muz"],
      correct: 2,
      category: "Geografiya"
    },
    {
      question: "Yorug'lik tezligi soniyasiga necha km?",
      options: ["100,000 km", "200,000 km", "300,000 km", "400,000 km"],
      correct: 2,
      category: "Fizika"
    },
    {
      question: "Alisher Navoiy asarlari qaysi tilda yozilgan?",
      options: ["Fors tilida", "Arab tilida", "O'zbek tilida", "Turk tilida"],
      correct: 2,
      category: "Adabiyot"
    }
  ];

  useEffect(() => {
    if (!quizFinished && selectedAnswer === null && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && selectedAnswer === null) {
      handleTimeout();
    }
  }, [timeLeft, quizFinished, selectedAnswer]);

  const handleTimeout = () => {
    setAnswers([...answers, { selected: null, correct: questions[currentQuestion].correct }]);
    setShowResult(true);
    setTimeout(() => {
      moveToNext();
    }, 2000);
  };

  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(index);
    const isCorrect = index === questions[currentQuestion].correct;
    
    setAnswers([...answers, { selected: index, correct: questions[currentQuestion].correct }]);
    
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setShowResult(true);
    
    setTimeout(() => {
      moveToNext();
    }, 2000);
  };

  const moveToNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setTimeLeft(20);
    } else {
      setQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizFinished(false);
    setTimeLeft(20);
    setAnswers([]);
  };

  const getButtonClass = (index) => {
    if (!showResult) {
      return 'bg-white hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-400';
    }
    
    if (index === questions[currentQuestion].correct) {
      return 'bg-green-500 text-white border-2 border-green-600';
    }
    
    if (index === selectedAnswer && index !== questions[currentQuestion].correct) {
      return 'bg-red-500 text-white border-2 border-red-600';
    }
    
    return 'bg-gray-100 border-2 border-gray-200';
  };

  if (quizFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full">
          <div className="text-center">
            <Trophy className="mx-auto mb-4 text-yellow-500" size={80} />
            <h1 className="text-4xl font-black text-gray-800 mb-4">Quiz Tugadi! 🎉</h1>
            
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 mb-6 text-white">
              <div className="text-6xl font-black mb-2">{score}/{questions.length}</div>
              <div className="text-2xl font-bold">{percentage}% To'g'ri</div>
            </div>

            <div className="mb-6">
              {percentage >= 80 && (
                <p className="text-2xl font-bold text-green-600">Ajoyib natija! 🏆</p>
              )}
              {percentage >= 60 && percentage < 80 && (
                <p className="text-2xl font-bold text-blue-600">Yaxshi natija! 👍</p>
              )}
              {percentage >= 40 && percentage < 60 && (
                <p className="text-2xl font-bold text-yellow-600">O'rtacha natija 📚</p>
              )}
              {percentage < 40 && (
                <p className="text-2xl font-bold text-red-600">Ko'proq mashq qiling 💪</p>
              )}
            </div>

            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <h3 className="font-bold text-gray-700 mb-3">Natijalar:</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-green-100 rounded-lg p-3">
                  <div className="text-2xl font-bold text-green-600">{score}</div>
                  <div className="text-sm text-gray-600">To'g'ri</div>
                </div>
                <div className="bg-red-100 rounded-lg p-3">
                  <div className="text-2xl font-bold text-red-600">{questions.length - score}</div>
                  <div className="text-sm text-gray-600">Noto'g'ri</div>
                </div>
              </div>
            </div>

            <button
              onClick={restartQuiz}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-4 px-8 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 mx-auto"
            >
              <RefreshCw size={24} />
              Qaytadan boshlash
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-3xl w-full">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <Brain className="text-purple-600" size={32} />
            <h1 className="text-3xl font-black text-gray-800">Bilim Quiz</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-purple-100 px-4 py-2 rounded-xl">
              <span className="font-bold text-purple-600">
                {currentQuestion + 1}/{questions.length}
              </span>
            </div>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold ${
              timeLeft <= 5 ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
            }`}>
              <Clock size={20} />
              {timeLeft}s
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-full transition-all duration-500"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Category Badge */}
        <div className="mb-4">
          <span className="bg-gradient-to-r from-orange-400 to-pink-400 text-white px-4 py-2 rounded-full text-sm font-bold">
            {questions[currentQuestion].category}
          </span>
        </div>

        {/* Question */}
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {questions[currentQuestion].question}
          </h2>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 gap-4 mb-6">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={selectedAnswer !== null}
              className={`
                ${getButtonClass(index)}
                p-5 rounded-xl font-bold text-left text-lg
                transition-all duration-200 hover:scale-102
                disabled:cursor-not-allowed
                flex items-center justify-between
              `}
            >
              <span>{option}</span>
              {showResult && index === questions[currentQuestion].correct && (
                <Check className="text-white" size={28} />
              )}
              {showResult && index === selectedAnswer && index !== questions[currentQuestion].correct && (
                <X className="text-white" size={28} />
              )}
            </button>
          ))}
        </div>

        {/* Score */}
        <div className="flex justify-between items-center">
          <div className="bg-gradient-to-r from-green-400 to-blue-400 text-white px-6 py-3 rounded-xl font-bold text-lg">
            Ball: {score}
          </div>
          {showResult && selectedAnswer !== null && (
            <div className={`px-6 py-3 rounded-xl font-bold text-lg ${
              selectedAnswer === questions[currentQuestion].correct 
                ? 'bg-green-500 text-white' 
                : 'bg-red-500 text-white'
            }`}>
              {selectedAnswer === questions[currentQuestion].correct ? '✅ To\'g\'ri!' : '❌ Noto\'g\'ri!'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}