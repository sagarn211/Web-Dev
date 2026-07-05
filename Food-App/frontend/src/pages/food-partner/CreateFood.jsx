import React, { useState, useRef, useEffect } from 'react'
import './createfood.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'  

const ChefIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <g fill="none" fillRule="evenodd">
      <path d="M32 6c7.18 0 13 5.82 13 13 0 .9-.11 1.78-.32 2.62C49.86 22.06 54 26.87 54 32c0 6.63-5.37 12-12 12H22c-6.63 0-12-5.37-12-12 0-5.13 4.14-9.94 7.32-10.38A13 13 0 0132 6z" fill="var(--accent)" opacity="0.18"/>
      <path d="M20 44c0 4.418 7.163 8 12 8s12-3.582 12-8v-4H20v4z" fill="var(--accent)"/>
      <path d="M32 8c6.075 0 11 4.925 11 11 0 .51-.044 1.012-.125 1.5H21.125A10.99 10.99 0 0132 8z" fill="var(--accent)"/>
    </g>
  </svg>
)

const CloudUpload = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <path d="M16 16l-4-4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 12v8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M20 16.58A5.5 5.5 0 0014.6 8 7 7 0 104 15.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const CreateFood = () => {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [videoFile, setVideoFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const fileRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (!videoFile) {
      setPreviewUrl(null)
      return
    }
    const url = URL.createObjectURL(videoFile)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [videoFile])

  const onSubmit = async (e) => {
    e.preventDefault()
    if (isUploading) return

    const formData = new FormData()
    formData.append('name', name)
    formData.append('description', description)
    formData.append('video', videoFile)

    setIsUploading(true)
    try {
      const response = await axios.post('http://localhost:3000/api/food', formData, { withCredentials: true })
      console.log(response.data)
      navigate('/')
    } catch (err) {
      console.error(err)
      alert('Upload failed')
    } finally {
      setIsUploading(false)
    }
  }

  const onFileChange = (f) => {
    setVideoFile(f ?? null)
  }

  const onDrop = (e) => {
    e.preventDefault()
    const f = e.dataTransfer.files?.[0]
    if (f && f.type.startsWith('video/')) onFileChange(f)
  }

  return (
    <div className="create-food-root">
      <form className="create-food-form" onSubmit={onSubmit} onDragOver={(e)=>e.preventDefault()} onDrop={onDrop}>
        <div className="form-head">
          <div className="icon-wrap">
            <ChefIcon className="chef-icon" />
          </div>
          <div>
            <h2 className="title">Create Food</h2>
            <p className="subtitle">Add a dish with a short video to showcase your creation.</p>
          </div>
        </div>

        <label className="field">
          <span className="label-text">Name</span>
          <input
            className="text-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isUploading}
            placeholder="Enter food name"
            required
          />
        </label>

        <label className="field">
          <span className="label-text">Description</span>
          <textarea
            className="textarea-input"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isUploading}
            placeholder="Short description"
            rows={4}
            required
          />
        </label>

        <div className="field">
          <span className="label-text">Video</span>
          <div className={`drop-zone ${videoFile ? 'has-file' : ''}`} onClick={()=> !isUploading && fileRef.current?.click()}>
            <CloudUpload className="cloud-icon" />
            <div className="drop-text">
              <strong>{videoFile ? videoFile.name : 'Click or drag a video here'}</strong>
              <span className="muted">MP4, MOV — up to 50MB</span>
            </div>
            <input
              ref={fileRef}
              className="file-input-hidden"
              type="file"
              accept="video/*"
              disabled={isUploading}
              onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
            />
          </div>

          {previewUrl && (
            <div className="preview">
              <video src={previewUrl} controls className="preview-video" />
              <div className="preview-meta">
                <span className="preview-label">Preview</span>
                <button type="button" className="btn-link" onClick={()=>!isUploading && setVideoFile(null)} disabled={isUploading}>Remove</button>
              </div>
            </div>
          )}
        </div>

        <div className="actions">
          <button type="submit" className="btn-primary" disabled={isUploading}>
            {isUploading ? (
              <>
                <span className="spinner" aria-hidden></span>
                Uploading...
              </>
            ) : (
              'Create'
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateFood
