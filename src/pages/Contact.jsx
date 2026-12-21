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
  return (<section><h1>Punya ide baik? Mari ngobrol.</h1><p>Ceritakan apa yang ingin kamu buat. Saya selalu senang bertukar ide dan membangun sesuatu yang berguna bersama.</p>
    <h2>Cari aku</h2><ul><li><a href={social.instagram}>Instagram</a></li><li><a href={social.whatsapp}>Whatsapp</a></li><li>Linkedln</li><li><a href={social.gmail}>Gmail</a></li></ul>
    {endpoint && <form onSubmit={send}><input name="name" placeholder="Nama" required /><input name="email" type="email" placeholder="Email" required /><textarea name="message" placeholder="Pesan" required /><button className="btn">Kirim</button><p role="status">{status}</p></form>}
  </section>)
}
