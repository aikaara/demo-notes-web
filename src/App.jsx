// Demo Notes — frontend half of the aikaara managed-project deploy demo.
// VITE_API_BASE_URL is a *connection*: the factory resolves it to the deployed
// demo-notes-api live URL at build time. web → api → db, end to end.
import { useEffect, useState } from 'react'

const API = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

export default function App() {
  const [notes, setNotes] = useState([])
  const [body, setBody] = useState('')
  const [error, setError] = useState(null)

  const load = () =>
    fetch(`${API}/api/notes`)
      .then((r) => r.json())
      .then((data) => setNotes(Array.isArray(data) ? data : []))
      .catch((e) => setError(e.message))

  useEffect(() => {
    load()
  }, [])

  const add = async (e) => {
    e.preventDefault()
    if (!body.trim()) return
    setError(null)
    try {
      const res = await fetch(`${API}/api/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body }),
      })
      if (!res.ok) throw new Error(`API said ${res.status}`)
      setBody('')
      load()
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <>
      <div style={{ backgroundColor: '#6a1b9a', color: '#fff', fontWeight: 'bold', textAlign: 'center', padding: '12px 16px', fontFamily: 'system-ui, sans-serif' }}>
        Updated live from our call
      </div>
      <main style={{ maxWidth: 560, margin: '48px auto', fontFamily: 'system-ui, sans-serif', padding: '0 16px' }}>
      <h1 style={{ fontSize: 24 }}>Demo Notes</h1>
      <p style={{ color: '#666', fontSize: 14 }}>
        Deployed end to end by the aikaara factory — this page (DO static site) → API ({API || 'not connected'}) →
        Postgres.
      </p>
      <form onSubmit={add} style={{ display: 'flex', gap: 8, margin: '16px 0' }}>
        <input
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write a note…"
          style={{ flex: 1, padding: '8px 10px', fontSize: 14 }}
        />
        <button type="submit" style={{ padding: '8px 16px', fontSize: 14, cursor: 'pointer' }}>
          Add
        </button>
      </form>
      {error && <p style={{ color: '#c0392b', fontSize: 13 }}>{error}</p>}
      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8 }}>
        {notes.map((n) => (
          <li key={n.id} style={{ border: '1px solid #ddd', borderRadius: 6, padding: '10px 12px', fontSize: 14 }}>
            {n.body}
            <div style={{ color: '#999', fontSize: 12, marginTop: 4 }}>{new Date(n.created_at).toLocaleString()}</div>
          </li>
        ))}
      </ul>
      </main>
    </>
  )
}
