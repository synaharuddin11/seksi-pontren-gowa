import React from 'react'
import SuratList from './SuratList.jsx'

export default function AdminDashboard(){
  return (
    <div className="grid">
      <h3>Admin Kabupaten — Semua Data</h3>
      <p className="muted">Admin dapat melihat seluruh data dari semua pengguna serta mengunduh laporan CSV.</p>
      <SuratList scope="all" />
    </div>
  )
}
