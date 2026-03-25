import React from 'react';
import { Question, StudentAnswer } from '@types/index';
import { Button } from '@components/ui/Button';
import { Card } from '@components/ui/Card';
import { Badge } from '@components/ui/Badge';
import { Flag, Edit2 } from 'lucide-react';

interface ExamQuestionProps {
  question: Question;
  answer?: StudentAnswer;
  onAnswerChange: (answer: StudentAnswer) => void;
  onFlag: () => void;
  isFlagged: boolean;
}

export default function ExamQuestion({
  question,
  answer,
  onAnswerChange,
  onFlag,
  isFlagged,
}: ExamQuestionProps) {
  const [selectedOption, setSelectedOption] = React.useState<string | undefined>(
    answer?.answer
  );

  const handleOptionChange = (option: string) => {
    setSelectedOption(option);
    onAnswerChange({
      questionId: question.id,
      answer: option,
      flaggedForReview: isFlagged,
      timeSpent: 0,
    });
  };

  const handleTextChange = (text: string) => {
    onAnswerChange({
      questionId: question.id,
      answer: text,
      flaggedForReview: isFlagged,
      timeSpent: 0,
    });
  };

  return (
    <Card className="mb-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-gray-600">Question Type: {question.type}</span>
            <Badge variant="primary" size="sm">
              {question.points} points
            </Badge>
            <Badge
              variant={question.difficulty === 'easy' ? 'success' : question.difficulty === 'medium' ? 'warning' : 'danger'}
              size="sm"
            >
              {question.difficulty}
            </Badge>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{question.question}</h3>
        </div>
        <button
          onClick={onFlag}
          className={`p-2 rounded-lg transition-colors ${
            isFlagged
              ? 'bg-yellow-100 text-yellow-600'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <Flag size={20} />
        </button>
      </div>

      {/* Multiple Choice */}
      {question.type === 'multiple-choice' && question.options && (
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <label key={index} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name={`question-${question.id}`}
                checked={selectedOption === option}
                onChange={() => handleOptionChange(option)}
                className="w-4 h-4"
              />
              <span className="ml-3 text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      )}

      {/* Short Answer */}
      {question.type === 'short-answer' && (
        <textarea
          value={answer?.answer || ''}
          onChange={(e) => handleTextChange(e.target.value)}
          placeholder="Enter your answer here..."
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={4}
        />
      )}

      {/* Essay */}
      {question.type === 'essay' && (
        <textarea
          value={answer?.answer || ''}
          onChange={(e) => handleTextChange(e.target.value)}
          placeholder="Write your essay here..."
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={8}
        />
      )}

      {/* Code */}
      {question.type === 'code' && (
        <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono">
          <textarea
            value={answer?.answer || ''}
            onChange={(e) => handleTextChange(e.target.value)}
            placeholder="Write your code here..."
            className="w-full bg-transparent text-gray-100 focus:outline-none font-mono text-sm resize-none"
            rows={10}
            spellCheck="false"
          />
        </div>
      )}

      {/* Attachments */}
      {question.attachments && question.attachments.length > 0 && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm font-medium text-blue-900 mb-2">Attachments:</p>
          <ul className="space-y-1">
            {question.attachments.map((attachment, index) => (
              <li key={index}>
                <a
                  href={attachment}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline text-sm"
                >
                  📎 Attachment {index + 1}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
