import { useEffect, useState } from 'react';
import { Upload, Video, FileText, Download } from 'lucide-react';
import { lecturesAPI, coursesAPI, teachersAPI } from '../services/api';
import toast from 'react-hot-toast';

export default function Lectures() {
  const [lectures, setLectures] = useState([]);
  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'VIDEO',
    file: null,
    courseId: '',
    teacherId: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      loadLectures(selectedCourse);
    }
  }, [selectedCourse]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [coursesRes, teachersRes] = await Promise.all([
        coursesAPI.getAll(),
        teachersAPI.getAll(),
      ]);
      setCourses(coursesRes.data || []);
      setTeachers(teachersRes.data || []);
      if (coursesRes.data?.length > 0) {
        setSelectedCourse(coursesRes.data[0].id);
      }
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const loadLectures = async (courseId) => {
    try {
      const response = await lecturesAPI.getByCourse(courseId);
      setLectures(response.data || []);
    } catch (error) {
      toast.error('Failed to load lectures');
    }
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, file: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.file) {
      toast.error('Please select a file');
      return;
    }
    try {
      const uploadData = new FormData();
      uploadData.append('file', formData.file);
      uploadData.append('title', formData.title);
      uploadData.append('description', formData.description);
      uploadData.append('type', formData.type);
      uploadData.append('courseId', formData.courseId);
      uploadData.append('teacherId', formData.teacherId);

      await lecturesAPI.upload(uploadData);
      toast.success('Lecture uploaded successfully');
      setShowModal(false);
      setFormData({
        title: '',
        description: '',
        type: 'VIDEO',
        file: null,
        courseId: '',
        teacherId: '',
      });
      if (formData.courseId) {
        loadLectures(formData.courseId);
      }
    } catch (error) {
      toast.error('Failed to upload lecture');
    }
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Lectures</h1>
          <p className="mt-2 text-gray-600">Manage course lectures and materials</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          <Upload className="h-5 w-5" />
          Upload Lecture
        </button>
      </div>

      {/* Course Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Select Course</label>
        <select
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
        >
          <option value="">All Courses</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>
      </div>

      {/* Lectures Grid */}
      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : lectures.length === 0 ? (
        <div className="text-center py-8 text-gray-500">No lectures found for this course</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lectures.map((lecture) => (
            <div key={lecture.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between mb-4">
                {lecture.type === 'VIDEO' ? (
                  <Video className="h-8 w-8 text-red-600" />
                ) : (
                  <FileText className="h-8 w-8 text-blue-600" />
                )}
                <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                  {lecture.type}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-2">{lecture.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{lecture.description}</p>
              {lecture.filePath && (
                <a
                  href={`http://localhost:8080${lecture.filePath}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
                >
                  <Download className="h-4 w-4" />
                  Download
                </a>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">Upload Lecture</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                  rows="3"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="VIDEO">Video</option>
                  <option value="PDF">PDF</option>
                  <option value="DOCUMENT">Document</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Course</label>
                <select
                  required
                  value={formData.courseId}
                  onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">Select Course</option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Teacher</label>
                <select
                  required
                  value={formData.teacherId}
                  onChange={(e) => setFormData({ ...formData, teacherId: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">Select Teacher</option>
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.id}>
                      {teacher.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">File</label>
                <input
                  type="file"
                  required
                  onChange={handleFileChange}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button type="submit" className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                  Upload
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
