import React, { useState, useEffect } from 'react';
import { RefreshCw, Trophy, Star, Clock, Loader } from 'lucide-react';

export default function MemoryGame() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [loading, setLoading] = useState(true);
  const [bestScore, setBestScore] = useState(localStorage.getItem('memoryBestScore') || null);

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    let timer;
    if (gameStarted && !gameWon) {
      timer = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [gameStarted, gameWon]);

  useEffect(() => {
    if (solved.length === cards.length && cards.length > 0) {
      setGameWon(true);
      setGameStarted(false);
      
      if (!bestScore || moves < bestScore) {
        setBestScore(moves);
        localStorage.setItem('memoryBestScore', moves);
      }
    }
  }, [solved, cards]);

  const fetchImages = async () => {
    setLoading(true);
    try {
      // Turli kategoriyalardan rasmlar olish
      const categories = ['nature', 'animals', 'food', 'travel', 'architecture', 'technology'];
      const randomCategory = categories[Math.floor(Math.random() * categories.length)];
      
      const images = [];
      for (let i = 0; i < 8; i++) {
        const randomSeed = Math.random().toString(36).substring(7);
        images.push({
          id: i,
          url: `https://picsum.photos/seed/${randomSeed}/200/200`,
          category: randomCategory
        });
      }
      
      return images;
    } catch (error) {
      console.error('Rasmlarni yuklashda xatolik:', error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const initializeGame = async () => {
    setLoading(true);
    const images = await fetchImages();
    
    const shuffledCards = [...images, ...images]
      .sort(() => Math.random() - 0.5)
      .map((image, index) => ({
        id: index,
        imageId: image.id,
        url: image.url,
        isFlipped: false,
      }));
    
    setCards(shuffledCards);
    setFlipped([]);
    setSolved([]);
    setMoves(0);
    setTimeElapsed(0);
    setGameStarted(false);
    setGameWon(false);
    setLoading(false);
  };

  const handleCardClick = (id) => {
    if (!gameStarted) setGameStarted(true);
    
    if (flipped.length === 2 || flipped.includes(id) || solved.includes(id)) {
      return;
    }

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      
      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find(card => card.id === firstId);
      const secondCard = cards.find(card => card.id === secondId);

      if (firstCard.imageId === secondCard.imageId) {
        setSolved([...solved, firstId, secondId]);
        setFlipped([]);
      } else {
        setTimeout(() => {
          setFlipped([]);
        }, 1000);
      }
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getStars = () => {
    if (moves <= 15) return 3;
    if (moves <= 25) return 2;
    return 1;
  };

  if (gameWon) {
    const stars = getStars();
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full">
          <div className="text-center">
            <Trophy className="mx-auto mb-4 text-yellow-500 animate-bounce" size={80} />
            <h1 className="text-4xl font-black text-gray-800 mb-4">G'alaba! 🎉</h1>
            
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 mb-6 text-white">
              <div className="flex justify-center gap-2 mb-4">
                {[...Array(3)].map((_, i) => (
                  <Star
                    key={i}
                    size={40}
                    className={i < stars ? 'fill-yellow-300 text-yellow-300' : 'text-white/30'}
                  />
                ))}
              </div>
              <div className="text-5xl font-black mb-2">{moves}</div>
              <div className="text-xl font-bold">Harakatlar</div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-100 rounded-xl p-4">
                <Clock className="mx-auto mb-2 text-blue-600" size={32} />
                <div className="text-2xl font-bold text-blue-600">{formatTime(timeElapsed)}</div>
                <div className="text-sm text-gray-600">Vaqt</div>
              </div>
              <div className="bg-green-100 rounded-xl p-4">
                <Trophy className="mx-auto mb-2 text-green-600" size={32} />
                <div className="text-2xl font-bold text-green-600">{bestScore || moves}</div>
                <div className="text-sm text-gray-600">Eng yaxshi</div>
              </div>
            </div>

            <button
              onClick={initializeGame}
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold py-4 px-8 rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 mx-auto"
            >
              <RefreshCw size={24} />
              Yana o'ynash
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-4xl w-full">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Memory Game
          </h1>
          <button
            onClick={initializeGame}
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold py-3 px-6 rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg flex items-center gap-2"
          >
            <RefreshCw size={20} />
            Yangi o'yin
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-4 text-white shadow-lg">
            <div className="text-sm font-bold mb-1">Harakatlar</div>
            <div className="text-3xl font-black">{moves}</div>
          </div>
          <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl p-4 text-white shadow-lg">
            <div className="text-sm font-bold mb-1 flex items-center gap-1">
              <Clock size={16} />
              Vaqt
            </div>
            <div className="text-3xl font-black">{formatTime(timeElapsed)}</div>
          </div>
          <div className="bg-gradient-to-br from-pink-400 to-pink-600 rounded-2xl p-4 text-white shadow-lg">
            <div className="text-sm font-bold mb-1 flex items-center gap-1">
              <Trophy size={16} />
              Eng yaxshi
            </div>
            <div className="text-3xl font-black">{bestScore || '-'}</div>
          </div>
        </div>

        {/* Game Board */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader className="mx-auto mb-4 text-purple-600 animate-spin" size={60} />
              <p className="text-xl font-bold text-gray-600">Rasmlar yuklanmoqda...</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-3">
            {cards.map((card) => {
              const isFlipped = flipped.includes(card.id) || solved.includes(card.id);
              const isSolved = solved.includes(card.id);
              
              return (
                <button
                  key={card.id}
                  onClick={() => handleCardClick(card.id)}
                  disabled={isFlipped && !isSolved}
                  className={`
                    aspect-square rounded-2xl overflow-hidden
                    transition-all duration-500 shadow-lg
                    ${isFlipped 
                      ? isSolved 
                        ? 'scale-95 ring-4 ring-green-400' 
                        : 'scale-100'
                      : 'hover:scale-105'
                    }
                    ${!isFlipped ? 'cursor-pointer active:scale-95' : ''}
                    relative
                  `}
                  style={{
                    transform: isFlipped ? 'rotateY(0deg)' : 'rotateY(0deg)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {isFlipped ? (
                    <img
                      src={card.url}
                      alt="Memory card"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 flex items-center justify-center">
                      <span className="text-6xl">❓</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Instructions */}
        <div className="mt-8 text-center text-gray-600">
          <p className="text-sm">
            Bir xil rasmlarni toping! Eng kam harakatda o'yinni tugatishga harakat qiling.
          </p>
        </div>
      </div>
    </div>
  );
}