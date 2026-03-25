import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useExamStore } from '@stores/examStore';
import { useAuthStore } from '@stores/authStore';
import { Card } from '@components/ui/Card';
import { Button } from '@components/ui/Button';
import { Badge } from '@components/ui/Badge';
import { Alert } from '@components/ui/Alert';
import { BookOpen, Clock, Users, TrendingUp } from 'lucide-react';
import { formatDate, formatDateShort } from '@utils/helpers';
import Layout from '@components/layout/Layout';

export default function StudentDashboard() {
  const { exams, loadExams } = useExamStore();
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      await loadExams();
      setLoading(false);
    };
    fetchData();
  }, [loadExams]);

  const upcomingExams = exams.filter((e) => new Date(e.startDate) > new Date());
  const activeExams = exams.filter((e) => new Date(e.startDate) <= new Date() && new Date(e.endDate) >= new Date());
  const pastExams = exams.filter((e) => new Date(e.endDate) < new Date());

  if (loading) {
    return (
      <Layout>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.name}!</h1>
        <p className="text-gray-600 mt-2">Here's an overview of your exams and performance</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <BookOpen size={24} className="text-blue-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Total Exams</p>
              <p className="text-2xl font-bold text-gray-900">{exams.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <Users size={24} className="text-green-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Active Now</p>
              <p className="text-2xl font-bold text-gray-900">{activeExams.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock size={24} className="text-yellow-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Upcoming</p>
              <p className="text-2xl font-bold text-gray-900">{upcomingExams.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <TrendingUp size={24} className="text-purple-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Completed</p>
              <p className="text-2xl font-bold text-gray-900">{pastExams.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Active Exams */}
      {activeExams.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Active Exams</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeExams.map((exam) => (
              <Card key={exam.id} shadow="md">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{exam.title}</h3>
                  <Badge variant="success" size="sm">
                    Active
                  </Badge>
                </div>
                <p className="text-gray-600 text-sm mb-3">{exam.description}</p>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <p>
                    <strong>Duration:</strong> {exam.duration} minutes
                  </p>
                  <p>
                    <strong>Total Points:</strong> {exam.totalPoints}
                  </p>
                  <p>
                    <strong>Ends:</strong> {formatDate(exam.endDate)}
                  </p>
                </div>
                <Link to={`/exam/${exam.id}`}>
                  <Button variant="primary" className="w-full">
                    Start Exam
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Exams */}
      {upcomingExams.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Upcoming Exams</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingExams.map((exam) => (
              <Card key={exam.id} shadow="md">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{exam.title}</h3>
                  <Badge variant="warning" size="sm">
                    Upcoming
                  </Badge>
                </div>
                <p className="text-gray-600 text-sm mb-3">{exam.description}</p>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <p>
                    <strong>Subject:</strong> {exam.subject}
                  </p>
                  <p>
                    <strong>Duration:</strong> {exam.duration} minutes
                  </p>
                  <p>
                    <strong>Starts:</strong> {formatDate(exam.startDate)}
                  </p>
                </div>
                <Button variant="secondary" className="w-full" disabled>
                  Exam Not Started
                </Button>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Past Exams */}
      {pastExams.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Past Exams</h2>
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Exam Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Subject</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Completed</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {pastExams.map((exam) => (
                  <tr key={exam.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{exam.title}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{exam.subject}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{formatDateShort(exam.endDate)}</td>
                    <td className="px-6 py-4 text-sm">
                      <Link to={`/results/${exam.id}`}>
                        <Button variant="secondary" size="sm">
                          View Results
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {exams.length === 0 && (
        <Alert type="info" title="No Exams">
          No exams available at the moment. Check back later!
        </Alert>
      )}
    </Layout>
  );
}
