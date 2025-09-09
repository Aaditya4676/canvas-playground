import { useRef, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './ChaosPage.css'

interface CanvasData {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  rotation: number
  rotationSpeed: number
  color: string
  shape: 'circle' | 'rectangle' | 'triangle' | 'star'
  size: number
  pulse: number
  pulseSpeed: number
}

function ChaosPage() {
  const navigate = useNavigate()
  const [canvases, setCanvases] = useState<CanvasData[]>([])
  const animationRef = useRef<number | undefined>(undefined)

  // Generate random canvases
  useEffect(() => {
    const newCanvases: CanvasData[] = []
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd']
    const shapes: CanvasData['shape'][] = ['circle', 'rectangle', 'triangle', 'star']
    
    for (let i = 0; i < 150; i++) {
      newCanvases.push({
        id: i,
        x: Math.random() * (window.innerWidth - 100),
        y: Math.random() * (window.innerHeight - 100),
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        size: Math.random() * 30 + 20,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: Math.random() * 0.05 + 0.02
      })
    }
    setCanvases(newCanvases)
  }, [])

  // Animation loop
  useEffect(() => {
    const animate = () => {
      setCanvases(prevCanvases => 
        prevCanvases.map(canvas => {
          let newX = canvas.x + canvas.vx
          let newY = canvas.y + canvas.vy
          let newVx = canvas.vx
          let newVy = canvas.vy

          // Bounce off walls
          if (newX <= 0 || newX >= window.innerWidth - canvas.size) {
            newVx = -newVx
            newX = Math.max(0, Math.min(window.innerWidth - canvas.size, newX))
          }
          if (newY <= 0 || newY >= window.innerHeight - canvas.size) {
            newVy = -newVy
            newY = Math.max(0, Math.min(window.innerHeight - canvas.size, newY))
          }

          return {
            ...canvas,
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVy,
            rotation: canvas.rotation + canvas.rotationSpeed,
            pulse: canvas.pulse + canvas.pulseSpeed
          }
        })
      )
      animationRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  const drawShape = (ctx: CanvasRenderingContext2D, canvas: CanvasData) => {
    const pulseScale = 1 + Math.sin(canvas.pulse) * 0.3
    const currentSize = canvas.size * pulseScale

    ctx.save()
    ctx.translate(canvas.x + currentSize / 2, canvas.y + currentSize / 2)
    ctx.rotate(canvas.rotation)
    ctx.fillStyle = canvas.color
    ctx.globalAlpha = 0.7

    switch (canvas.shape) {
      case 'circle':
        ctx.beginPath()
        ctx.arc(0, 0, currentSize / 2, 0, Math.PI * 2)
        ctx.fill()
        break
      
      case 'rectangle':
        ctx.fillRect(-currentSize / 2, -currentSize / 2, currentSize, currentSize)
        break
      
      case 'triangle':
        ctx.beginPath()
        ctx.moveTo(0, -currentSize / 2)
        ctx.lineTo(-currentSize / 2, currentSize / 2)
        ctx.lineTo(currentSize / 2, currentSize / 2)
        ctx.closePath()
        ctx.fill()
        break
      
      case 'star':
        ctx.beginPath()
        const spikes = 5
        const outerRadius = currentSize / 2
        const innerRadius = outerRadius * 0.4
        for (let i = 0; i < spikes * 2; i++) {
          const radius = i % 2 === 0 ? outerRadius : innerRadius
          const angle = (i * Math.PI) / spikes
          const x = Math.cos(angle) * radius
          const y = Math.sin(angle) * radius
          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.closePath()
        ctx.fill()
        break
    }
    ctx.restore()
  }

  return (
    <div className="chaos-page">
      {/* Floating back button */}
      <button 
        className="floating-back-button"
        onClick={() => navigate('/')}
      >
        ← Back to Canvas
      </button>

      {/* Animated canvases */}
      <div className="chaos-container">
        {canvases.map(canvas => (
          <canvas
            key={canvas.id}
            ref={(canvasElement) => {
              if (canvasElement) {
                const ctx = canvasElement.getContext('2d')
                if (ctx) {
                  // Set canvas size
                  canvasElement.width = canvas.size
                  canvasElement.height = canvas.size
                  
                  // Clear canvas
                  ctx.clearRect(0, 0, canvas.size, canvas.size)
                  
                  // Draw shape
                  drawShape(ctx, canvas)
                }
              }
            }}
            className="chaos-canvas"
            style={{
              position: 'absolute',
              left: canvas.x,
              top: canvas.y,
              pointerEvents: 'none'
            }}
          />
        ))}
      </div>

      {/* Chaos title */}
      <div className="chaos-title">
        <h1>CHAOS MODE</h1>
        <p>150 Animated Canvases</p>
      </div>
    </div>
  )
}

export default ChaosPage
