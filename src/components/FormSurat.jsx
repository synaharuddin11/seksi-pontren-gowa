import React, { useState } from 'react'
import { db, storage } from '../firebase'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'

export default function FormSurat({ user }){
  const [jenis, setJenis] = useState('Masuk')
  const [tanggalMasuk, setTanggalMasuk] = useState('')
  const [tanggalKeluar, setTanggalKeluar] = useState('')
  const [tanggalDiterima, setTanggalDiterima] = useState('')
  const [asal, setAsal] = useState('')
  const [tujuan, setTujuan] = useState('')
  const [noMasuk, setNoMasuk] = useState('')
  const [noKeluar, setNoKeluar] = useState('')
  const [perihal, setPerihal] = useState('')
  const [sifat, setSifat] = useState('Biasa')
  const [disposisi, setDisposisi] = useState('')
  const [files, setFiles] = useState([])
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    setSaving(true); setMsg('Menyimpan...')
    try{
      const docRef = await addDoc(collection(db, 'surat'), {
        jenis,
        tanggalMasuk: tanggalMasuk || null,
        tanggalKeluar: tanggalKeluar || null,
        tanggalDiterima: tanggalDiterima || null,
        asal, tujuan,
        noMasuk: noMasuk || null,
        noKeluar: noKeluar || null,
        perihal, sifat, disposisi,
        createdBy: user.uid,
        createdByEmail: user.email,
        createdAt: serverTimestamp(),
        fileUrls: [],
      })

      const urls = []
      const uploads = Array.from(files).slice(0,3)
      for(let i=0;i<uploads.length;i++){
        const f = uploads[i]
        const sref = ref(storage, `surat/${docRef.id}/lampiran-${i+1}-${f.name}`)
        await uploadBytes(sref, f)
        const url = await getDownloadURL(sref)
        urls.push(url)
      }

      // simple PATCH using update via set with merge
      await (await import('firebase/firestore')).setDoc(docRef, { fileUrls: urls }, { merge: true })

      setMsg('Tersimpan!'); setSaving(false)
      // reset
      setTanggalMasuk(''); setTanggalKeluar(''); setTanggalDiterima('');
      setAsal(''); setTujuan(''); setNoMasuk(''); setNoKeluar(''); setPerihal(''); setSifat('Biasa'); setDisposisi(''); setFiles([])
    }catch(err){
      console.error(err)
      setMsg('Gagal menyimpan: ' + err.message)
      setSaving(false)
    }
  }

  return (
    <form className="grid" onSubmit={onSubmit}>
      <div className="row">
        <label>Jenis Surat</label>
        <select value={jenis} onChange={e=>setJenis(e.target.value)}>
          <option>Masuk</option>
          <option>Keluar</option>
        </select>
      </div>
      <div className="grid grid-3">
        <div>
          <label>Tanggal Surat Masuk</label>
          <input type="date" value={tanggalMasuk} onChange={e=>setTanggalMasuk(e.target.value)} />
        </div>
        <div>
          <label>Tanggal Surat Keluar</label>
          <input type="date" value={tanggalKeluar} onChange={e=>setTanggalKeluar(e.target.value)} />
        </div>
        <div>
          <label>Diterima Surat Tanggal</label>
          <input type="date" value={tanggalDiterima} onChange={e=>setTanggalDiterima(e.target.value)} />
        </div>
      </div>

      <div className="grid grid-2">
        <div>
          <label>Asal Surat</label>
          <input value={asal} onChange={e=>setAsal(e.target.value)} placeholder="Asal instansi/perorangan" />
        </div>
        <div>
          <label>Tujuan Surat</label>
          <input value={tujuan} onChange={e=>setTujuan(e.target.value)} placeholder="Tujuan instansi/perorangan" />
        </div>
      </div>

      <div className="grid grid-2">
        <div>
          <label>Nomor Surat Masuk</label>
          <input value={noMasuk} onChange={e=>setNoMasuk(e.target.value)} placeholder="Nomor surat masuk (opsional)" />
        </div>
        <div>
          <label>Nomor Surat Keluar</label>
          <input value={noKeluar} onChange={e=>setNoKeluar(e.target.value)} placeholder="Nomor surat keluar (opsional)" />
        </div>
      </div>

      <div>
        <label>Perihal Surat</label>
        <input value={perihal} onChange={e=>setPerihal(e.target.value)} placeholder="Perihal / ringkasan surat" />
      </div>

      <div className="grid grid-2">
        <div>
          <label>Sifat Surat</label>
          <select value={sifat} onChange={e=>setSifat(e.target.value)}>
            <option>Biasa</option>
            <option>Penting</option>
            <option>Rahasia</option>
          </select>
        </div>
        <div>
          <label>Disposisi</label>
          <input value={disposisi} onChange={e=>setDisposisi(e.target.value)} placeholder="Disposisi/arah tindak lanjut" />
        </div>
      </div>

      <div>
        <label>Upload Surat (maks 3 dokumen: PDF/JPG/PNG)</label>
        <input type="file" accept=".pdf,image/*" multiple onChange={e=>setFiles(e.target.files)} />
      </div>

      <div className="row">
        <button disabled={saving} className={saving ? 'ghost' : ''}>{saving ? 'Menyimpan...' : 'Simpan'}</button>
        <span className="muted">{msg}</span>
      </div>
    </form>
  )
}
