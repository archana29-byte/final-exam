import React from 'react';
import { Question, StudentAnswer } from '@types/index';
import { Badge } from '@components/ui/Badge';
import clsx from 'clsx';
import { Eye, AlertCircle, CheckCircle, Clock } from 'lucide-react';

interface ExamSidebarProps {
  questions: Question[];
  currentQuestionIndex: number;
  answers: Map<string, StudentAnswer>;
  onNavigate: (index: number) => void;
}

export default function ExamSidebar({
  questions,
  currentQuestionIndex,
  answers,
  onNavigate,
}: ExamSidebarProps) {
  const getQuestionStatus = (index: number) => {
    const answer = answers.get(questions[index].id);
    if (!answer) return 'unanswered';
    if (answer.flaggedForReview) return 'flagged';
    return 'answered';
  };

  return (
    <div className="w-64 bg-white border-r p-4 overflow-y-auto">
      <h3 className="font-semibold text-gray-900 mb-4">Questions</h3>

      <div className="space-y-2 mb-6">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span>Answered</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-3 h-3 bg-yellow-500 rounded"></div>
          <span>Flagged</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <div className="w-3 h-3 bg-gray-300 rounded"></div>
          <span>Unanswered</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {questions.map((question, index) => {
          const status = getQuestionStatus(index);
          const isCurrentQuestion = currentQuestionIndex === index;

          let bgClass = 'bg-gray-200 hover:bg-gray-300';
          if (status === 'answered') bgClass = 'bg-green-200 hover:bg-green-300';
          if (status === 'flagged') bgClass = 'bg-yellow-200 hover:bg-yellow-300';
          if (isCurrentQuestion) bgClass = 'ring-2 ring-blue-500 ring-offset-2';

          return (
            <button
              key={index}
              onClick={() => onNavigate(index)}
              className={clsx(
                'aspect-square rounded-lg font-medium transition-colors flex items-center justify-center',
                bgClass
              )}
            >
              {index + 1}
            </button>
          );
        })}
      </div>

      {/* Statistics */}
      <div className="mt-8 pt-6 border-t">
        <h4 className="font-semibold text-gray-900 mb-3 text-sm">Statistics</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Answered:</span>
            <Badge variant="success" size="sm">
              {Array.from(answers.values()).filter((a) => !a.flaggedForReview).length}
            </Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Flagged:</span>
            <Badge variant="warning" size="sm">
              {Array.from(answers.values()).filter((a) => a.flaggedForReview).length}
            </Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Unanswered:</span>
            <Badge variant="default" size="sm">
              {questions.length - answers.size}
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
