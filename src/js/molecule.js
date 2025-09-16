/**
 * Molecule class for creating and managing individual molecules
 */

class Molecule {
    constructor(scene, index, color = null) {
        this.scene = scene;
        this.index = index;
        this.color = color || new THREE.Color(Math.random() * 0xffffff);
        this.group = new THREE.Group();
        this.electrons = [];
        this.centralAtom = null;
        this.speed = Math.random() * (CONFIG.MAX_SPEED - CONFIG.MIN_SPEED) + CONFIG.MIN_SPEED;
        this.rotationAxis = new THREE.Vector3(
            Math.random(),
            Math.random(),
            Math.random()
        ).normalize();
        this.isRotating = true;
        
        this.createMolecule();
        this.positionRandomly();
        scene.add(this.group);
    }
    
    createMolecule() {
        // Create central atom
        const geometry = new THREE.SphereGeometry(CONFIG.ATOM_RADIUS, 32, 32);
        const material = new THREE.MeshBasicMaterial({ color: this.color });
        this.centralAtom = new THREE.Mesh(geometry, material);
        this.group.add(this.centralAtom);
        
        // Create electrons
        const electronCount = Math.floor(Math.random() * (CONFIG.MAX_ELECTRONS - CONFIG.MIN_ELECTRONS + 1)) + CONFIG.MIN_ELECTRONS;
        for (let j = 0; j < electronCount; j++) {
            const electron = new THREE.Mesh(
                new THREE.SphereGeometry(CONFIG.ELECTRON_RADIUS, 16, 16),
                new THREE.MeshBasicMaterial({ color: 0xffffff })
            );
            
            // Position electrons in orbit
            electron.position.x = Math.cos(j * (Math.PI * 2 / electronCount)) * CONFIG.ELECTRON_ORBIT_RADIUS;
            electron.position.y = Math.sin(j * (Math.PI * 2 / electronCount)) * CONFIG.ELECTRON_ORBIT_RADIUS;
            
            this.group.add(electron);
            this.electrons.push(electron);
        }
    }
    
    positionRandomly() {
        this.group.position.x = (Math.random() - 0.5) * 10;
        this.group.position.y = (Math.random() - 0.5) * 10;
        this.group.position.z = (Math.random() - 0.5) * 10;
    }
    
    update(globalSpeed) {
        if (this.isRotating) {
            this.group.rotateOnAxis(this.rotationAxis, this.speed * globalSpeed);
        }
    }
    
    toggleRotation() {
        this.isRotating = !this.isRotating;
    }
    
    reset() {
        this.group.rotation.set(0, 0, 0);
    }
    
    toggleElectrons(show) {
        this.electrons.forEach(electron => {
            electron.visible = show;
        });
    }
    
    getEnergy() {
        return this.electrons.length * CONFIG.ELECTRON_ENERGY;
    }
    
    getVelocity() {
        return this.speed * 1000; // Convert to m/s
    }
    
    getAngle() {
        return this.group.rotation.toVector3().length();
    }
    
    getData() {
        return {
            electrons: this.electrons.length,
            speed: this.speed,
            rotation: this.group.rotation.toArray(),
            energy: this.getEnergy(),
            velocity: this.getVelocity(),
            angle: this.getAngle(),
            color: this.color.getHex()
        };
    }
}

// Export for use in other modules
window.Molecule = Molecule;
