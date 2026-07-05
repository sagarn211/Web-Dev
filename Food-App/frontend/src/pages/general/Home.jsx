import React, { useEffect, useRef ,useState } from 'react'
import '../../components/reels.css'
import axios from 'axios'
import { useNavigate , Link } from 'react-router-dom'



const Reels = () => {
  const [videos, setVideos] = useState([])
  const [liked, setLiked] = useState(new Set())
  const [saved, setSaved] = useState(new Set())
  const videoRefs = useRef(new Map())
  const containerRef = useRef(null)
  const navigate = useNavigate();

 
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target
          if (!(video instanceof HTMLVideoElement)) return
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            // Only reset and play if the video is currently paused to avoid double-starts
            if (video.paused) {
              try {
                if (video.readyState > 0) {
                  video.currentTime = 0
                } else {
                  const onLoaded = () => {
                    try { video.currentTime = 0 } catch (e) {}
                    video.removeEventListener('loadedmetadata', onLoaded)
                  }
                  video.addEventListener('loadedmetadata', onLoaded)
                }
              } catch (e) {
                // ignore failures setting currentTime
              }
              video.play().catch(() => { /* ignore autoplay errors */ })
            }
          } else {
            if (!video.paused) video.pause()
          }
        })
      },
      { threshold: [0, 0.25, 0.6, 0.9, 1] }
    )

    // Observe any mounted <video> elements stored in `videoRefs`
    for (const el of videoRefs.current.values()) {
      if (el instanceof HTMLVideoElement) observer.observe(el)
    }

    // Cleanup to avoid duplicated observers when `videos` changes
    return () => observer.disconnect()

  }, [videos])


useEffect(() => {
  const fetchFoods = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/food', { withCredentials: true })
      setVideos(response.data.foodItems)
    } catch (err) {
      if (err.response && err.response.status === 401) {
        console.warn('Not authenticated — redirecting to login')
        navigate('/user/login')
      } else {
        console.error('Failed to fetch food items', err)
      }
    }
  }

  fetchFoods()
}, [])
   const setViedeoRef = (id) => (el) =>{
    if (!el) {
      videoRefs.current.delete(id)
      return
    }
    videoRefs.current.set(id, el)
   }
 
 async function likeVideo(item){
  
  const response = await axios.post("http://localhost:3000/api/food/like", { foodId: item._id }, { withCredentials: true })

  if(response.data.like){
    setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount + 1 } : v))
  }
  else{
    setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, likeCount: Math.max(0, v.likeCount - 1) } : v))
  }
 }



// play video when user saves/bookmarks it and update saved set
async function bookmarkVideo(item){
  try {
    const response = await axios.post("http://localhost:3000/api/food/save", { foodId: item._id }, { withCredentials: true })

    if (response.data.save) {
      setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, saveCount: v.saveCount + 1 } : v))
      setSaved((s) => new Set(s).add(item._id))
      const v = videoRefs.current.get(item._id)
      if (v && v.paused) v.play().catch(() => {})
    } else {
      setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, saveCount: Math.max(0, v.saveCount - 1) } : v))
      setSaved((s) => {
        const copy = new Set(s)
        copy.delete(item._id)
        return copy
      })
    }
  } catch (err) {
    console.error('bookmark error', err)
  }
}

// poll for like/save counts every 8s to keep UI live
useEffect(() => {
  const id = setInterval(() => {
    axios.get('http://localhost:3000/api/food', { withCredentials: true })
      .then((res) => {
        const fresh = res.data.foodItems || []
        const map = new Map(fresh.map((f) => [f._id, f]))
        setVideos((prev) => prev.map((v) => {
          const f = map.get(v._id)
          if (!f) return v
          return { ...v, likeCount: f.likes?.length ?? v.likeCount, saveCount: f.saves?.length ?? v.saveCount }
        }))
      })
      .catch(() => {})
  }, 8000)

  return () => clearInterval(id)
}, [])

  return (
    <div className="reels-container" ref={containerRef}>
      {videos.map((item) => (
        <div className="reel" key={item._id}>
          <video
            ref={setViedeoRef(item._id)}
            src={item.video}
            className="reel-video"
            playsInline
            muted
            loop
            preload="auto"
            onClick={() => {
              const v = videoRefs.current.get(item._id)
              if (!v) return
              if (v.paused) v.play().catch(() => {})
              else v.pause()
            }}
          />

          <div className="reel-side-actions">
            <div className={`action-item`}>
                <div
                  className={`icon-btn ${liked.has(item._id) ? 'liked pulse' : ''}`}
                  onClick={() => {
                    likeVideo(item)
                    }}
                >
                  <svg viewBox="0 0 24 24" width="24" height="24" fill={liked.has(item._id) ? '#ff2d6f' : 'none'} stroke={liked.has(item._id) ? '#ff2d6f' : '#fff'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"></path></svg>
                </div>
                <div className="icon-count">{item.likeCount ?? item.likes ?? 0}</div>
              </div>

            <div className="action-item">
              <div
                className={`icon-btn ${saved.has(item._id) ? 'liked pulse' : ''}`}
                onClick={() => {
                  bookmarkVideo(item)
                }}
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill={saved.has(item._id) ? '#ffd27a' : 'none'} stroke={saved.has(item._id) ? '#ffd27a' : '#fff'} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
              </div>
              <div className="icon-count">{item.saveCount ?? item.saves ?? 0}</div>
            </div>

            <div className="action-item">
              <div className="icon-btn" onClick={() => { /* open comments modal later */ }} title="Comments">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"></path></svg>
              </div>
              <div className="icon-count">{(item.comments && item.comments.length) || (item.comments || 0)}</div>
            </div>
          </div>

          <div className="reel-overlay">
            <div className="reel-description">{item.description}</div>
            <Link className="visit-store-btn" to={ "/food-partner/" + item.foodPartner}>visit store</Link>
          </div>
        </div>
      ))}

      <div className="bottom-nav">
        <Link to='/' className="nav-btn nav-active">
          <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5"><path d="M3 9.5L12 3l9 6.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V9.5z"/></svg>
          <div>home</div>
        </Link>

        <Link to='/saved' className="nav-btn">
          <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          <div>saved</div>
        </Link>
      </div>
    </div>
  )
}

export default Reels
