import { useEffect, useMemo, useState } from 'react'
import { api } from '../api/api.js'
import {
  BookOpen,
  GraduationCap,
  LogOut,
  ShieldCheck,
  User,
  PlusCircle,
  Trash2,
  RefreshCw
} from 'lucide-react'

export default function StudentDashboard({ student, onLogout }) {
  const [courses, setCourses] = useState([])
  const [enrollments, setEnrollments] = useState([])
  const [courseCounts, setCourseCounts] = useState({})
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  async function load() {
    setLoading(true)
    setMessage('')

    try {
      const [courseRes, enrollmentRes] = await Promise.all([
        api.get('/courses'),
        api.get(`/enrollments/student/${student.id}`)
      ])

      const coursesData = courseRes.data || []
      const enrollmentsData = enrollmentRes.data || []
      const counts = {}

      for (const course of coursesData) {
        try {
          const countRes = await api.get(`/enrollments/course/${course.id}/count`)
          counts[course.id] = countRes.data
        } catch {
          counts[course.id] = 0
        }
      }

      setCourses(coursesData)
      setEnrollments(enrollmentsData)
      setCourseCounts(counts)
    } catch (e) {
      setMessage('Impossible de charger les données. Vérifie que le backend est lancé.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const enrolledCourseNames = useMemo(
    () => new Set(enrollments.map(e => e.courseName)),
    [enrollments]
  )

  const availableCount = courses.filter(c => {
    const already = enrolledCourseNames.has(c.title)
    const count = courseCounts[c.id] || 0
    const isFull = count >= 3
    return !already && !isFull
  }).length

  async function enroll(courseId) {
    setMessage('')

    try {
      await api.post('/enrollments', {
        studentId: student.id,
        courseId
      })

      setMessage('Inscription créée avec succès.')
      load()
    } catch (e) {
      setMessage(e?.response?.data?.message || 'Inscription refusée. Le cours est peut-être complet.')
      load()
    }
  }

  async function remove(id) {
    setMessage('')

    try {
      await api.delete(`/enrollments/${id}`)
      setMessage('Inscription supprimée.')
      load()
    } catch (e) {
      setMessage('Suppression refusée : délai de 24h dépassé ou erreur backend.')
    }
  }

  return (
    <div className="portal">
      <aside className="side">
        <div className="brand">
          <BookOpen />
          <div>
            <strong>Course Portal</strong>
            <small>Student Space</small>
          </div>
        </div>

        <div className="nav active">
          <GraduationCap size={18} />
          Dashboard
        </div>

        <div className="student-box">
          <User />
          <strong>{student.firstName} {student.lastName}</strong>
          <span>{student.email}</span>
          <small>CNIE: {student.cnie}</small>
        </div>

        <button className="logout" onClick={onLogout}>
          <LogOut size={17} />
          Logout
        </button>
      </aside>

      <main className="main">
        <header className="top">
          <div>
            <h1>Welcome back, {student.firstName} 👋</h1>
            <p>Gère tes inscriptions aux cours depuis ton espace étudiant.</p>
          </div>

          <button className="ghost" onClick={load}>
            <RefreshCw size={16} /> Refresh
          </button>
        </header>

        {message && <div className="alert">{message}</div>}

        <section className="stats">
          <div className="stat">
            <GraduationCap />
            <div>
              <b>{enrollments.length}</b>
              <span>Mes inscriptions</span>
            </div>
          </div>

          <div className="stat">
            <BookOpen />
            <div>
              <b>{courses.length}</b>
              <span>Cours disponibles</span>
            </div>
          </div>

          <div className="stat">
            <PlusCircle />
            <div>
              <b>{availableCount}</b>
              <span>Encore accessibles</span>
            </div>
          </div>

          <div className="stat">
            <ShieldCheck />
            <div>
              <b>24h</b>
              <span>Délai d'annulation</span>
            </div>
          </div>
        </section>

        {loading ? (
          <div className="card">Chargement...</div>
        ) : (
          <section className="content-grid">
            <div className="card">
              <div className="card-head">
                <h2>Cours disponibles</h2>
                <span>{courses.length} cours</span>
              </div>

              <div className="list">
                {courses.map(c => {
                  const already = enrolledCourseNames.has(c.title)
                  const count = courseCounts[c.id] || 0
                  const isFull = count >= 3

                  return (
                    <div className="course" key={c.id}>
                      <div className="icon">
                        <BookOpen size={20} />
                      </div>

                      <div className="grow">
                        <h3>{c.title}</h3>
                        <p>{c.description}</p>
                        <small>{c.credits} crédits</small>
                        <small className={isFull ? 'full-count' : 'available-count'}>
                          {count}/3 étudiants inscrits
                        </small>
                      </div>

                      <button
                        disabled={already || isFull}
                        onClick={() => enroll(c.id)}
                        className={already || isFull ? 'disabled' : 'primary small'}
                      >
                        {already ? 'Enrolled' : isFull ? 'Full' : 'Enroll'}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="card">
              <div className="card-head">
                <h2>Mes inscriptions</h2>
                <span>{enrollments.length}</span>
              </div>

              <div className="list">
                {enrollments.length === 0 && (
                  <p className="muted">Tu n'es inscrit à aucun cours.</p>
                )}

                {enrollments.map(e => (
                  <div className="enrollment" key={e.enrollmentId}>
                    <div>
                      <h3>{e.courseName}</h3>
                      <p>Inscrit le {String(e.date).replace('T', ' ').slice(0, 16)}</p>
                      <small>
                        {e.deletable
                          ? 'Annulation possible avant 24h'
                          : 'Délai d’annulation dépassé'}
                      </small>
                    </div>

                    <button
                      className={e.deletable ? 'danger' : 'disabled'}
                      disabled={!e.deletable}
                      onClick={() => remove(e.enrollmentId)}
                    >
                      <Trash2 size={15} /> Delete
                    </button>
                  </div>
                ))}
              </div>

              <div className="rules">
                <b>Règles</b>
                <p>
                  Un cours accepte au maximum 3 étudiants. Une inscription peut être annulée
                  seulement pendant les premières 24 heures.
                </p>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}