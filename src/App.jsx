import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import Courses from './pages/Courses';
import Lectures from './pages/Lectures';
import Quizzes from './pages/Quizzes';
import Applications from './pages/Applications';
import Programs from './pages/Programs';
import AIChat from './pages/AIChat';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/lectures" element={<Lectures />} />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/ai-chat" element={<AIChat />} />
        </Routes>
      </Layout>
      <Toaster position="top-right" />
    </Router>
  );
}

export default App;
