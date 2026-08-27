import { useState } from 'react'

const base = import.meta.env.BASE_URL
const videos = [
  '01_从重复乘法到指数函数.mp4',
  '02_理解指数函数.mp4',
  '03_底数变化.mp4',
  '04_为什么需要对数.mp4',
  '05_对数函数的形成.mp4',
  '06_指数和对数互为反函数.mp4',
  '07_参数同步变化与总结.mp4',
].map((filename) => `${base}videos/${encodeURIComponent(filename)}`)

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0)

  return (
    <main className="player-page">
      <video
        key={videos[currentIndex]}
        className="video"
        controls
        preload="metadata"
      >
        <source src={videos[currentIndex]} type="video/mp4" />
        您的浏览器不支持视频播放。
      </video>

      <nav className="segments" aria-label="视频分段">
        {videos.map((_, index) => (
          <button
            key={index}
            className={index === currentIndex ? 'segment active' : 'segment'}
            type="button"
            aria-label={`切换到第 ${index + 1} 段视频`}
            aria-current={index === currentIndex ? 'true' : undefined}
            onClick={() => setCurrentIndex(index)}
          >
            {index + 1}
          </button>
        ))}
      </nav>
    </main>
  )
}
