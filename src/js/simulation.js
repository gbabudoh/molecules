/**
 * Simulation manager for handling the molecular dynamics simulation
 */

class Simulation {
    constructor() {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(
            CONFIG.CAMERA_FOV, 
            window.innerWidth / window.innerHeight, 
            CONFIG.CAMERA_NEAR, 
            CONFIG.CAMERA_FAR
        );
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.molecules = [];
        this.globalSpeed = CONFIG.INITIAL_SPEED;
        this.isRunning = true;
        this.simulationTime = 0;
        this.simulationSteps = 0;
        this.startTime = performance.now();
        this.lastTime = this.startTime;
        this.frameCount = 0;
        
        this.setupRenderer();
        this.createInitialMolecules();
        this.setupCamera();
        this.setupEventListeners();
    }
    
    setupRenderer() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        document.getElementById('scene').appendChild(this.renderer.domElement);
    }
    
    setupCamera() {
        this.camera.position.z = CONFIG.CAMERA_Z_POSITION;
    }
    
    createInitialMolecules() {
        for (let i = 0; i < CONFIG.MOLECULE_COUNT; i++) {
            const color = new THREE.Color(CONFIG.COLORS[i % CONFIG.COLORS.length]);
            const molecule = new Molecule(this.scene, i, color);
            this.molecules.push(molecule);
        }
    }
    
    setupEventListeners() {
        window.addEventListener('resize', () => this.handleResize());
    }
    
    handleResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    addMolecule() {
        const index = this.molecules.length;
        const molecule = new Molecule(this.scene, index);
        this.molecules.push(molecule);
        return molecule;
    }
    
    toggleSimulation() {
        this.isRunning = !this.isRunning;
        return this.isRunning;
    }
    
    resetSimulation() {
        this.simulationTime = 0;
        this.simulationSteps = 0;
        this.startTime = performance.now();
        this.molecules.forEach(molecule => {
            molecule.reset();
        });
    }
    
    updateSpeed(speed) {
        this.globalSpeed = speed;
    }
    
    toggleElectrons(show) {
        this.molecules.forEach(molecule => {
            molecule.toggleElectrons(show);
        });
    }
    
    update() {
        this.simulationSteps++;
        const now = performance.now();
        const delta = now - this.lastTime;
        this.lastTime = now;
        this.frameCount++;
        
        if (this.isRunning) {
            this.simulationTime += delta * 0.001 * this.globalSpeed;
            
            // Update molecules
            this.molecules.forEach(molecule => {
                molecule.update(this.globalSpeed);
            });
        }
        
        this.renderer.render(this.scene, this.camera);
    }
    
    getStats() {
        const now = performance.now();
        return {
            simulationTime: this.simulationTime,
            realTime: (now - this.startTime) * 0.001,
            steps: this.simulationSteps,
            fps: 1000 / (now - this.lastTime),
            isRunning: this.isRunning,
            moleculeCount: this.molecules.length
        };
    }
    
    getSystemStats() {
        const time = this.simulationTime;
        return {
            temperature: (CONFIG.BASE_TEMPERATURE + Math.sin(time) * CONFIG.TEMPERATURE_VARIATION).toFixed(1),
            pressure: (CONFIG.BASE_PRESSURE + Math.sin(time * 2) * CONFIG.PRESSURE_VARIATION).toFixed(0),
            entropy: (CONFIG.BASE_ENTROPY + Math.sin(time * 0.5) * CONFIG.ENTROPY_VARIATION).toFixed(3),
            energy: this.molecules.reduce((sum, mol) => sum + mol.getEnergy(), 0).toFixed(2)
        };
    }
    
    exportData() {
        const data = {
            simulationTime: this.simulationTime,
            molecules: this.molecules.map(mol => mol.getData())
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `molecular_data_${new Date().toISOString()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    
    start() {
        const animate = () => {
            this.update();
            requestAnimationFrame(animate);
        };
        animate();
    }
}

// Export for use in other modules
window.Simulation = Simulation;
