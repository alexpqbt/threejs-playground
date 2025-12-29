import * as THREE from "three";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const light = new THREE.DirectionalLight(0xffffff, 2);
light.position.set(0, 0, 5);
scene.add(light);
scene.add(new THREE.AmbientLight(0xffffff, 0.3));

const loader = new THREE.CubeTextureLoader();
loader.setPath("./cubemap/");

const skybox = loader.load([
  "px.png",
  "nx.png",
  "py.png",
  "nx.png",
  "pz.png",
  "nz.png",
]);
scene.background = skybox;

const textureLoader = new THREE.TextureLoader();
const texture = textureLoader.load("./bocchi.jpeg");

const geometry = new THREE.BoxGeometry(2, 2, 2);
const material = new THREE.MeshPhongMaterial({ map: texture });

const cube1 = new THREE.Mesh(geometry, material);
cube1.position.set(0, 0, 0);
scene.add(cube1);

const cube2 = new THREE.Mesh(geometry, material);
cube2.position.set(10, 5, -10);
scene.add(cube2);

const cube3 = new THREE.Mesh(geometry, material);
cube3.position.set(-7, 4, -5);
scene.add(cube3);

const cube4 = new THREE.Mesh(geometry, material);
cube4.position.set(-9, -3, -5);
scene.add(cube4);

const cube5 = new THREE.Mesh(geometry, material);
cube5.position.set(7, -7, -9);
scene.add(cube5);

camera.position.z = 5;
camera.position.y = -0.9;

function animate() {
  cube1.rotation.x += 0.01;
  cube1.rotation.y += 0.01;

  cube2.rotation.x -= 0.01;
  cube2.rotation.y -= 0.05;

  cube3.rotation.x -= 0.01;
  cube3.rotation.y += 0.05;

  cube4.rotation.x += 0.01;
  cube4.rotation.z -= 0.05;

  cube5.rotation.z -= 0.01;
  cube5.rotation.y += 0.05;

  renderer.render(scene, camera);
}
renderer.setAnimationLoop(animate);
