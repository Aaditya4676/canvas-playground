import { useRef, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const navigate = useNavigate()
  const [isDrawing, setIsDrawing] = useState(false)
  const [currentTool, setCurrentTool] = useState('pen')
  const [brushSize, setBrushSize] = useState(5)
  const [color, setColor] = useState('#000000')

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    canvas.width = 800
    canvas.height = 600

    // Set initial styles
    ctx.strokeStyle = color
    ctx.lineWidth = brushSize
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    // Clear canvas with white background
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }, [])

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.strokeStyle = color
    ctx.lineWidth = brushSize

    if (currentTool === 'pen') {
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.lineTo(x, y)
      ctx.stroke()
    } else if (currentTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineTo(x, y)
      ctx.stroke()
      ctx.globalCompositeOperation = 'source-over'
    }
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  const drawShape = (shape: string) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.strokeStyle = color
    ctx.lineWidth = brushSize
    ctx.globalCompositeOperation = 'source-over'

    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const size = 100

    ctx.beginPath()

    switch (shape) {
      case 'circle':
        ctx.arc(centerX, centerY, size / 2, 0, 2 * Math.PI)
        ctx.stroke()
        break
      case 'rectangle':
        ctx.rect(centerX - size / 2, centerY - size / 2, size, size)
        ctx.stroke()
        break
      case 'triangle':
        ctx.moveTo(centerX, centerY - size / 2)
        ctx.lineTo(centerX - size / 2, centerY + size / 2)
        ctx.lineTo(centerX + size / 2, centerY + size / 2)
        ctx.closePath()
        ctx.stroke()
        break
    }
  }

  return (
    <div className="app">
      <h1>HTML Canvas Playground</h1>
      
      <div className="toolbar">
        <div className="tool-group">
          <label>Tool:</label>
          <button 
            className={currentTool === 'pen' ? 'active' : ''} 
            onClick={() => setCurrentTool('pen')}
          >
            Pen
          </button>
          <button 
            className={currentTool === 'eraser' ? 'active' : ''} 
            onClick={() => setCurrentTool('eraser')}
          >
            Eraser
          </button>
        </div>

        <div className="tool-group">
          <label>Brush Size:</label>
          <input 
            type="range" 
            min="1" 
            max="20" 
            value={brushSize} 
            onChange={(e) => setBrushSize(Number(e.target.value))}
          />
          <span>{brushSize}px</span>
        </div>

        <div className="tool-group">
          <label>Color:</label>
          <input 
            type="color" 
            value={color} 
            onChange={(e) => setColor(e.target.value)}
          />
        </div>

        <div className="tool-group">
          <button onClick={clearCanvas}>Clear Canvas</button>
        </div>

        <div className="tool-group">
          <label>Shapes:</label>
          <button onClick={() => drawShape('circle')}>Circle</button>
          <button onClick={() => drawShape('rectangle')}>Rectangle</button>
          <button onClick={() => drawShape('triangle')}>Triangle</button>
        </div>
      </div>

      <div className="canvas-container">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          className="canvas"
        />
      </div>

      <div className="instructions">
        <h3>Canvas Learning Tips:</h3>
        <ul>
          <li>Use the pen tool to draw freely</li>
          <li>Try the eraser to remove parts of your drawing</li>
          <li>Adjust brush size and color</li>
          <li>Click the shape buttons to add geometric shapes</li>
          <li>Experiment with different drawing techniques!</li>
        </ul>
        
        <div className="chaos-button-container">
          <button 
            className="chaos-button"
            onClick={() => navigate('/chaos')}
          >
            Want some chaos?? 🎨✨
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
