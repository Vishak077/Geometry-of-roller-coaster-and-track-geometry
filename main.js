// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(0, 15, 30);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

// Controls (simple rotation only)
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableZoom = false;
controls.enablePan = false;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.6;

// Lights
scene.add(new THREE.AmbientLight(0xffffff, 0.6));

const light = new THREE.PointLight(0xff66cc, 1.5);
light.position.set(20, 30, 20);
scene.add(light);

// Roller coaster curve
const points = [];
for (let i = 0; i < 100; i++) {
    points.push(
        new THREE.Vector3(
            i - 50,
            Math.sin(i * 0.3) * 6,
            Math.cos(i * 0.25) * 6
        )
    );
}

const curve = new THREE.CatmullRomCurve3(points);

// Track geometry
const trackGeometry = new THREE.TubeGeometry(
    curve,
    400,
    0.45,
    12,
    false
);

// Material (glow look)
const trackMaterial = new THREE.MeshStandardMaterial({
    color: 0xff3366,
    metalness: 0.6,
    roughness: 0.25
});

const track = new THREE.Mesh(trackGeometry, trackMaterial);
scene.add(track);

// Floor glow ring
const ring = new THREE.Mesh(
    new THREE.RingGeometry(8, 12, 64),
    new THREE.MeshBasicMaterial({
        color: 0x00ffff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.15
    })
);
ring.rotation.x = Math.PI / 2;
scene.add(ring);

// Animation
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}
animate();

// Resize
window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
