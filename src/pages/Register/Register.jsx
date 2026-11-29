import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { auth, db } from '../../firebase/config'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import './Register.css'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const [error, setError] = useState('')

  const navigate = useNavigate()

  async function handleRegister(e) {
    e.preventDefault()

    try {
      // 1. إنشاء الحساب في Firebase Auth
      const cred = await createUserWithEmailAndPassword(auth, email, password)

      // 2. حفظ بيانات المستخدم في Firestore (اسم الـ document = الـ uid)
      await setDoc(doc(db, 'users', cred.user.uid), {
        name: name,
        email: email,
        role: role,
        createdAt: new Date().toISOString(),
      })

      // Firebase بيسجل دخول المستخدم تلقائيًا بعد التسجيل، فنوديه للرئيسية
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleRegister}>
        <h2>Create Account</h2>

        {error && <p className="auth-error">{error}</p>}

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="instructor">Instructor</option>
        </select>

        <button type="submit">Register</button>
      </form>
    </div>
  )
}

export default Register