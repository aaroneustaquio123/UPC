import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy,
  Input
} from '@angular/core';
import { CommonModule } from '@angular/common';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

@Component({
  selector: 'app-buho-logo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './buho-logo.component.html',
  styleUrl: './buho-logo.component.css'
})
export class BuhoLogoComponent implements AfterViewInit, OnDestroy {

  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  @Input() size = 120;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private model!: THREE.Group;
  private animationId!: number;
  private mixer!: THREE.AnimationMixer;
  private clock = new THREE.Clock();

  isFlying = false;
  private flyProgress = 0;
  private baseY = 0;

  ngAfterViewInit() {
    this.initThree();
    this.loadModel();
    this.animate();
  }

  private initThree() {
    const canvas = this.canvasRef.nativeElement;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true
    });
    this.renderer.setSize(this.size, this.size);
    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.setClearColor(0x000000, 0);

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    this.camera.position.set(0, 0, 3);

    const ambient = new THREE.AmbientLight(0xffffff, 1.2);
    this.scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xc39bd3, 2);
    dirLight.position.set(2, 4, 3);
    this.scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0x6a2c91, 1);
    fillLight.position.set(-2, -1, 2);
    this.scene.add(fillLight);
  }

  private loadModel() {
    const loader = new GLTFLoader();
    loader.load('BuhoUPC.glb', (gltf) => {
      this.model = gltf.scene;

      const box = new THREE.Box3().setFromObject(this.model);
      const center = box.getCenter(new THREE.Vector3());
      const sizeVec = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(sizeVec.x, sizeVec.y, sizeVec.z);
      const scale = 2 / maxDim;

      this.model.scale.setScalar(scale);
      this.model.position.sub(center.multiplyScalar(scale));
      this.baseY = this.model.position.y;

      this.scene.add(this.model);

      if (gltf.animations.length > 0) {
        this.mixer = new THREE.AnimationMixer(this.model);
      }
    });
  }

  onLogoClick() {
    this.isFlying = !this.isFlying;
    this.flyProgress = 0;

    if (this.mixer) {
      this.mixer.stopAllAction();
      if (this.isFlying) {
        const action = this.mixer.clipAction(
          (this.mixer as any)._root.animations?.[0]
        );
        action?.play();
      }
    }
  }

  private animate() {
    this.animationId = requestAnimationFrame(() => this.animate());
    const delta = this.clock.getDelta();

    if (this.mixer) this.mixer.update(delta);

    if (this.model) {
      if (this.isFlying) {
        this.flyProgress += delta;

        const t = this.flyProgress;

        // Rotación más rápida al volar
        this.model.rotation.y += 0.12;

        // Movimiento más amplio y rápido
        this.model.position.y = this.baseY + Math.sin(t * 5) * 0.6;
        this.model.position.x = Math.sin(t * 3) * 0.8;
        this.model.rotation.z = Math.sin(t * 4) * 0.5;

        // Vuelve al reposo después de 3 segundos
        if (this.flyProgress > 3) {
          this.isFlying = false;
          this.model.position.set(0, this.baseY, 0);
          this.model.rotation.set(0, 0, 0);
        }

      } else {
        // Reposo: rotación más notoria y flotación más visible
        this.model.rotation.y += 0.03;
        this.model.position.y = this.baseY + Math.sin(Date.now() * 0.003) * 0.15;
      }
    }

    this.renderer.render(this.scene, this.camera);
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.animationId);
    this.renderer.dispose();
  }
}
