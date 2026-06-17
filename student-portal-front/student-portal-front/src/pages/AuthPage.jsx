import { useState } from 'react'
import { BookOpen, GraduationCap } from 'lucide-react'
import { api, saveStudent } from '../api/api.js'

export default function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ cnie:'', firstName:'', lastName:'', email:'', password:'' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault(); setError(''); setLoading(true)
    try {
      let res
      if (mode === 'login') {
        res = await api.post('/students/login', { email: form.email, password: form.password })
      } else {
        res = await api.post('/students', form)
      }
      saveStudent(res.data); onAuth(res.data)
    } catch (err) {
      setError(mode === 'login' ? 'Email ou mot de passe incorrect.' : 'Inscription impossible. Vérifie les champs.')
    } finally { setLoading(false) }
  }

  return <div className="auth-page">
    <div className="auth-left">
      <div className="brand"><BookOpen /> Course Enrollment</div>
      <h1>Bienvenue dans ton espace étudiant</h1>
      <p>Connecte-toi pour consulter tes cours, t'inscrire et gérer tes inscriptions selon la règle des 24h.</p>
      <div className="hero-card"><GraduationCap size={42}/><div><strong>Microservices Student Portal</strong><span>Spring Boot · Eureka · API Gateway · React</span></div></div>
    </div>
    <div className="auth-card">
      <div className="tabs"><button className={mode==='login'?'active':''} onClick={()=>setMode('login')}>Login</button><button className={mode==='register'?'active':''} onClick={()=>setMode('register')}>Register</button></div>
      <h2>{mode === 'login' ? 'Connexion étudiant' : 'Créer un compte étudiant'}</h2>
      <form onSubmit={submit}>
        {mode === 'register' && <>
          <label>CNIE<input name="cnie" value={form.cnie} onChange={update} placeholder="CD2387" required /></label>
          <div className="grid2"><label>Prénom<input name="firstName" value={form.firstName} onChange={update} required /></label><label>Nom<input name="lastName" value={form.lastName} onChange={update} required /></label></div>
        </>}
        <label>Email<input type="email" name="email" value={form.email} onChange={update} placeholder="student@gmail.com" required /></label>
        <label>Mot de passe<input type="password" name="password" value={form.password} onChange={update} placeholder="1234" required /></label>
        {error && <p className="error">{error}</p>}
        <button className="primary" disabled={loading}>{loading ? 'Chargement...' : mode === 'login' ? 'Se connecter' : 'Créer le compte'}</button>
      </form>
    </div>
  </div>
}
