import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Students API
export const studentsAPI = {
  getAll: (page = 0, size = 10) => api.get(`/students?page=${page}&size=${size}`),
  getById: (id) => api.get(`/students/${id}`),
  create: (student, userId) => api.post(`/students?userId=${userId}`, student),
  update: (id, student) => api.put(`/students/${id}`, student),
  delete: (id) => api.delete(`/students/${id}`),
  search: (keyword, page = 0, size = 10) => api.get(`/students/search?keyword=${keyword}&page=${page}&size=${size}`),
  getByUserId: (userId) => api.get(`/students/by-user/${userId}`),
  getByCnic: (cnic) => api.get(`/students/by-cnic/${cnic}`),
  count: () => api.get('/students/count'),
};

// Teachers API
export const teachersAPI = {
  getAll: () => api.get('/teachers'),
  getById: (id) => api.get(`/teachers/${id}`),
  create: (teacher) => api.post('/teachers', teacher),
  update: (id, teacher) => api.put(`/teachers/${id}`, teacher),
  delete: (id) => api.delete(`/teachers/${id}`),
};

// Courses API
export const coursesAPI = {
  getAll: () => api.get('/course'),
  create: (course) => api.post('/course', course),
};

// Lectures API
export const lecturesAPI = {
  upload: (formData) => api.post('/lectures/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  getByCourse: (courseId) => api.get(`/lectures/course/${courseId}`),
  getByTeacher: (teacherId) => api.get(`/lectures/teacher/${teacherId}`),
  getById: (lectureId) => api.get(`/lectures/${lectureId}`),
};

// Quizzes API
export const quizzesAPI = {
  generateFromLecture: (lectureId) => api.post(`/quizzes/generate/lecture/${lectureId}`),
  create: (quiz) => api.post('/quizzes', quiz),
  getByLecture: (lectureId) => api.get(`/quizzes/lecture/${lectureId}`),
  getByCourse: (courseId) => api.get(`/quizzes/course/${courseId}`),
  getById: (quizId) => api.get(`/quizzes/${quizId}`),
};

// Quiz Attempts API
export const quizAttemptsAPI = {
  start: (quizId, studentId) => api.post('/quiz-attempts/start', null, {
    params: { quizId, studentId },
  }),
  submit: (attemptId, answers) => api.post(`/quiz-attempts/${attemptId}/submit`, answers),
  getById: (attemptId) => api.get(`/quiz-attempts/${attemptId}`),
  getByStudent: (studentId) => api.get(`/quiz-attempts/student/${studentId}`),
  getByQuiz: (quizId) => api.get(`/quiz-attempts/quiz/${quizId}`),
  delete: (attemptId) => api.delete(`/quiz-attempts/${attemptId}`),
};

// Applications API
export const applicationsAPI = {
  submit: (studentId, programId) => api.post('/applications', null, {
    params: { studentId, programId },
  }),
  getById: (id) => api.get(`/applications/${id}`),
  getByNumber: (number) => api.get(`/applications/by-number/${number}`),
  getByStudent: (studentId) => api.get(`/applications/by-student/${studentId}`),
  getByProgram: (programId) => api.get(`/applications/by-program/${programId}`),
  getByStatus: (status) => api.get(`/applications/by-status/${status}`),
  getAll: (page = 0, size = 10) => api.get(`/applications?page=${page}&size=${size}`),
  search: (keyword, page = 0, size = 10) => api.get(`/applications/search?keyword=${keyword}&page=${page}&size=${size}`),
  updateStatus: (id, status) => api.put(`/applications/${id}/status`, null, {
    params: { status },
  }),
  updatePayment: (id, paymentStatus) => api.put(`/applications/${id}/payment`, null, {
    params: { paymentStatus },
  }),
};

// Programs API
export const programsAPI = {
  getAll: () => api.get('/programs'),
  getAllPaginated: (page = 0, size = 10) => api.get(`/programs/all?page=${page}&size=${size}`),
  getById: (id) => api.get(`/programs/${id}`),
  create: (program) => api.post('/programs', program),
  update: (id, program) => api.put(`/programs/${id}`, program),
  delete: (id) => api.delete(`/programs/${id}`),
  search: (keyword, page = 0, size = 10) => api.get(`/programs/search?keyword=${keyword}&page=${page}&size=${size}`),
};

// Faculties API
export const facultiesAPI = {
  getAll: () => api.get('/faculties'),
  getById: (id) => api.get(`/faculties/${id}`),
  create: (faculty) => api.post('/faculties', faculty),
  update: (id, faculty) => api.put(`/faculties/${id}`, faculty),
  delete: (id) => api.delete(`/faculties/${id}`),
};

// Departments API
export const departmentsAPI = {
  getAll: () => api.get('/departments'),
  getById: (id) => api.get(`/departments/${id}`),
  create: (department) => api.post('/departments', department),
  update: (id, department) => api.put(`/departments/${id}`, department),
  delete: (id) => api.delete(`/departments/${id}`),
};

// AI API
export const aiAPI = {
  chat: (prompt) => api.get('/ai/chat', { params: { prompt } }),
  streamChat: (message) => api.post('/ai/chat/stream', { message }),
  chatWithHistory: (userMessage, history) => api.post('/ai/chat/history', {
    userMessage,
    conversationHistory: history,
  }),
  askAboutLecture: (lectureId, question) => api.post(`/ai/lectures/${lectureId}/ask`, { question }),
  getStudyRecommendations: (lectureId) => api.get(`/ai/lectures/${lectureId}/study-recommendations`),
  generateQuiz: (lectureId) => api.post(`/ai/lectures/${lectureId}/generate-quiz`),
  explainConcept: (concept, context) => api.post('/ai/explain', { concept, context }),
  health: () => api.get('/ai/health'),
};

// Users API
export const usersAPI = {
  getAll: (page = 0, size = 10) => api.get(`/users?page=${page}&size=${size}`),
  getById: (id) => api.get(`/users/${id}`),
  create: (user) => api.post('/users', user),
  update: (id, user) => api.put(`/users/${id}`, user),
  delete: (id) => api.delete(`/users/${id}`),
  getByUsername: (username) => api.get(`/users/by-username/${username}`),
  getByEmail: (email) => api.get(`/users/by-email/${email}`),
  getByRole: (role) => api.get(`/users/by-role/${role}`),
  getActive: () => api.get('/users/active'),
};

export default api;
