/**
 * Control handlers for user interactions
 */

class Controls {
    constructor(simulation) {
        this.simulation = simulation;
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Control buttons
        document.getElementById('pause-btn').addEventListener('click', () => this.toggleSimulation());
        document.getElementById('reset-btn').addEventListener('click', () => this.resetSimulation());
        document.getElementById('add-mol-btn').addEventListener('click', () => this.addMolecule());
        document.getElementById('export-btn').addEventListener('click', () => this.exportData());
        
        // Visualization controls
        document.getElementById('show-electrons').addEventListener('change', (e) => this.toggleElectrons(e.target.checked));
        document.getElementById('speed-slider').addEventListener('input', (e) => this.updateSpeed(e.target.value));
    }
    
    toggleSimulation() {
        const isRunning = this.simulation.toggleSimulation();
        document.getElementById('status').textContent = isRunning ? 'Running' : 'Paused';
        document.getElementById('pause-btn').textContent = isRunning ? 'Pause' : 'Resume';
    }
    
    resetSimulation() {
        this.simulation.resetSimulation();
    }
    
    addMolecule() {
        this.simulation.addMolecule();
    }
    
    toggleElectrons(show) {
        this.simulation.toggleElectrons(show);
    }
    
    updateSpeed(value) {
        const speed = value / 100;
        this.simulation.updateSpeed(speed);
        document.getElementById('speed-value').textContent = speed.toFixed(1) + 'x';
    }
    
    exportData() {
        this.simulation.exportData();
    }
}

// Export for use in other modules
window.Controls = Controls;
