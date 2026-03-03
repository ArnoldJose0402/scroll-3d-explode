const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

camera.position.z = 5;

const group = new THREE.Group();
scene.add(group);

const material = new THREE.MeshNormalMaterial();

const size = 2;
const half = size / 2;

const geometries = [
    new THREE.PlaneGeometry(size, size), // front
    new THREE.PlaneGeometry(size, size), // back
    new THREE.PlaneGeometry(size, size), // top
    new THREE.PlaneGeometry(size, size), // bottom
    new THREE.PlaneGeometry(size, size), // right
    new THREE.PlaneGeometry(size, size), // left
];

const faces = [];

geometries.forEach((geo, i) => {
    const mesh = new THREE.Mesh(geo, material);
    group.add(mesh);
    faces.push(mesh);
});

// Position faces like a cube
faces[0].position.z = half;                  // front
faces[1].position.z = -half;                 // back
faces[1].rotation.y = Math.PI;

faces[2].position.y = half;                  // top
faces[2].rotation.x = -Math.PI / 2;

faces[3].position.y = -half;                 // bottom
faces[3].rotation.x = Math.PI / 2;

faces[4].position.x = half;                  // right
faces[4].rotation.y = -Math.PI / 2;

faces[5].position.x = -half;                 // left
faces[5].rotation.y = Math.PI / 2;

let scrollProgress = 0;

window.addEventListener("scroll", () => {
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    scrollProgress = window.scrollY / maxScroll;
});

function animate() {
    requestAnimationFrame(animate);

    // Explode effect
    const explodeDistance = 3 * scrollProgress;

    faces[0].position.z = half + explodeDistance;
    faces[1].position.z = -half - explodeDistance;
    faces[2].position.y = half + explodeDistance;
    faces[3].position.y = -half - explodeDistance;
    faces[4].position.x = half + explodeDistance;
    faces[5].position.x = -half - explodeDistance;

    group.rotation.y += 0.01;

    renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});