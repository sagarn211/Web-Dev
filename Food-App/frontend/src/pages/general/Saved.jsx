import React, { useEffect, useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../../components/reels.css'
import axios from 'axios'

const Saved = () => {
  const navigate = useNavigate()
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    axios
      .get('http://localhost:3000/api/food/saved', { withCredentials: true })
      .then((response) => {
        const savedList = response.data && response.data.savedFoods
        if (!savedList) {
          setVideos([])
        } else {
          const saveFoods = savedList.map((item) => ({
            _id: item.food?._id || item._id,
            name: item.food?.name || item.name,
            description: item.food?.description || item.description,
            video: item.food?.video || item.video,
            likeCount: item.food?.likes?.length || item.likes?.length || 0,
            saveCount: item.food?.saves?.length || item.saves?.length || 0,
            foodPartner: item.food?.foodPartner || item.foodPartner,
          }))
          setVideos(saveFoods)
        }
      })
      .catch((err) => {
        console.error('Error fetching saved foods:', err)
        if (err.response && err.response.status === 404) {
          setError('Saved endpoint not found (404). Check backend route.')
        } else if (err.response && err.response.status === 401) {
          setError('Not authenticated. Please log in.')
        } else {
          setError('Failed to fetch saved foods.')
        }
        setVideos([])
      })
      .finally(() => setLoading(false))
  }, [])

  // refs to manage playback so only one video plays at a time
  const videoRefs = useRef(new Map())
  const setVideoRef = (id) => (el) => {
    if (!el) {
      videoRefs.current.delete(id)
      return
    }
    videoRefs.current.set(id, el)
  }

  // Poll saved endpoint every 8s to refresh like/save counts
  useEffect(() => {
    const interval = setInterval(() => {
      axios.get('http://localhost:3000/api/food/saved', { withCredentials: true })
        .then((response) => {
          const savedList = response.data && response.data.savedFoods
          if (!savedList) return
          // build map of counts by id
          const counts = new Map()
          savedList.forEach((item) => {
            const id = item.food?._id || item._id
            counts.set(id, {
              likeCount: item.food?.likes?.length || item.likes?.length || 0,
              saveCount: item.food?.saves?.length || item.saves?.length || 0,
            })
          })
          // merge into state
          setVideos((prev) => prev.map((v) => {
            const c = counts.get(v._id)
            if (!c) return v
            return { ...v, likeCount: c.likeCount, saveCount: c.saveCount }
          }))
        })
        .catch(() => {})
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  const togglePlay = (id) => {
    const el = videoRefs.current.get(id)
    if (!el) return
    if (el.paused) {
      // pause others
      for (const [key, v] of videoRefs.current.entries()) {
        if (key !== id && !v.paused) v.pause()
      }
      el.play().catch(() => {})
    } else {
      el.pause()
    }
  }

  return (
    <div style={{ height: '100vh', background: '#000', color: '#fff', display: 'flex', flexDirection: 'column' }}>
      <header style={{ padding: 12, borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center' }}>
        <button onClick={() => navigate(-1)} aria-label="Back" style={{ background: 'transparent', border: 'none', color: '#fff', padding: 8, marginRight: 8, cursor: 'pointer' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <h2 style={{ margin: 0, flex: 1, textAlign: 'left' }}>Saved</h2>
      </header>

      <main style={{ flex: 1, padding: 16 }}>
        {loading ? (
          <p style={{ color: '#ddd' }}>Loading saved items…</p>
        ) : error ? (
          <p style={{ color: '#f88' }}>{error}</p>
        ) : videos.length === 0 ? (
          <>
            <p style={{ color: '#ddd' }}>No saved foods yet.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(140px,1fr))', gap: 12 }}>
              <div style={{ background: '#111', borderRadius: 8, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>No saved foods</div>
            </div>
          </>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 12 }}>
            {videos.map((item) => (
              <div key={item._id} style={{ background: '#111', borderRadius: 8, padding: 8 }}>
                <div style={{ position: 'relative', borderRadius: 6, overflow: 'hidden' }}>
                  {item.video ? (
                    <video
                      ref={setVideoRef(item._id)}
                      onClick={() => togglePlay(item._id)}
                      src={item.video}
                      style={{ width: '100%', display: 'block', cursor: 'pointer' }}
                      muted
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <div style={{ height: 120, background: '#000' }} />
                  )}

                  <div style={{ position: 'absolute', left: 8, top: 8, background: 'rgba(0,0,0,0.5)', color: '#fff', padding: '4px 8px', borderRadius: 20, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff6b81" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"></path></svg>
                    <span style={{ fontWeight: 600 }}>{item.likeCount ?? 0}</span>
                  </div>
                </div>
  
                <div style={{ marginTop: 8 }}>
                  <div style={{ fontWeight: 600 }}>{item.name}</div>
                  <div style={{ color: '#bbb', fontSize: 13 }}>{item.description}</div>
                  <div style={{ marginTop: 6, display: 'flex', gap: 12, fontSize: 13 }}>
                    <div>🔖 {item.saveCount ?? 0}</div>
                    {item.foodPartner && <Link to={'/food-partner/' + item.foodPartner} style={{ color: '#fff', textDecoration: 'none' }}>visit store</Link>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer style={{ padding: 12, borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <Link to='/' style={{ color: '#fff', textDecoration: 'none' }}>Back to home</Link>
      </footer>
    </div>
  )
}

export default Saved
