# 🎨 HTML Canvas Playground

A React + Vite application for learning and experimenting with HTML Canvas API. This interactive playground provides tools for drawing, erasing, and creating shapes on a canvas element.

## ✨ Features

- **Drawing Tools**: Pen and eraser with adjustable brush size
- **Color Picker**: Choose any color for your drawings
- **Shape Tools**: Add circles, rectangles, and triangles
- **Clear Canvas**: Reset your canvas anytime
- **Interactive Canvas**: 800x600 pixel drawing area
- **Real-time Drawing**: Smooth mouse-based drawing experience

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/canvas-playground.git
cd canvas-playground
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🎯 Canvas Learning Concepts

This project demonstrates key HTML Canvas concepts:

- **Canvas Context**: Using `getContext('2d')` to get drawing capabilities
- **Mouse Events**: Handling `mousedown`, `mousemove`, `mouseup` for drawing
- **Drawing Paths**: Using `beginPath()`, `moveTo()`, `lineTo()`, `stroke()`
- **Styling**: Setting `strokeStyle`, `lineWidth`, `lineCap`, `lineJoin`
- **Shapes**: Drawing circles with `arc()`, rectangles with `rect()`, triangles with `moveTo()`/`lineTo()`
- **Composite Operations**: Using `globalCompositeOperation` for erasing
- **Canvas Sizing**: Setting canvas dimensions and handling coordinate conversion

## 🛠️ How to Use

1. **Drawing**: Select the pen tool and draw freely on the canvas
2. **Erasing**: Switch to the eraser tool to remove parts of your drawing
3. **Brush Size**: Adjust the brush size using the slider (1-20px)
4. **Colors**: Use the color picker to choose different colors
5. **Shapes**: Click the shape buttons to add geometric shapes to the center of the canvas
6. **Clear**: Use the "Clear Canvas" button to reset your drawing

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Extending the Playground

You can extend this playground by adding:

- **Gradients**: Linear and radial gradients
- **Images**: Loading and drawing images
- **Animations**: Using `requestAnimationFrame`
- **Text**: Drawing text with different fonts
- **Transformations**: Rotate, scale, translate
- **Filters**: Blur, shadows, effects
- **Touch Events**: Mobile-friendly drawing

## 📚 Learning Resources

- [MDN Canvas API Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Canvas Tutorial on MDN](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial)
- [HTML5 Canvas Cheat Sheet](https://simon.html5.org/dump/html5-canvas-cheat-sheet.html)

## 🤝 Contributing

Feel free to contribute to this project by:

1. Forking the repository
2. Creating a feature branch
3. Making your changes
4. Submitting a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [React](https://reactjs.org/)
- Bundled with [Vite](https://vitejs.dev/)
- Styled with modern CSS
- Inspired by the HTML Canvas API documentation