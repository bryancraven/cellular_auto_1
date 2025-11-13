// Cellular Automata Simulator - Optimized for MacBook M4
// High-performance canvas rendering with Retina display support

class CellularAutomata {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.ctx = this.canvas.getContext('2d', { alpha: false });

        // High DPI support for Retina displays
        this.dpr = window.devicePixelRatio || 1;

        this.cellSize = 8;
        this.cols = 0;
        this.rows = 0;
        this.grid = [];
        this.nextGrid = [];

        this.running = false;
        this.generation = 0;
        this.speed = 10; // FPS
        this.lastUpdate = 0;

        this.currentRule = 'conway';
        this.showGrid = true;
        this.showTrails = false;

        // Mouse interaction
        this.isDrawing = false;
        this.drawMode = true; // true = draw, false = erase

        this.init();
        this.setupEventListeners();
        this.resizeCanvas();
    }

    init() {
        this.updateDimensions();
        this.grid = this.createEmptyGrid();
        this.nextGrid = this.createEmptyGrid();
    }

    updateDimensions() {
        const container = document.querySelector('.canvas-container');
        const width = container.clientWidth;
        const height = container.clientHeight;

        // Set display size
        this.canvas.style.width = width + 'px';
        this.canvas.style.height = height + 'px';

        // Set actual size in memory (scaled for Retina)
        this.canvas.width = width * this.dpr;
        this.canvas.height = height * this.dpr;

        // Scale context for Retina
        this.ctx.scale(this.dpr, this.dpr);

        this.cols = Math.floor(width / this.cellSize);
        this.rows = Math.floor(height / this.cellSize);
        this.width = width;
        this.height = height;
    }

    createEmptyGrid() {
        return Array(this.rows).fill(null).map(() => Array(this.cols).fill(0));
    }

    resizeCanvas() {
        this.updateDimensions();
        this.grid = this.createEmptyGrid();
        this.nextGrid = this.createEmptyGrid();
        this.draw();
    }

    // Conway's Game of Life rules
    conwayRules(x, y) {
        const neighbors = this.countNeighbors(x, y);
        const current = this.grid[y][x];

        if (current === 1) {
            // Cell is alive
            return (neighbors === 2 || neighbors === 3) ? 1 : 0;
        } else {
            // Cell is dead
            return neighbors === 3 ? 1 : 0;
        }
    }

    // HighLife rules (B36/S23)
    highlifeRules(x, y) {
        const neighbors = this.countNeighbors(x, y);
        const current = this.grid[y][x];

        if (current === 1) {
            return (neighbors === 2 || neighbors === 3) ? 1 : 0;
        } else {
            return (neighbors === 3 || neighbors === 6) ? 1 : 0;
        }
    }

    // Seeds rules (B2/S)
    seedsRules(x, y) {
        const neighbors = this.countNeighbors(x, y);
        const current = this.grid[y][x];

        if (current === 1) {
            return 0; // All living cells die
        } else {
            return neighbors === 2 ? 1 : 0;
        }
    }

    // Elementary Cellular Automata (1D rules)
    elementaryRule(ruleNumber) {
        return (x, y) => {
            if (y === 0) {
                // Initialize first row randomly or keep current
                return this.grid[y][x];
            }

            const left = this.grid[y - 1][(x - 1 + this.cols) % this.cols];
            const center = this.grid[y - 1][x];
            const right = this.grid[y - 1][(x + 1) % this.cols];

            const index = (left << 2) | (center << 1) | right;
            return (ruleNumber >> index) & 1;
        };
    }

    countNeighbors(x, y) {
        let count = 0;
        for (let i = -1; i <= 1; i++) {
            for (let j = -1; j <= 1; j++) {
                if (i === 0 && j === 0) continue;

                const newY = (y + i + this.rows) % this.rows;
                const newX = (x + j + this.cols) % this.cols;
                count += this.grid[newY][newX];
            }
        }
        return count;
    }

    update() {
        let ruleFunction;

        switch(this.currentRule) {
            case 'conway':
                ruleFunction = (x, y) => this.conwayRules(x, y);
                break;
            case 'highlife':
                ruleFunction = (x, y) => this.highlifeRules(x, y);
                break;
            case 'seeds':
                ruleFunction = (x, y) => this.seedsRules(x, y);
                break;
            case 'rule30':
                ruleFunction = this.elementaryRule(30);
                break;
            case 'rule90':
                ruleFunction = this.elementaryRule(90);
                break;
            case 'rule110':
                ruleFunction = this.elementaryRule(110);
                break;
            default:
                ruleFunction = (x, y) => this.conwayRules(x, y);
        }

        // Apply rules to create next generation
        for (let y = 0; y < this.rows; y++) {
            for (let x = 0; x < this.cols; x++) {
                this.nextGrid[y][x] = ruleFunction(x, y);
            }
        }

        // Swap grids
        [this.grid, this.nextGrid] = [this.nextGrid, this.grid];
        this.generation++;
    }

    draw() {
        // Clear canvas with fade effect for trails
        if (this.showTrails) {
            this.ctx.fillStyle = 'rgba(18, 18, 18, 0.1)';
        } else {
            this.ctx.fillStyle = '#121212';
        }
        this.ctx.fillRect(0, 0, this.width, this.height);

        // Draw cells
        for (let y = 0; y < this.rows; y++) {
            for (let x = 0; x < this.cols; x++) {
                if (this.grid[y][x] === 1) {
                    const posX = x * this.cellSize;
                    const posY = y * this.cellSize;

                    // Gradient for alive cells
                    const gradient = this.ctx.createLinearGradient(
                        posX, posY,
                        posX + this.cellSize, posY + this.cellSize
                    );
                    gradient.addColorStop(0, '#00d9ff');
                    gradient.addColorStop(1, '#0099ff');

                    this.ctx.fillStyle = gradient;
                    this.ctx.fillRect(posX, posY, this.cellSize, this.cellSize);
                }
            }
        }

        // Draw grid lines
        if (this.showGrid) {
            this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            this.ctx.lineWidth = 1;

            for (let x = 0; x <= this.cols; x++) {
                this.ctx.beginPath();
                this.ctx.moveTo(x * this.cellSize, 0);
                this.ctx.lineTo(x * this.cellSize, this.height);
                this.ctx.stroke();
            }

            for (let y = 0; y <= this.rows; y++) {
                this.ctx.beginPath();
                this.ctx.moveTo(0, y * this.cellSize);
                this.ctx.lineTo(this.width, y * this.cellSize);
                this.ctx.stroke();
            }
        }

        this.updateStats();
    }

    updateStats() {
        document.getElementById('generation').textContent = this.generation;

        let population = 0;
        for (let y = 0; y < this.rows; y++) {
            for (let x = 0; x < this.cols; x++) {
                population += this.grid[y][x];
            }
        }
        document.getElementById('population').textContent = population;
    }

    animate(timestamp) {
        if (!this.running) return;

        const interval = 1000 / this.speed;

        if (timestamp - this.lastUpdate >= interval) {
            this.update();
            this.draw();
            this.lastUpdate = timestamp;
        }

        requestAnimationFrame((t) => this.animate(t));
    }

    start() {
        if (!this.running) {
            this.running = true;
            this.lastUpdate = performance.now();
            requestAnimationFrame((t) => this.animate(t));
        }
    }

    stop() {
        this.running = false;
    }

    clear() {
        this.grid = this.createEmptyGrid();
        this.generation = 0;
        this.draw();
    }

    randomize() {
        for (let y = 0; y < this.rows; y++) {
            for (let x = 0; x < this.cols; x++) {
                this.grid[y][x] = Math.random() > 0.7 ? 1 : 0;
            }
        }
        this.generation = 0;
        this.draw();
    }

    toggleCell(x, y) {
        const gridX = Math.floor(x / this.cellSize);
        const gridY = Math.floor(y / this.cellSize);

        if (gridX >= 0 && gridX < this.cols && gridY >= 0 && gridY < this.rows) {
            this.grid[gridY][gridX] = this.drawMode ? 1 : 0;
            this.draw();
        }
    }

    // Pattern placements
    placePattern(pattern, startX, startY) {
        const patterns = {
            glider: [[0,1,0], [0,0,1], [1,1,1]],
            blinker: [[1,1,1]],
            toad: [[0,1,1,1], [1,1,1,0]],
            beacon: [[1,1,0,0], [1,1,0,0], [0,0,1,1], [0,0,1,1]],
            pulsar: [
                [0,0,1,1,1,0,0,0,1,1,1,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,0,0],
                [1,0,0,0,0,1,0,1,0,0,0,0,1],
                [1,0,0,0,0,1,0,1,0,0,0,0,1],
                [1,0,0,0,0,1,0,1,0,0,0,0,1],
                [0,0,1,1,1,0,0,0,1,1,1,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,1,1,1,0,0,0,1,1,1,0,0],
                [1,0,0,0,0,1,0,1,0,0,0,0,1],
                [1,0,0,0,0,1,0,1,0,0,0,0,1],
                [1,0,0,0,0,1,0,1,0,0,0,0,1],
                [0,0,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,1,1,1,0,0,0,1,1,1,0,0]
            ],
            gliderGun: [
                [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
                [0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1],
                [1,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                [1,1,0,0,0,0,0,0,0,0,1,0,0,0,1,0,1,1,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
            ]
        };

        const p = patterns[pattern];
        if (!p) return;

        for (let y = 0; y < p.length; y++) {
            for (let x = 0; x < p[y].length; x++) {
                const gridY = startY + y;
                const gridX = startX + x;
                if (gridY >= 0 && gridY < this.rows && gridX >= 0 && gridX < this.cols) {
                    this.grid[gridY][gridX] = p[y][x];
                }
            }
        }
        this.draw();
    }

    setupEventListeners() {
        // Canvas mouse events
        this.canvas.addEventListener('mousedown', (e) => {
            this.isDrawing = true;
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const gridX = Math.floor(x / this.cellSize);
            const gridY = Math.floor(y / this.cellSize);

            if (gridX >= 0 && gridX < this.cols && gridY >= 0 && gridY < this.rows) {
                this.drawMode = this.grid[gridY][gridX] === 0;
            }
            this.toggleCell(x, y);
        });

        this.canvas.addEventListener('mousemove', (e) => {
            if (this.isDrawing) {
                const rect = this.canvas.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                this.toggleCell(x, y);
            }
        });

        this.canvas.addEventListener('mouseup', () => {
            this.isDrawing = false;
        });

        this.canvas.addEventListener('mouseleave', () => {
            this.isDrawing = false;
        });

        // Touch events for trackpad
        this.canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const rect = this.canvas.getBoundingClientRect();
            const touch = e.touches[0];
            const x = touch.clientX - rect.left;
            const y = touch.clientY - rect.top;
            this.toggleCell(x, y);
        });

        // Window resize
        window.addEventListener('resize', () => this.resizeCanvas());
    }
}

