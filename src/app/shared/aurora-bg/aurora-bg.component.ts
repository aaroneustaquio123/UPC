import { Component, HostListener, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-aurora-bg',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './aurora-bg.component.html',
  styleUrl: './aurora-bg.component.css'
})
export class AuroraBgComponent implements AfterViewInit, OnDestroy {
  private animationId: number | null = null;

  private targetX = 0.7;
  private targetY = 0.35;
  private currentX = 0.7;
  private currentY = 0.35;

  private turbulenceEl: SVGFETurbulenceElement | null = null;
  private grad1El: SVGRadialGradientElement | null = null;
  private grad2El: SVGRadialGradientElement | null = null;
  private grad3El: SVGRadialGradientElement | null = null;

  private t = 0;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    const host = this.el.nativeElement;
    this.turbulenceEl = host.querySelector('#turbulence');
    this.grad1El      = host.querySelector('#grad1');
    this.grad2El      = host.querySelector('#grad2');
    this.grad3El      = host.querySelector('#grad3');
    this.animate();
  }

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    this.targetX = event.clientX / window.innerWidth;
    this.targetY = event.clientY / window.innerHeight;
  }

  private animate() {
    this.t += 0.004;

    // Lerp más rápido: 0.04 → 0.15
    this.currentX += (this.targetX - this.currentX) * 0.15;
    this.currentY += (this.targetY - this.currentY) * 0.15;

    const bfX = 0.010 + Math.sin(this.t * 0.7) * 0.004;
    const bfY = 0.006 + Math.cos(this.t * 0.5) * 0.003;
    this.turbulenceEl?.setAttribute('baseFrequency', `${bfX} ${bfY}`);

    if (Math.floor(this.t * 30) % 90 === 0) {
      const seed = Math.floor(Math.random() * 999);
      this.turbulenceEl?.setAttribute('seed', String(seed));
    }

    const cx1 = (this.currentX * 100).toFixed(1) + '%';
    const cy1 = (this.currentY * 100).toFixed(1) + '%';
    this.grad1El?.setAttribute('cx', cx1);
    this.grad1El?.setAttribute('cy', cy1);

    const cx2 = ((1 - this.currentX) * 80 + 10).toFixed(1) + '%';
    const cy2 = ((1 - this.currentY) * 80 + 10).toFixed(1) + '%';
    this.grad2El?.setAttribute('cx', cx2);
    this.grad2El?.setAttribute('cy', cy2);

    const cx3 = (this.currentX * 60 + 20).toFixed(1) + '%';
    const cy3 = ((1 - this.currentY) * 60 + 20).toFixed(1) + '%';
    this.grad3El?.setAttribute('cx', cx3);
    this.grad3El?.setAttribute('cy', cy3);

    this.animationId = requestAnimationFrame(() => this.animate());
  }

  ngOnDestroy() {
    if (this.animationId) cancelAnimationFrame(this.animationId);
  }
}
