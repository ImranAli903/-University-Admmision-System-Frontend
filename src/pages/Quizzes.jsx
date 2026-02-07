import { useEffect, useState } from 'react';
import { Plus, FileQuestion, Sparkles } from 'lucide-react';
import { quizzesAPI, lecturesAPI, coursesAPI } from '../services/api';
import toast from 'react-hot-toast';

export default function Quizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const [lectures, setLectures] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedLecture, setSelectedLecture] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      loadQuizzesByCourse(selectedCourse);
    }
  }, [selectedCourse]);

  useEffect(() => {
    if (selectedLecture) {
      loadQuizzesByLecture(selectedLecture);
    }
  }, [selectedLecture]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [coursesRes, lecturesRes] = await Promise.all([
        coursesAPI.getAll(),
        lecturesAPI.getByCourse(selectedCourse || 1),
      ]);
      setCourses(coursesRes.data || []);
      setLectures(lecturesRes.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const loadQuizzesByCourse = async (courseId) => {
    try {
      const response = await quizzesAPI.getByCourse(courseId);
      setQuizzes(response.data || []);
    } catch (error) {
      toast.error('Failed to load quizzes');
    }
  };

  const loadQuizzesByLecture = async (lectureId) => {
    try {
      const response = await quizzesAPI.getByLecture(lectureId);
      setQuizzes(response.data || []);
    } catch (error) {
      toast.error('Failed to load quizzes');
    }
  };

  const handleGenerateQuiz = async (lectureId) => {
    try {
      const response = await quizzesAPI.generateFromLecture(lectureId);
      toast.success('Quiz generated successfully!');
      if (selectedLecture) {
        loadQuizzesByLecture(selectedLecture);
      }
    } catch (error) {
      toast.error('Failed to generate quiz');
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Quizzes</h1>
        <p className="mt-2 text-gray-600">Manage and generate quizzes</p>
      </div>

      {/* Filters */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Filter by Course</label>
          <select
            value={selectedCourse}
            onChange={(e) => {
              setSelectedCourse(e.target.value);
              setSelectedLecture('');
            }}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Courses</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Filter by Lecture</label>
          <select
            value={selectedLecture}
            onChange={(e) => setSelectedLecture(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Lectures</option>
            {lectures.map((lecture) => (
              <option key={lecture.id} value={lecture.id}>
                {lecture.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Generate Quiz Button */}
      {selectedLecture && (
        <div className="mb-6">
          <button
            onClick={() => handleGenerateQuiz(selectedLecture)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700"
          >
            <Sparkles className="h-5 w-5" />
            Generate AI Quiz from Lecture
          </button>
        </div>
      )}

      {/* Quizzes List */}
      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : quizzes.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No quizzes found. Select a course or lecture to view quizzes, or generate one from a lecture.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between mb-4">
                <FileQuestion className="h-8 w-8 text-primary-600" />
                <span className="px-2 py-1 text-xs bg-primary-100 text-primary-700 rounded">
                  {quiz.questions?.length || 0} Questions
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-2">{quiz.title || 'Untitled Quiz'}</h3>
              <p className="text-gray-600 text-sm mb-4">{quiz.description || 'No description'}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  {quiz.isActive ? 'Active' : 'Inactive'}
                </span>
                <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
