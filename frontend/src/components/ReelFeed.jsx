import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

// Reusable feed for vertical reels
// Props:
// - items: Array of video items { _id, video, name, description, price, restaurantName, likeCount, savesCount, commentsCount, foodPartner }
// - onLike: (item) => void | Promise<void>
// - onSave: (item) => void | Promise<void>
// - emptyMessage: string
const ReelFeed = ({ items = [], onLike, onSave, emptyMessage = 'No videos yet.' }) => {
  const videoRefs = useRef(new Map())

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target
          if (!(video instanceof HTMLVideoElement)) return
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            video.play().catch(() => { /* ignore autoplay errors */ })
          } else {
            video.pause()
          }
        })
      },
      { threshold: [0, 0.25, 0.6, 0.9, 1] }
    )

    videoRefs.current.forEach((vid) => observer.observe(vid))
    return () => observer.disconnect()
  }, [items])

  const setVideoRef = (id) => (el) => {
    if (!el) { videoRefs.current.delete(id); return }
    videoRefs.current.set(id, el)
  }

  if (items.length === 0) {
    return (
      <div className="empty-message">
        <div className="empty-icon">🍕</div>
        <h2>No Food Videos Yet</h2>
        <p>{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="reel-feed">
      {items.map((item) => (
        <div key={item._id} className="reel-item">
          <div className="video-container">
            <video
              ref={setVideoRef(item._id)}
              className="reel-video"
              src={item.video}
              muted
              playsInline
              loop
              preload="metadata"
            />

            {/* Video Overlay */}
            <div className="video-overlay">
              <div className="video-info">
                <h3 className="restaurant-name">{item.restaurantName || 'Restaurant'}</h3>
                
                {/* Visit Store Button */}
                {item.foodPartner && (
                  <Link to={`/foodPartner/profile/${item.foodPartner}`} className="visit-store-btn">
                    Visit Store
                  </Link>
                )}
                
                <h2 className="food-name">{item.name || 'Delicious Food'}</h2>
                <p className="food-description">{item.description || ''}</p>
               
              </div>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button
                onClick={onLike ? () => onLike(item) : undefined}
                className="action-btn"
                aria-label="Like"
              >
                <span className="action-icon">❤️</span>
                <span className="action-count">{item.likeCount ?? item.likesCount ?? item.likes ?? 0}</span>
              </button>

              <button
                className="action-btn"
                onClick={onSave ? () => onSave(item) : undefined}
                aria-label="Save"
              >
                <span className="action-icon">🔖</span>
                <span className="action-count">{item.savesCount ?? item.bookmarks ?? item.saves ?? 0}</span>
              </button>

              <button className="action-btn" aria-label="Comments">
                <span className="action-icon">💬</span>
                <span className="action-count">{item.commentsCount ?? (Array.isArray(item.comments) ? item.comments.length : 0)}</span>
              </button>

              <button className="action-btn" aria-label="Share">
                <span className="action-icon">↗️</span>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ReelFeed