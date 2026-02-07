# University Admission System - Frontend

Modern React frontend for the University Admission System built with Vite, React, and Tailwind CSS.

## Features

- 🎨 Modern, responsive UI with Tailwind CSS
- 📱 Mobile-friendly design
- 🔄 Real-time data updates
- 🤖 AI Chat Assistant integration
- 📊 Dashboard with statistics
- 👥 Student & Teacher management
- 📚 Course & Lecture management
- 📝 Quiz generation and management
- 📄 Application processing
- 🎓 Program management

## Prerequisites

- Node.js 18+ and npm/yarn
- Backend server running on `http://localhost:8080`

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── components/      # Reusable components
│   │   └── Layout.jsx    # Main layout with sidebar
│   ├── pages/           # Page components
│   │   ├── Dashboard.jsx
│   │   ├── Students.jsx
│   │   ├── Teachers.jsx
│   │   ├── Courses.jsx
│   │   ├── Lectures.jsx
│   │   ├── Quizzes.jsx
│   │   ├── Applications.jsx
│   │   ├── Programs.jsx
│   │   └── AIChat.jsx
│   ├── services/        # API service layer
│   │   └── api.js       # API client functions
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## API Configuration

The frontend is configured to proxy API requests to `http://localhost:8080` (configured in `vite.config.js`).

If your backend runs on a different port, update the proxy configuration in `vite.config.js`:

```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:YOUR_PORT',
      changeOrigin: true,
    }
  }
}
```

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features by Page

### Dashboard
- Statistics overview
- Recent activities
- Quick actions

### Students
- View all students
- Add new students
- Search functionality
- Edit/Delete operations

### Teachers
- Manage faculty members
- CRUD operations

### Courses
- View course catalog
- Create new courses

### Lectures
- Upload lecture materials (Video, PDF, Documents)
- Filter by course
- Download lectures

### Quizzes
- View quizzes by course/lecture
- Generate AI-powered quizzes from lectures
- Quiz management

### Applications
- View admission applications
- Update application status
- Submit new applications

### Programs
- Manage academic programs
- Create new programs

### AI Chat
- Interactive AI assistant
- Ask questions
- Get explanations
- Generate quizzes

## Troubleshooting

### CORS Issues
If you encounter CORS errors, ensure the backend has `@CrossOrigin` annotations on controllers.

### API Connection Issues
- Verify backend is running on port 8080
- Check browser console for errors
- Verify API endpoints match backend routes

### Build Issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`

## Development Notes

- The app uses React Router for navigation
- All API calls are centralized in `src/services/api.js`
- Toast notifications are used for user feedback
- The layout includes a responsive sidebar navigation
