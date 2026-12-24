import { useState } from 'react'
import { social } from '../data/content'
const endpoint = import.meta.env.VITE_FORM_ENDPOINT
export default function Contact() {
  const [status, setStatus] = useState('')
  async function send(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('Mengirim...')
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error()
      form.reset(); setStatus('Pesan terkirim.')
    } catch { setStatus('Gagal mengirim. Coba lagi atau hubungi lewat Gmail.') }
  }
  return (<section className="contact"><div><p className="eyebrow">04 / CONTACT</p><h1>Punya ide baik? Mari ngobrol.</h1><p>Ceritakan apa yang ingin kamu buat. Saya selalu senang bertukar ide dan membangun sesuatu yang berguna bersama.</p></div>
    <div><h2 className="accent">Cari aku</h2><ul className="links"><li><a href={social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li><li><a href={social.whatsapp} target="_blank" rel="noopener noreferrer">Whatsapp</a></li><li><a href={social.gmail} target="_blank" rel="noopener noreferrer">Gmail</a></li></ul></div>
    {endpoint && <form onSubmit={send}><input name="name" placeholder="Nama" required /><input name="email" type="email" placeholder="Email" required /><textarea name="message" placeholder="Pesan" required /><button className="btn">Kirim</button><p role="status">{status}</p></form>}
  </section>)
}
