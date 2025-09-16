/**
 * Configuration settings for the Molecular Dynamics simulation
 */

const CONFIG = {
    // Simulation settings
    MOLECULE_COUNT: 5,
    INITIAL_SPEED: 1.0,
    MIN_SPEED: 0.01,
    MAX_SPEED: 0.03,
    
    // Visual settings
    COLORS: [0xff5555, 0x55ff55, 0x5555ff, 0xffff55, 0xff55ff],
    ATOM_RADIUS: 0.5,
    ELECTRON_RADIUS: 0.2,
    ELECTRON_ORBIT_RADIUS: 1.5,
    MIN_ELECTRONS: 2,
    MAX_ELECTRONS: 6,
    
    // Camera settings
    CAMERA_FOV: 75,
    CAMERA_NEAR: 0.1,
    CAMERA_FAR: 1000,
    CAMERA_Z_POSITION: 15,
    
    // Animation settings
    CALCULATION_INTERVAL: 2000,
    ENERGY_UPDATE_INTERVAL: 500,
    INITIAL_DELAY: 500,
    
    // Physics constants
    ELECTRON_ENERGY: 13.6, // eV per electron
    BASE_TEMPERATURE: 300, // K
    TEMPERATURE_VARIATION: 50,
    BASE_PRESSURE: 101325, // Pa
    PRESSURE_VARIATION: 5000,
    BASE_ENTROPY: 1.5,
    ENTROPY_VARIATION: 0.3,
    
    // UI settings
    MAX_RESULTS_HEIGHT: 200,
    SPEED_SLIDER_MIN: 0,
    SPEED_SLIDER_MAX: 200,
    SPEED_SLIDER_DEFAULT: 100
};

// Export for use in other modules
window.CONFIG = CONFIG;
