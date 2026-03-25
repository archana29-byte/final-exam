import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useExamStore } from '@stores/examStore';
import { useProctoringStore } from '@stores/proctoringStore';
import { useTabSwitchDetection } from '@hooks/useTabSwitchDetection';
import { useSecurity } from '@hooks/useSecurity';
import { useAuthStore } from '@stores/authStore';
import ExamQuestion from '@components/exam/ExamQuestion';
import ExamTimer from '@components/exam/ExamTimer';
import ExamSidebar from '@components/exam/ExamSidebar';
import ProctoringWebcamView from '@components/proctoring/ProctoringWebcamView';
import ActivityMonitor from '@components/proctoring/ActivityMonitor';
import { Button } from '@components/ui/Button';
import { Alert } from '@components/ui/Alert';
import { Card } from '@components/ui/Card';
import { ChevronLeft, ChevronRight, Send } from 'lucide-react';

export default function ExamPage() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const {
    currentExam,
    currentAttempt,
    questions,
    currentQuestionIndex,
    answers,
    loadExam,
    startExam,
    saveAnswer,
    flagQuestion,
    nextQuestion,
    previousQuestion,
    goToQuestion,
    submitExam,
    isSubmitting,
  } = useExamStore();

  const {
    session,
    suspiciousActivities,
    startProctoringSession,
    endProctoringSession,
  } = useProctoringStore();

  // Activate security monitoring
  useTabSwitchDetection();
  useSecurity();

  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [isSubmittingModal, setIsSubmittingModal] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  useEffect(() => {
    if (attemptId && !currentAttempt) {
      startExam(attemptId);
      startProctoringSession(attemptId);
    }
  }, [attemptId, currentAttempt, startExam, startProctoringSession]);

  const handleSubmitExam = async () => {
    setIsSubmittingModal(true);
    try {
      await submitExam();
      endProctoringSession();
      navigate(`/results/${currentAttempt?.id}`);
    } catch (error) {
      console.error('Error submitting exam:', error);
      setIsSubmittingModal(false);
    }
  };

  const handleTimeUp = async () => {
    Alert.alert('Time is up!', 'Your exam has been automatically submitted.');
    await handleSubmitExam();
  };

  if (!currentExam || !currentAttempt || questions.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <Card className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Loading exam...</p>
        </Card>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers.get(currentQuestion.id);
  const isFlagged = currentAnswer?.flaggedForReview || false;

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Main Exam Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white shadow-sm border-b p-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{currentExam.title}</h1>
            <p className="text-gray-600 text-sm">{currentExam.description}</p>
          </div>
          <div className="flex items-center gap-4">
            <ExamTimer
              duration={currentExam.duration}
              onTimeUp={handleTimeUp}
              warningTime={300}
            />
            <Button
              variant="danger"
              size="sm"
              onClick={() => setConfirmSubmit(true)}
              disabled={isSubmitting}
            >
              Submit Exam
            </Button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar */}
          <ExamSidebar
            questions={questions}
            currentQuestionIndex={currentQuestionIndex}
            answers={answers}
            onNavigate={goToQuestion}
          />

          {/* Main Question Area */}
          <div className="flex-1 overflow-auto p-6">
            <ExamQuestion
              question={currentQuestion}
              answer={currentAnswer}
              onAnswerChange={(answer) => saveAnswer(currentQuestion.id, answer)}
              onFlag={() => flagQuestion(currentQuestion.id)}
              isFlagged={isFlagged}
            />

            {/* Navigation */}
            <div className="flex justify-between gap-4 mt-8">
              <Button
                variant="secondary"
                onClick={previousQuestion}
                disabled={currentQuestionIndex === 0}
              >
                <ChevronLeft size={16} className="mr-2" />
                Previous
              </Button>

              <div className="space-x-2">
                <span className="text-gray-600">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </span>
              </div>

              <Button
                variant="secondary"
                onClick={nextQuestion}
                disabled={currentQuestionIndex === questions.length - 1}
              >
                Next
                <ChevronRight size={16} className="ml-2" />
              </Button>
            </div>
          </div>

          {/* Right Sidebar - Proctoring and Chat */}
          <div className="w-80 bg-white border-l flex flex-col overflow-hidden">
            {/* Proctoring Section */}
            <div className="flex-1 overflow-auto p-4 border-b space-y-4">
              <ProctoringWebcamView />
              <ActivityMonitor activities={suspiciousActivities} />
            </div>

            {/* Chat Section */}
            <div className="flex-1 overflow-auto p-4 border-t flex flex-col">
              <h3 className="font-semibold mb-4">AI Assistant Chat</h3>
              <div className="flex-1 bg-gray-50 rounded-lg p-3 mb-3 overflow-auto">
                <p className="text-sm text-gray-600 text-center">Chat feature coming soon...</p>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 px-3 py-2 border rounded-lg text-sm"
                  disabled
                />
                <Button variant="primary" size="sm" disabled>
                  <Send size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      {confirmSubmit && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="max-w-md">
            <h2 className="text-xl font-bold mb-4">Submit Exam?</h2>
            <div className="space-y-2 mb-6 bg-gray-50 p-3 rounded">
              <p className="text-sm">
                <strong>Unanswered:</strong> {questions.length - answers.size}
              </p>
              <p className="text-sm">
                <strong>Flagged for Review:</strong>{' '}
                {Array.from(answers.values()).filter((a) => a.flaggedForReview).length}
              </p>
            </div>
            <p className="text-gray-600 mb-6">
              Are you sure you want to submit? You won't be able to change your answers after submission.
            </p>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                onClick={() => setConfirmSubmit(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={handleSubmitExam}
                isLoading={isSubmittingModal}
                className="flex-1"
              >
                Submit
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
