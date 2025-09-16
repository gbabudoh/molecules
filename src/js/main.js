/**
 * Main application entry point
 */

class MolecularDynamicsApp {
    constructor() {
        this.simulation = null;
        this.controls = null;
        this.stats = null;
        this.init();
    }
    
    init() {
        // Initialize the simulation
        this.simulation = new Simulation();
        
        // Initialize controls
        this.controls = new Controls(this.simulation);
        
        // Initialize stats
        this.stats = new Stats(this.simulation);
        
        // Start the simulation
        this.simulation.start();
        
        // Start stats updates
        this.stats.startStatsUpdates();
        
        console.log('Molecular Dynamics App initialized successfully');
    }
    
    destroy() {
        if (this.stats) {
            this.stats.destroy();
        }
        // Add cleanup for other components if needed
    }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.molecularDynamicsApp = new MolecularDynamicsApp();
});

// Handle page unload
window.addEventListener('beforeunload', () => {
    if (window.molecularDynamicsApp) {
        window.molecularDynamicsApp.destroy();
    }
});
