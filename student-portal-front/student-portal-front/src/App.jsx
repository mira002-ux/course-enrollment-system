import { useEffect, useState } from 'react'
import AuthPage from './pages/AuthPage.jsx'
import StudentDashboard from './pages/StudentDashboard.jsx'
import { getSavedStudent, logoutStudent } from './api/api.js'

export default function App() {
  const [student, setStudent] = useState(null)
  useEffect(() => setStudent(getSavedStudent()), [])
  function onLogout() { logoutStudent(); setStudent(null) }
  return student ? <StudentDashboard student={student} onLogout={onLogout} /> : <AuthPage onAuth={setStudent} />
}
