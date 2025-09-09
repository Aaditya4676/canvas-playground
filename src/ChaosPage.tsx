import { useRef, useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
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

interface ChaosCanvasProps {
  canvasData: CanvasData
  drawShape: (ctx: CanvasRenderingContext2D, canvas: CanvasData) => void
}

function ChaosCanvas({ canvasData, drawShape }: ChaosCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    canvas.width = canvasData.size
    canvas.height = canvasData.size

    // Draw the shape
    drawShape(ctx, canvasData)
  }, [canvasData, drawShape])

  return (
    <canvas
      ref={canvasRef}
      className="chaos-canvas"
      style={{
        position: 'absolute',
        left: canvasData.x,
        top: canvasData.y,
        pointerEvents: 'none'
      }}
    />
  )
}

function ChaosPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [canvases, setCanvases] = useState<CanvasData[]>([])
  const animationRef = useRef<number | undefined>(undefined)

  // Get canvas count, animation state, and speed from navigation state or defaults
  const canvasCount = location.state?.canvasCount || 150
  const animationEnabled = location.state?.animationEnabled !== false // default to true
  const animationSpeed = location.state?.animationSpeed || 1

  // Generate random canvases
  useEffect(() => {
    const newCanvases: CanvasData[] = []
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd']
    const shapes: CanvasData['shape'][] = ['circle', 'rectangle', 'triangle', 'star']
    
    for (let i = 0; i < canvasCount; i++) {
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
  }, [canvasCount])

  // Animation loop
  useEffect(() => {
    if (!animationEnabled) return

    const animate = () => {
      setCanvases(prevCanvases => 
        prevCanvases.map(canvas => {
          let newX = canvas.x + (canvas.vx * animationSpeed)
          let newY = canvas.y + (canvas.vy * animationSpeed)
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
            rotation: canvas.rotation + (canvas.rotationSpeed * animationSpeed),
            pulse: canvas.pulse + (canvas.pulseSpeed * animationSpeed)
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
  }, [animationEnabled])

  const drawShape = (ctx: CanvasRenderingContext2D, canvas: CanvasData) => {
    const pulseScale = 1 + Math.sin(canvas.pulse) * 0.3
    const currentSize = canvas.size * pulseScale

    // Clear the canvas first
    ctx.clearRect(0, 0, canvas.size, canvas.size)
    
    ctx.save()
    ctx.translate(currentSize / 2, currentSize / 2)
    ctx.rotate(canvas.rotation)
    ctx.fillStyle = canvas.color
    ctx.globalAlpha = 0.8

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
          <ChaosCanvas
            key={canvas.id}
            canvasData={canvas}
            drawShape={drawShape}
          />
        ))}
      </div>

      {/* Chaos title */}
      <div className="chaos-title">
        <h1>CHAOS MODE</h1>
        <p>{canvasCount} {animationEnabled ? 'Animated' : 'Static'} Canvases</p>
        {animationEnabled && <p className="speed-notice">Speed: {animationSpeed}x</p>}
        {!animationEnabled && <p className="static-notice">Animation is disabled</p>}
      </div>
    </div>
  )
}

export default ChaosPage
