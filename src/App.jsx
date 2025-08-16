import React, { useEffect, useMemo, useState } from 'react'
import { auth } from './firebase'
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth'
import Login from './components/Login.jsx'
import FormSurat from './components/FormSurat.jsx'
import SuratList from './components/SuratList.jsx'
import AdminDashboard from './components/AdminDashboard.jsx'
import { ADMIN_EMAILS } from './config.js'

export default function App(){
  const [user, setUser] = useState(null)
  const [tab, setTab] = useState('form')

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => setUser(u))
    return () => unsub()
  }, [])

  const isAdmin = useMemo(() => {
    return user && ADMIN_EMAILS.map(e => e.toLowerCase().trim()).includes(user.email?.toLowerCase())
  }, [user])

  if(!user){
    return <Login onDemo={() => {
      const email = prompt('Masukkan email demonya (contoh: demo@contoh.com)') || ''
      const pass = 'demopassword'
      createUserWithEmailAndPassword(auth, email, pass).catch(()=>signInWithEmailAndPassword(auth, email, pass))
    }} />
  }

  return (
    <>
      <header>
        <div className="container row">
          <strong>Laporan Surat Masuk/Keluar</strong>
          <span className="badge">{user.email}</span>
          {isAdmin && <span className="badge">ADMIN KABUPATEN</span>}
          <div className="right row">
            <button className="ghost" onClick={()=>setTab('form')}>Input</button>
            <button className="ghost" onClick={()=>setTab('list')}>Data Saya</button>
            {isAdmin && <button className="ghost" onClick={()=>setTab('admin')}>Admin</button>}
            <button onClick={()=>signOut(auth)}>Keluar</button>
          </div>
        </div>
      </header>
      <main className="container grid">
        {tab === 'form' && <div className="card"><FormSurat user={user} /></div>}
        {tab === 'list' && <div className="card"><SuratList user={user} scope="own" /></div>}
        {tab === 'admin' && isAdmin && <div className="card"><AdminDashboard /></div>}
      </main>
    </>
  )
}
