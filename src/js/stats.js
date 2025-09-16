/**
 * Statistics and calculations display manager
 */

class Stats {
    constructor(simulation) {
        this.simulation = simulation;
        this.calculationInterval = null;
        this.energyInterval = null;
        this.startCalculations();
        this.startEnergyUpdates();
    }
    
    startCalculations() {
        setTimeout(() => {
            this.calculationInterval = setInterval(() => {
                this.updateCalculations();
            }, CONFIG.CALCULATION_INTERVAL);
        }, CONFIG.INITIAL_DELAY);
    }
    
    startEnergyUpdates() {
        this.energyInterval = setInterval(() => {
            this.updateEnergy();
        }, CONFIG.ENERGY_UPDATE_INTERVAL);
    }
    
    updateCalculations() {
        const resultsContainer = document.getElementById('results');
        resultsContainer.innerHTML = '';
        
        this.simulation.molecules.forEach((molecule, index) => {
            // Randomly toggle rotation for some molecules
            if (Math.random() > 0.8) {
                molecule.toggleRotation();
            }
            
            // Create calculation display
            const calcDiv = document.createElement('div');
            calcDiv.className = 'calculation result-item';
            calcDiv.innerHTML = `
                <strong>Molecule ${index + 1}:</strong><br>
                Electrons: ${molecule.electrons.length}<br>
                Energy: ${molecule.getEnergy().toFixed(2)} eV<br>
                Velocity: ${molecule.getVelocity().toFixed(2)} m/s<br>
                Angle: ${molecule.getAngle().toFixed(2)} rad
            `;
            resultsContainer.appendChild(calcDiv);
        });
    }
    
    updateEnergy() {
        const totalEnergy = this.simulation.molecules.reduce((sum, mol) => {
            return sum + mol.getEnergy();
        }, 0);
        document.getElementById('energy').textContent = totalEnergy.toFixed(2);
    }
    
    updateStats() {
        const stats = this.simulation.getStats();
        const systemStats = this.simulation.getSystemStats();
        
        // Update system stats
        document.getElementById('temp').textContent = systemStats.temperature;
        document.getElementById('pressure').textContent = systemStats.pressure;
        document.getElementById('entropy').textContent = systemStats.entropy;
        document.getElementById('energy').textContent = systemStats.energy;
        
        // Update simulation stats
        document.getElementById('sim-time').textContent = (stats.simulationTime * 1000).toFixed(1);
        document.getElementById('real-time').textContent = stats.realTime.toFixed(1);
        document.getElementById('fps').textContent = stats.fps.toFixed(1);
        document.getElementById('steps').textContent = stats.steps;
    }
    
    startStatsUpdates() {
        const updateStats = () => {
            this.updateStats();
            requestAnimationFrame(updateStats);
        };
        updateStats();
    }
    
    destroy() {
        if (this.calculationInterval) {
            clearInterval(this.calculationInterval);
        }
        if (this.energyInterval) {
            clearInterval(this.energyInterval);
        }
    }
}

// Export for use in other modules
window.Stats = Stats;
