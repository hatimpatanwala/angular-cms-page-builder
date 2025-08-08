import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header" [ngStyle]="{'background-color': backgroundColor}">
      <div class="container">
        <div class="logo">
          <a [href]="logoLink" class="logo-link">
            <span class="logo-text">{{ logoText }}</span>
          </a>
        </div>
        <nav class="nav">
          <ul class="nav-list">
            <li class="nav-item" *ngFor="let item of menuItems">
              <a [href]="item.link" class="nav-link">{{ item.text }}</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .header {
      padding: 1rem 0;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      position: relative;
      z-index: 1000;
    }
    .container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }
    .logo .logo-link {
      text-decoration: none;
      font-size: 1.5rem;
      font-weight: bold;
      color: #333;
    }
    .nav-list {
      display: flex;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .nav-item {
      margin-left: 2rem;
    }
    .nav-link {
      text-decoration: none;
      color: #333;
      font-weight: 500;
      transition: color 0.3s ease;
    }
    .nav-link:hover {
      color: #007bff;
    }
  `]
})
export class HeaderComponent {
  @Input() logoText: string = 'MyApp';
  @Input() logoLink: string = '/';
  @Input() backgroundColor: string = '#ffffff';
  @Input() menuItems: {text: string, link: string}[] = [
    { text: 'Home', link: '/' },
    { text: 'About', link: '/about' },
    { text: 'Services', link: '/services' },
    { text: 'Contact', link: '/contact' }
  ];
}
