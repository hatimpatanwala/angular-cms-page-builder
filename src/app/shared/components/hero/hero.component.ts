import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section
      class="hero"
      [ngStyle]="{
        background: backgroundImage
          ? 'url(' + backgroundImage + ')'
          : background,
        'background-size': 'cover',
        'background-position': 'center'
      }"
    >
      <div class="container">
        <div class="hero-content" [ngClass]="{ 'text-center': centered }">
          <h1 class="hero-title">{{ title }}</h1>
          <p class="hero-subtitle" *ngIf="subtitle">{{ subtitle }}</p>
          <div
            class="hero-actions"
            *ngIf="primaryButtonText || secondaryButtonText"
          >
            <a
              *ngIf="primaryButtonText"
              [href]="primaryButtonLink"
              class="btn btn-primary"
              >{{ primaryButtonText }}</a
            >
            <a
              *ngIf="secondaryButtonText"
              [href]="secondaryButtonLink"
              class="btn btn-secondary"
              >{{ secondaryButtonText }}</a
            >
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      .hero {
        padding: 6rem 1rem;
        color: #fff;
        position: relative;
      }
      .hero::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        z-index: 1;
      }
      .container {
        position: relative;
        z-index: 2;
        max-width: 1200px;
        margin: 0 auto;
      }
      .hero-content {
        max-width: 800px;
      }
      .hero-content.text-center {
        margin: 0 auto;
        text-align: center;
      }
      .hero-title {
        font-size: 3rem;
        margin-bottom: 1rem;
        line-height: 1.2;
      }
      .hero-subtitle {
        font-size: 1.25rem;
        margin-bottom: 2rem;
        opacity: 0.9;
      }
      .hero-actions {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
      }
      .btn {
        display: inline-block;
        padding: 0.75rem 1.5rem;
        border-radius: 4px;
        text-decoration: none;
        font-weight: 500;
        transition: all 0.3s ease;
      }
      .btn-primary {
        background: #007bff;
        color: white;
        border: 2px solid #007bff;
      }
      .btn-primary:hover {
        background: #0056b3;
        border-color: #0056b3;
      }
      .btn-secondary {
        background: transparent;
        color: white;
        border: 2px solid white;
      }
      .btn-secondary:hover {
        background: rgba(255, 255, 255, 0.1);
      }
    `,
  ],
})
export class HeroComponent {
  @Input() title: string = 'Welcome to Our Website';
  @Input() subtitle: string =
    'Create amazing web experiences with our powerful tools';
  @Input() background: string =
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
  @Input() backgroundImage: string = '';
  @Input() centered: boolean = true;
  @Input() primaryButtonText: string = 'Get Started';
  @Input() primaryButtonLink: string = '/get-started';
  @Input() secondaryButtonText: string = 'Learn More';
  @Input() secondaryButtonLink: string = '/about';
}
