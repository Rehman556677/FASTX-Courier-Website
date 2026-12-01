
import React, { useState } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from 'firebase/auth'
import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from 'firebase/firestore'
import { auth, db } from './firebase'

const ADMIN_UID = 'GBoSiw4yu8Ocz0inb9ESJllhpsI2'

export default function Auth({ onClose }) {
  const [mode, setMode] = useState('login')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    address: '',
    storeName: '',
    storeCity: '',
    storeAddress: '',
    ntn: ''
  })

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      if (mode === 'register') {
        const result = await createUserWithEmailAndPassword(
          auth,
          form.email.trim(),
          form.password
        )

        await setDoc(doc(db, 'customers', result.user.uid), {
          uid: result.user.uid,
          name: form.name.trim(),
          phone: form.phone.trim(),
          email: result.user.email,
          address: form.address.trim(),
          storeName: form.storeName.trim(),
          storeCity: form.storeCity.trim(),
          storeAddress: form.storeAddress.trim(),
          ntn: form.ntn.trim(),
          status: 'pending',
          createdAt: serverTimestamp()
        })

        setMessage(
          'Registration submitted successfully. Your account is pending FASTX admin approval.'
        )
      } else {
        const result = await signInWithEmailAndPassword(
          auth,
          form.email.trim(),
          form.password
        )

        if (result.user.uid === ADMIN_UID) {
          setMessage('Admin login successful. Admin dashboard integration is the next development stage.')
        } else {
          const profile = await getDoc(
            doc(db, 'customers', result.user.uid)
          )

          if (!profile.exists()) {
            setMessage('Customer profile not found. Please contact FASTX support.')
          } else {
            const status = profile.data().status

            if (status === 'approved') {
              setMessage('Login successful! Your customer account is approved.')
            } else if (status === 'rejected') {
              setMessage('Your registration was rejected. Please contact FASTX administration.')
            } else {
              setMessage('Your account is pending admin approval. You can access customer services after approval.')
            }
          }
        }
      }
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '12px',
    margin: '6px 0',
    border: '1px solid #C0C7D1',
    borderRadius: '6px',
    boxSizing: 'border-box',
    fontSize: '15px'
  }

  return (
    <div className="auth-overlay">
      <div className="auth-box">
        <button className="auth-close" onClick={onClose}>✕</button>

        <h2>FAST<span>X</span> COURIER</h2>
        <h3>{mode === 'login' ? 'Customer Login' : 'Customer Registration'}</h3>

        <form onSubmit={submit}>
          {mode === 'register' && (
            <>
              <input style={inputStyle} name="name" placeholder="Full Name" value={form.name} onChange={update} required />
              <input style={inputStyle} name="phone" placeholder="Mobile Number" value={form.phone} onChange={update} required />
              <input style={inputStyle} name="address" placeholder="Current Address" value={form.address} onChange={update} required />
              <input style={inputStyle} name="storeName" placeholder="Store Name" value={form.storeName} onChange={update} required />
              <input style={inputStyle} name="storeCity" placeholder="Store City" value={form.storeCity} onChange={update} required />
              <input style={inputStyle} name="storeAddress" placeholder="Store Address" value={form.storeAddress} onChange={update} required />
              <input style={inputStyle} name="ntn" placeholder="NTN / STRN (if available)" value={form.ntn} onChange={update} />
            </>
          )}

          <input
            style={inputStyle}
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={update}
            required
          />

          <input
            style={inputStyle}
            type="password"
            name="password"
            placeholder="Password (minimum 6 characters)"
            value={form.password}
            onChange={update}
            minLength="6"
            required
          />

          <button className="primary-btn" type="submit" disabled={loading}>
            {loading ? 'PLEASE WAIT...' : mode === 'login' ? 'LOGIN' : 'SUBMIT REGISTRATION'}
          </button>
        </form>

        {message && <p className="auth-message">{message}</p>}

        <p>
          {mode === 'login'
            ? "Don't have an account? "
            : 'Already registered? '}
          <button
            type="button"
            className="auth-switch"
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login')
              setMessage('')
            }}
          >
            {mode === 'login' ? 'Register Now' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  )
}
