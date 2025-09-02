import React from 'react';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';

export interface OptionItem {
  key: string;
  text: string;
}

export interface QuestionProps {
  question: {
    id: string;
    question: string;
    options: string[];
    correct_answer: string;
    user_answer: string | null;
    is_correct: boolean;
    explanation?: string;
  };
  index: number;
}

export const Question: React.FC<QuestionProps> = ({ question, index }) => {
  const isAttempted = question.user_answer !== null && question.user_answer !== undefined && question.user_answer !== '';

  const optionItems: OptionItem[] = question.options.map((opt, i) => ({ key: String.fromCharCode(65 + i), text: opt }));

  return (
    <div className="p-4 border rounded-lg">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-muted-foreground">Question {index + 1}</div>
          <div className="mt-1 font-medium text-gray-800">{question.question}</div>
        </div>
        <div className="text-sm">
          {!isAttempted ? (
            <span className="px-2 py-1 text-xs rounded bg-yellow-100 text-yellow-800">Not Attempted</span>
          ) : question.is_correct ? (
            <span className="px-2 py-1 text-xs rounded bg-green-100 text-green-800">Right</span>
          ) : (
            <span className="px-2 py-1 text-xs rounded bg-red-100 text-red-800">Wrong</span>
          )}
        </div>
      </div>

      <div className="mt-3 space-y-2">
        {optionItems.map(opt => {
          const isCorrect = question.correct_answer && question.correct_answer.trim() === opt.text.trim();
          const isUserChoice = isAttempted && question.user_answer?.trim() === opt.text.trim();

          const base = 'p-3 border rounded flex items-center justify-between';
          const statusClass = isCorrect ? 'border-green-500 bg-green-50' : isUserChoice ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white';

          return (
            <div key={opt.key} className={`${base} ${statusClass}`}>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full border flex items-center justify-center font-medium">{opt.key}</div>
                <div className="text-sm">{opt.text}</div>
              </div>
              <div>
                {isCorrect ? (
                  <div className="flex items-center text-green-600 gap-1"><CheckCircle className="w-4 h-4" /> <span className="text-sm">Correct</span></div>
                ) : isUserChoice ? (
                  <div className="flex items-center text-blue-600 gap-1"><RotateCcw className="w-4 h-4" /> <span className="text-sm">Your choice</span></div>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      {question.explanation && (
        <div className="mt-3 text-sm bg-blue-50 border rounded p-3">
          <strong>Explanation:</strong>
          <div>{question.explanation}</div>
        </div>
      )}
    </div>
  );
};

export default Question;
