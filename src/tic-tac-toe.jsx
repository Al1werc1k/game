import React, { useState, useEffect } from 'react';
import { RefreshCw, User, Cpu } from 'lucide-react';

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState(null);
  const [playerScore, setPlayerScore] = useState(0);
  const [botScore, setBotScore] = useState(0);

  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Qatorlar
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Ustunlar
    [0, 4, 8], [2, 4, 6] // Diagonallar
  ];

  const checkWinner = (squares) => {
    for (let pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    if (squares.every(cell => cell !== null)) {
      return 'draw';
    }
    return null;
  };

  const getBestMove = (squares) => {
    // Bot uchun eng yaxshi yurishni topish
    const emptyCells = squares.map((val, idx) => val === null ? idx : null).filter(val => val !== null);
    
    // 1. Yutish imkoniyati bormi?
    for (let cell of emptyCells) {
      const testBoard = [...squares];
      testBoard[cell] = 'O';
      if (checkWinner(testBoard) === 'O') return cell;
    }
    
    // 2. O'yinchini to'sish kerakmi?
    for (let cell of emptyCells) {
      const testBoard = [...squares];
      testBoard[cell] = 'X';
      if (checkWinner(testBoard) === 'X') return cell;
    }
    
    // 3. Markaz bo'shmi?
    if (squares[4] === null) return 4;
    
    // 4. Burchaklardan birini olish
    const corners = [0, 2, 6, 8];
    const availableCorners = corners.filter(i => squares[i] === null);
    if (availableCorners.length > 0) {
      return availableCorners[Math.floor(Math.random() * availableCorners.length)];
    }
    
    // 5. Qolgan biror joy
    return emptyCells[Math.floor(Math.random() * emptyCells.length)];
  };

  const handleCellClick = (index) => {
    if (!isPlayerTurn || board[index] || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);

    const result = checkWinner(newBoard);
    if (result) {
      handleGameEnd(result);
      return;
    }

    setIsPlayerTurn(false);
  };

  useEffect(() => {
    if (!isPlayerTurn && !gameOver) {
      setTimeout(() => {
        const botMove = getBestMove(board);
        const newBoard = [...board];
        newBoard[botMove] = 'O';
        setBoard(newBoard);

        const result = checkWinner(newBoard);
        if (result) {
          handleGameEnd(result);
        } else {
          setIsPlayerTurn(true);
        }
      }, 600);
    }
  }, [isPlayerTurn, gameOver]);

  const handleGameEnd = (result) => {
    setGameOver(true);
    setWinner(result);
    if (result === 'X') {
      setPlayerScore(prev => prev + 1);
    } else if (result === 'O') {
      setBotScore(prev => prev + 1);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsPlayerTurn(true);
    setGameOver(false);
    setWinner(null);
  };

  const resetAll = () => {
    resetGame();
    setPlayerScore(0);
    setBotScore(0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur rounded-3xl shadow-2xl p-8 max-w-2xl w-full">
        
        {/* Sarlavha */}
        <h1 className="text-5xl font-black text-center mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          XO O'yini
        </h1>

        {/* Hisob */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-4 text-white shadow-lg">
            <div className="flex items-center justify-center gap-2 mb-2">
              <User size={24} />
              <span className="font-bold">Siz</span>
            </div>
            <div className="text-4xl font-black text-center">{playerScore}</div>
          </div>
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-4 text-white shadow-lg">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Cpu size={24} />
              <span className="font-bold">Bot</span>
            </div>
            <div className="text-4xl font-black text-center">{botScore}</div>
          </div>
        </div>

        {/* Holat */}
        <div className="text-center mb-6 h-8">
          {gameOver ? (
            <div className="text-2xl font-bold">
              {winner === 'X' && <span className="text-blue-600">🎉 Siz yutdingiz!</span>}
              {winner === 'O' && <span className="text-red-600">🤖 Bot yutdi!</span>}
              {winner === 'draw' && <span className="text-gray-600">🤝 Durrang!</span>}
            </div>
          ) : (
            <div className="text-xl text-gray-600">
              {isPlayerTurn ? '🎯 Sizning navbatingiz' : '⏳ Bot o\'ylayapti...'}
            </div>
          )}
        </div>

        {/* O'yin taxtasi */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleCellClick(index)}
              disabled={!isPlayerTurn || cell !== null || gameOver}
              className={`
                h-32 w-32 rounded-2xl text-7xl font-black
                transition-all duration-200 shadow-lg
                ${cell === 'X' ? 'bg-gradient-to-br from-blue-400 to-blue-600 text-white scale-100' : ''}
                ${cell === 'O' ? 'bg-gradient-to-br from-red-400 to-red-600 text-white scale-100' : ''}
                ${!cell ? 'bg-gray-100 hover:bg-gray-200 hover:scale-105' : ''}
                ${!cell && isPlayerTurn && !gameOver ? 'cursor-pointer active:scale-95' : 'cursor-not-allowed'}
              `}
            >
              {cell}
            </button>
          ))}
        </div>

        {/* Tugmalar */}
        <div className="flex gap-3">
          <button
            onClick={resetGame}
            className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold py-4 px-6 rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2"
          >
            <RefreshCw size={20} />
            Yana o'ynash
          </button>
          <button
            onClick={resetAll}
            className="bg-gray-500 text-white font-bold py-4 px-6 rounded-xl hover:bg-gray-600 transition-all shadow-lg hover:shadow-xl active:scale-95"
          >
            Toza
          </button>
        </div>

        {/* Ma'lumot */}
        <div className="mt-6 text-center text-sm text-gray-500">
          Siz: <span className="font-bold text-blue-600">X</span> | Bot: <span className="font-bold text-red-600">O</span>
        </div>
      </div>
    </div>
  );
}