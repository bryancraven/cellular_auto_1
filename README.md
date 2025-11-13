# Cellular Automata Simulator

A high-performance, web-based cellular automata simulator optimized for Apple MacBook M4 with Retina display support.

## Features

### Multiple Automata Types
- **Conway's Game of Life** - The classic cellular automaton
- **HighLife** (B36/S23) - Variant with self-replicating patterns
- **Seeds** (B2/S) - Creates explosive, expanding patterns
- **Rule 30, 90, 110** - Elementary 1D cellular automata

### Interactive Controls
- **Click/Drag** - Draw or erase cells directly on the canvas
- **Real-time Speed Control** - Adjust simulation speed from 1-60 FPS
- **Variable Cell Size** - Zoom in/out by changing cell dimensions
- **Grid Toggle** - Show/hide grid lines
- **Cell Trails** - Optional fade effect for visual trails

### Pre-loaded Patterns (Conway's Game of Life)
- Glider
- Blinker
- Toad
- Beacon
- Pulsar
- Glider Gun (Gosper's)

### Keyboard Shortcuts
- `Space` - Start/Stop simulation
- `C` - Clear grid
- `R` - Randomize grid

## Optimizations for MacBook M4

### Display Optimizations
- **Retina Display Support** - Automatic device pixel ratio detection for crisp rendering
- **Hardware Acceleration** - Canvas rendering optimized for Apple Silicon
- **Smooth Animations** - RequestAnimationFrame for 60+ FPS performance

### UI/UX Optimizations
- **Trackpad Support** - Touch events for drawing with trackpad
- **macOS Design Language** - SF Pro font, native-feeling controls
- **Backdrop Blur Effects** - Modern glassmorphism UI
- **Dark Mode** - Eye-friendly dark theme optimized for OLED/Mini-LED displays
- **Responsive Layout** - Adapts to different MacBook screen sizes

### Performance
- **Efficient Grid Updates** - Double-buffering for smooth transitions
- **Memory Optimization** - Minimal allocations per frame
- **Lazy Rendering** - Only redraws when necessary

## Usage

### Getting Started
1. Open `index.html` in your web browser
2. Click "Random" to generate a random pattern
3. Click "Start" to begin the simulation
4. Experiment with different rules and patterns

### Drawing
- Click and drag on the canvas to draw living cells
- The first click determines whether you're drawing or erasing
- Use patterns buttons for pre-made configurations

### Simulation Controls
- **Start/Stop** - Control simulation execution
- **Clear** - Reset the grid to empty state
- **Random** - Fill grid with random cells (30% density)
- **Speed Slider** - Adjust frames per second (1-60 FPS)
- **Cell Size Slider** - Change cell dimensions (2-20 pixels)

### Automata Types

#### 2D Automata
**Conway's Game of Life**
- Birth: 3 neighbors
- Survival: 2-3 neighbors

**HighLife**
- Birth: 3 or 6 neighbors
- Survival: 2-3 neighbors

**Seeds**
- Birth: 2 neighbors
- Survival: None (all living cells die)

#### 1D Automata
Elementary cellular automata read the three-cell neighborhood and apply a rule number (0-255). The simulation progresses row by row from top to bottom.

- **Rule 30** - Chaotic, random-looking patterns
- **Rule 90** - Sierpiński triangle fractal
- **Rule 110** - Turing complete, complex patterns

## Technical Details

### Technologies
- **Pure JavaScript** - No dependencies, vanilla JS
- **HTML5 Canvas** - High-performance 2D rendering
- **CSS3** - Modern styling with backdrop filters

### Browser Compatibility
- Safari (recommended for MacBook)
- Chrome
- Firefox
- Edge

### File Structure
```
cellular_auto_1/
├── index.html      # Main HTML structure
├── automata.js     # Cellular automata logic and controls
├── style.css       # Styles optimized for MacBook
└── README.md       # Documentation
```

## Performance Tips

1. **Lower Cell Size** for better performance with complex patterns
2. **Disable Grid** when running at high speeds
3. **Enable Trails** for artistic visual effects
4. **Use Safari** for best performance on macOS

## Credits

Inspired by:
- John Conway's Game of Life
- Stephen Wolfram's Elementary Cellular Automata
- Daniel Shiffman's Coding Train tutorials

## License

MIT License - Feel free to use and modify for your projects!
