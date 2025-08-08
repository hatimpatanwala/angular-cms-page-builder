import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-feature',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="feature" [ngClass]="{'feature-horizontal': layout === 'horizontal'}">
      <div class="feature-icon" *ngIf="icon">
        <i [class]="icon"></i>
      </div>
      <div class="feature-content">
        <h3 class="feature-title">{{ title }}</h3>
        <p class="feature-description">{{ description }}</p>
        <a *ngIf="linkText" [href]="link" class="feature-link">{{ linkText }}</a>
      </div>
    </div>
  `,
  styles: [`
    .feature {
      padding: 2rem;
      border-radius: 8px;
      background: #fff;
      box-shadow: 0 4px 6px rgba(0,0,0,0.05);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      height: 100%;
    }
    .feature:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 20px rgba(0,0,0,0.1);
    }
    .feature-icon {
      font-size: 2.5rem;
      color: #4a6cf7;
      margin-bottom: 1.5rem;
    }
    .feature-title {
      font-size: 1.25rem;
      margin-bottom: 1rem;
      color: #2d3748;
    }
    .feature-description {
      color: #718096;
      margin-bottom: 1.5rem;
      line-height: 1.6;
    }
    .feature-link {
      color: #4a6cf7;
      text-decoration: none;
      font-weight: 500;
      display: inline-flex;
      align-items: center;
      transition: color 0.3s ease;
    }
    .feature-link:hover {
      color: #2a4bd9;
    }
    .feature-link::after {
      content: '→';
      margin-left: 0.5rem;
      transition: transform 0.3s ease;
    }
    .feature-link:hover::after {
      transform: translateX(4px);
    }
    
    /* Horizontal layout */
    .feature-horizontal {
      display: flex;
      align-items: flex-start;
      gap: 1.5rem;
    }
    .feature-horizontal .feature-icon {
      margin-bottom: 0;
      flex-shrink: 0;
    }
  `]
})
export class FeatureComponent {
  @Input() title: string = 'Feature Title';
  @Input() description: string = 'This is a feature description. Add relevant details about this feature here.';
  @Input() icon: string = 'fas fa-star';
  @Input() link: string = '#';
  @Input() linkText: string = 'Learn more';
  @Input() layout: 'vertical' | 'horizontal' = 'vertical';
}
