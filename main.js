import './style.css'
import * as THREE from 'three';
import * as dat from 'dat.gui';

let scene, camera, renderer, gui, canvas, particles, particles2;
let objectArray = [];

async function fetchShader(url) {
  const response = await fetch(url);
  const text = await response.text();
  return text;
}

function setup_Scene() {
  scene = new THREE.Scene();
  console.log(scene);
}

function setup_Camera() {
  camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 200, 500);
  camera.position.set(0, 0, 700);
  objectArray.push(camera);
  console.log(camera);
}

function setup_Lights() {
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  objectArray.push(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
  objectArray.push(directionalLight);
}

function setup_ParticleSystem(vertexShaderContent, fragmentShaderContent) {
  const plane = new THREE.PlaneGeometry(350, 400, 75, 150);
  plane.center();

  const textureLoader = new THREE.TextureLoader();
  const particleTexture = textureLoader.load('/particle.png');

  const material = new THREE.ShaderMaterial({
    uniforms: {
      time: {
        value: 1.0
      },
      u_texture: {
        value: particleTexture
      },
      resolution: {
        value: new THREE.Vector2(window.innerWidth, window.innerHeight)
      },
      scrollOffset: {
        value: 0.0
      },
      depthTest: false
    },

    vertexShader: vertexShaderContent,
    fragmentShader: fragmentShaderContent,
    transparent: true,
    blending: THREE.AdditiveBlending
  });

  particles = new THREE.Points(plane, material);
  particleTexture.minFilter = THREE.NearestFilter;
  particleTexture.magFilter = THREE.NearestFilter;
  particles.position.set(0, -70, 300);
  particles.rotation.set(1.65, 0, 1.57);
  objectArray.push(particles);

  // Clone the plane and material to create a second particle system
  const plane2 = plane.clone();
  const material2 = material.clone();

  particles2 = new THREE.Points(plane2, material2);
  particles2.position.set(0, 70, 300); // adjust the position to place it at the top
  particles2.rotation.set(-1.65, 0, 1.57); // adjust rotation to mirror the bottom one
  objectArray.push(particles2);
}

function setup_Renderer() {
  renderer = new THREE.WebGLRenderer({
    canvas: canvas
  });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x090909);
  console.log(renderer);
}

function setup_Canvas() {
  canvas = document.querySelector('.webGl-canvas');
  console.log(canvas);
}

function setup_DatGGui() {
  gui = new dat.GUI();
  const rotationFolder = gui.addFolder('Rotation');
  rotationFolder.add(particles.rotation, 'x', -Math.PI, Math.PI, 0.01).name('Rotation X');
  rotationFolder.add(particles.rotation, 'y', -Math.PI, Math.PI, 0.01).name('Rotation Y');
  rotationFolder.add(particles.rotation, 'z', -Math.PI, Math.PI, 0.01).name('Rotation Z');
  rotationFolder.open();

  const rotationFolder2 = gui.addFolder('Top Plane Rotation');
    rotationFolder2.add(particles2.rotation, 'x', -Math.PI, Math.PI, 0.01).name('Rotation X');
    rotationFolder2.add(particles2.rotation, 'y', -Math.PI, Math.PI, 0.01).name('Rotation Y');
    rotationFolder2.add(particles2.rotation, 'z', -Math.PI, Math.PI, 0.01).name('Rotation Z');
    rotationFolder2.open();
}

function addObjectsToScene() {
  for (let theObject of objectArray) {
    scene.add(theObject);
  }
}

function animate() {
  if (particles && particles2) {
    particles.material.uniforms.time.value += 0.01;
    particles.material.uniforms.scrollOffset.value -= 0.0015; // Adjust this value to change scrolling speed
    particles2.material.uniforms.time.value -= 0.01;
    particles2.material.uniforms.scrollOffset.value += 0.0015; // Adjust this value to change scrolling speed
  }

  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}

async function init() {
  let vertexShaderContent = await fetchShader('vertexShader.glsl');
  let fragmentShaderContent = await fetchShader('fragmentShader.glsl');

  setup_Scene();
  setup_Camera();
  setup_Lights();
  setup_Canvas();
  setup_Renderer();

  // Set up particle system here, perhaps.
  setup_ParticleSystem(vertexShaderContent, fragmentShaderContent);
  addObjectsToScene();
  setup_DatGGui();
  animate();
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
}

window.addEventListener('resize', onWindowResize, false);

init();