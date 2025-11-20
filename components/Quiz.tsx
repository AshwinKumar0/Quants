import React, { useState, useEffect, useCallback } from 'react';
import { FRACTION_DATA } from '../constants';
import { QuizQuestion } from '../types';

const Quiz: React.FC = () => {
  const [mode, setMode] = useState<'F_TO_P' | 'P_TO_F' | 'CALC'>('F_TO_P');
  const [currentQuestion, setCurrentQuestion] = useState<QuizQuestion | null>(null);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [feedback, setFeedback] = useState<'CORRECT' | 'WRONG' | null>(null);
  const [animating, setAnimating] = useState(false);

  const generateQuestion = useCallback(() => {
    const item = FRACTION_DATA[Math.floor(Math.random() * FRACTION_DATA.length)];
    let q: QuizQuestion;

    if (mode === 'F_TO_P') {
      // Fraction to Percentage
      const options = new Set<string>();
      options.add(item.percentage);
      while (options.size < 4) {
        options.add(FRACTION_DATA[Math.floor(Math.random() * FRACTION_DATA.length)].percentage);
      }
      q = {
        question: `What is the percentage value of ${item.fraction}?`,
        correctAnswer: item.percentage,
        options: Array.from(options).sort(() => Math.random() - 0.5),
        explanation: `${item.fraction} is part of the ${item.family || 'standard'} series.`,
        type: 'DIRECT'
      };
    } else if (mode === 'P_TO_F') {
      // Percentage to Fraction
      const options = new Set<string>();
      options.add(item.fraction);
      while (options.size < 4) {
        options.add(FRACTION_DATA[Math.floor(Math.random() * FRACTION_DATA.length)].fraction);
      }
      q = {
        question: `Which fraction corresponds to ${item.percentage}?`,
        correctAnswer: item.fraction,
        options: Array.from(options).sort(() => Math.random() - 0.5),
        explanation: `${item.percentage} corresponds to ${item.fraction}.`,
        type: 'DIRECT'
      };
    } else {
      // Calculation Mode: e.g., 37.5% of 640
      // Find a base number that is divisible by the denominator
      const [num, den] = item.fraction.split('/').map(Number);
      const multiplier = Math.floor(Math.random() * 50) + 1; // 1 to 50
      const baseValue = den * multiplier * 10; // e.g. if 3/8, base could be 8 * 5 * 10 = 400
      const correctAnswerVal = (num / den) * baseValue;
      
      // Generate wrong options close to the answer
      const options = new Set<string>();
      options.add(correctAnswerVal.toString());
      while (options.size < 4) {
        const offset = Math.floor(Math.random() * 20) - 10; // -10 to +10 offset
        if (offset !== 0) {
             options.add((correctAnswerVal + (offset * 5)).toString());
        }
      }

      q = {
        question: `Calculate ${item.percentage} of ${baseValue}`,
        correctAnswer: correctAnswerVal.toString(),
        options: Array.from(options).sort((a, b) => Number(a) - Number(b)).map(String),
        explanation: `Step 1: Convert ${item.percentage} to ${item.fraction}.\nStep 2: ${item.fraction} × ${baseValue} = ${correctAnswerVal}.`,
        type: 'CALCULATION'
      };
    }

    setCurrentQuestion(q);
    setFeedback(null);
    setAnimating(false);
  }, [mode]);

  useEffect(() => {
    generateQuestion();
  }, [generateQuestion]);

  const handleAnswer = (answer: string) => {
    if (feedback) return; // Prevent double clicks

    setTotal(t => t + 1);
    if (answer === currentQuestion?.correctAnswer) {
      setScore(s => s + 1);
      setFeedback('CORRECT');
    } else {
      setFeedback('WRONG');
    }

    setAnimating(true);
    setTimeout(() => {
      generateQuestion();
    }, 2000);
  };

  if (!currentQuestion) return <div>Loading...</div>;

  return (
    <div className="flex flex-col items-center justify-center h-full p-4 w-full max-w-2xl mx-auto">
      <div className="w-full bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 px-6 py-4 flex justify-between items-center">
          <h3 className="text-white font-bold text-lg">Speed Drill</h3>
          <div className="flex items-center space-x-4 text-sm font-mono">
             <span className="text-green-400">Correct: {score}</span>
             <span className="text-slate-400">Total: {total}</span>
          </div>
        </div>

        {/* Mode Selection */}
        <div className="bg-slate-100 p-2 flex justify-center space-x-2 border-b border-slate-200">
          <button 
            onClick={() => setMode('F_TO_P')} 
            className={`px-3 py-1 rounded-full text-xs font-bold ${mode === 'F_TO_P' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border'}`}
          >
            Fraction → %
          </button>
          <button 
            onClick={() => setMode('P_TO_F')} 
            className={`px-3 py-1 rounded-full text-xs font-bold ${mode === 'P_TO_F' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border'}`}
          >
            % → Fraction
          </button>
          <button 
            onClick={() => setMode('CALC')} 
            className={`px-3 py-1 rounded-full text-xs font-bold ${mode === 'CALC' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border'}`}
          >
            Calculations
          </button>
        </div>

        {/* Question Area */}
        <div className="p-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8">{currentQuestion.question}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentQuestion.options.map((opt, idx) => {
              let btnClass = "p-4 text-xl font-semibold rounded-xl border-2 transition-all duration-200 ";
              if (feedback) {
                if (opt === currentQuestion.correctAnswer) {
                   btnClass += "bg-green-100 border-green-500 text-green-800";
                } else if (opt !== currentQuestion.correctAnswer && animating && feedback === 'WRONG') {
                   // Optionally highlight the wrong one if selected, but simplified logic here just shows correct answer
                   btnClass += "bg-slate-50 border-slate-200 text-slate-400 opacity-50";
                } else {
                   btnClass += "bg-slate-50 border-slate-200 text-slate-400 opacity-50";
                }
              } else {
                btnClass += "bg-white border-slate-200 hover:border-indigo-500 hover:bg-indigo-50 text-slate-700 shadow-sm hover:shadow-md";
              }

              return (
                <button 
                  key={idx}
                  onClick={() => handleAnswer(opt)}
                  className={btnClass}
                  disabled={!!feedback}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Feedback / Explanation */}
          <div className={`mt-6 p-4 rounded-lg bg-indigo-50 border border-indigo-100 transition-opacity duration-300 ${feedback ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
             <p className="font-bold text-indigo-900 mb-1">
               {feedback === 'CORRECT' ? 'Excellent!' : 'Keep practicing!'}
             </p>
             <p className="text-indigo-800 whitespace-pre-line">
               {currentQuestion.explanation}
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