// Initialize the application
const automata = new CellularAutomata();

// Control event listeners
document.getElementById('startBtn').addEventListener('click', () => {
    automata.start();
});

document.getElementById('stopBtn').addEventListener('click', () => {
    automata.stop();
});

document.getElementById('clearBtn').addEventListener('click', () => {
    automata.clear();
});

document.getElementById('randomBtn').addEventListener('click', () => {
    automata.randomize();
});

document.getElementById('speedSlider').addEventListener('input', (e) => {
    automata.speed = parseInt(e.target.value);
    document.getElementById('speedValue').textContent = `${e.target.value} FPS`;
});

document.getElementById('cellSizeSlider').addEventListener('input', (e) => {
    automata.cellSize = parseInt(e.target.value);
    document.getElementById('cellSizeValue').textContent = `${e.target.value}px`;
    automata.resizeCanvas();
});

document.getElementById('ruleSelect').addEventListener('change', (e) => {
    automata.currentRule = e.target.value;

    // For 1D rules, initialize the top row
    if (e.target.value.startsWith('rule')) {
        automata.clear();
        // Set middle cell of first row
        const middleX = Math.floor(automata.cols / 2);
        automata.grid[0][middleX] = 1;
        automata.draw();
    }
});

document.getElementById('gridToggle').addEventListener('change', (e) => {
    automata.showGrid = e.target.checked;
    automata.draw();
});

document.getElementById('trailToggle').addEventListener('change', (e) => {
    automata.showTrails = e.target.checked;
});

// Pattern buttons
document.querySelectorAll('[data-pattern]').forEach(button => {
    button.addEventListener('click', (e) => {
        const pattern = e.target.dataset.pattern;
        const centerX = Math.floor(automata.cols / 2);
        const centerY = Math.floor(automata.rows / 2);
        automata.clear();
        automata.placePattern(pattern, centerX - 5, centerY - 5);
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        if (automata.running) {
            automata.stop();
        } else {
            automata.start();
        }
    } else if (e.code === 'KeyC') {
        automata.clear();
    } else if (e.code === 'KeyR') {
        automata.randomize();
    }
});

// Initial draw
automata.draw();
