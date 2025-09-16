# Molecular Dynamics Lab

A quantum molecular dynamics simulation application with 3D visualization using Three.js. This application simulates molecular behavior with interactive controls and real-time statistics.

## Features

- **3D Molecular Visualization**: Interactive 3D molecules with electrons orbiting central atoms
- **Real-time Physics Simulation**: Dynamic molecular rotation and movement
- **Quantum Statistics**: Live display of temperature, pressure, entropy, and energy
- **Interactive Controls**: Pause/resume, reset, add molecules, speed control
- **Data Export**: Export simulation data as JSON
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
molecules/
├── index.html              # Main HTML file
├── src/
│   ├── css/
│   │   └── styles.css      # Application styles
│   └── js/
│       ├── config.js       # Configuration constants
│       ├── molecule.js     # Molecule class and behavior
│       ├── simulation.js   # Main simulation engine
│       ├── controls.js     # User interaction handlers
│       ├── stats.js        # Statistics and calculations
│       └── main.js         # Application entry point
├── assets/
│   └── images/             # Static assets (if any)
├── package.json            # Project configuration
└── README.md              # This file
```

## Getting Started

### Prerequisites

- A modern web browser with WebGL support
- Node.js (optional, for development server)

### Installation

1. Clone or download this repository
2. Open the project directory

### Running the Application

#### Option 1: Direct File Access (Recommended)
Simply double-click on `index.html` or open it directly in your web browser. This is the easiest way to run the application.

#### Option 2: Local Development Server (Optional)
If you want to serve it through a local server (useful for development or if you encounter CORS issues):

```bash
# Install dependencies (optional)
npm install

# Start development server
npm run dev
# or
npm run serve
```

The application will open in your default browser at `http://localhost:3000`.

## Usage

### Controls

- **Pause/Resume**: Toggle simulation running state
- **Reset**: Reset simulation to initial state
- **Add Molecule**: Add a new molecule to the simulation
- **Show Electrons**: Toggle electron visibility
- **Speed Slider**: Adjust simulation speed (0x to 2x)

### Statistics

The application displays real-time statistics:

- **Quantum System Stats**: Temperature, pressure, entropy, and total energy
- **Simulation Time**: Total simulation time, real time, FPS, and steps
- **Molecular Controls**: Interactive control buttons and status
- **Visualization**: Display options and speed control

### Data Export

Click the "Export Data" button to download simulation data as a JSON file containing:
- Simulation time
- Molecule properties (electrons, speed, rotation, energy)

## Technical Details

### Technologies Used

- **Three.js**: 3D graphics and WebGL rendering
- **Tailwind CSS**: Utility-first CSS framework
- **Anime.js**: Animation library (loaded but not actively used)
- **Vanilla JavaScript**: ES6+ classes and modules

### Architecture

The application follows a modular architecture:

- **Molecule Class**: Handles individual molecule creation, animation, and properties
- **Simulation Class**: Manages the overall simulation state and rendering loop
- **Controls Class**: Handles user interactions and UI events
- **Stats Class**: Manages statistics display and calculations
- **Config**: Centralized configuration constants

### Performance

- Optimized for 60 FPS rendering
- Efficient memory management for multiple molecules
- Responsive design for various screen sizes

## Customization

### Configuration

Edit `src/js/config.js` to modify:
- Number of initial molecules
- Colors and visual properties
- Physics constants
- Animation settings
- UI parameters

### Adding Features

The modular structure makes it easy to extend:
- Add new molecule types in `molecule.js`
- Implement new physics in `simulation.js`
- Add UI controls in `controls.js`
- Extend statistics in `stats.js`

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

Requires WebGL support for 3D rendering.

## License

MIT License - see LICENSE file for details.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For issues and questions:
- Create an issue on GitHub
- Check browser console for errors
- Ensure WebGL is enabled in your browser
