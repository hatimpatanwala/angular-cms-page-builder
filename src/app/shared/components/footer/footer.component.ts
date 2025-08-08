import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer" [ngStyle]="{'background-color': backgroundColor, 'color': textColor}">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <h3 class="footer-logo">{{ brandName }}</h3>
            <p class="footer-description" *ngIf="description">{{ description }}</p>
            <div class="social-links" *ngIf="socialLinks.length">
              <a *ngFor="let social of socialLinks" 
                 [href]="social.url" 
                 class="social-link"
                 target="_blank"
                 rel="noopener noreferrer">
                <i [class]="social.icon"></i>
              </a>
            </div>
          </div>
          
          <div class="footer-links" *ngFor="let column of linkColumns">
            <h4 class="footer-links-title">{{ column.title }}</h4>
            <ul class="footer-links-list">
              <li *ngFor="let link of column.links" class="footer-links-item">
                <a [href]="link.url" class="footer-link">{{ link.text }}</a>
              </li>
            </ul>
          </div>
          
          <div class="footer-newsletter" *ngIf="showNewsletter">
            <h4 class="footer-newsletter-title">Newsletter</h4>
            <p class="footer-newsletter-text">Subscribe to our newsletter for the latest updates.</p>
            <div class="newsletter-form">
              <input type="email" class="newsletter-input" placeholder="Your email address">
              <button type="button" class="newsletter-button">Subscribe</button>
            </div>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p class="copyright">{{ copyrightText }}</p>
          <div class="footer-legal" *ngIf="legalLinks.length">
            <a *ngFor="let link of legalLinks" 
               [href]="link.url" 
               class="footer-legal-link">
              {{ link.text }}
            </a>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      padding: 4rem 0 2rem;
      background: #2d3748;
      color: #e2e8f0;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }
    .footer-content {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 2rem;
      margin-bottom: 3rem;
    }
    .footer-brand {
      margin-bottom: 2rem;
    }
    .footer-logo {
      font-size: 1.5rem;
      margin-bottom: 1rem;
      color: #fff;
    }
    .footer-description {
      margin-bottom: 1.5rem;
      line-height: 1.6;
      opacity: 0.8;
    }
    .social-links {
      display: flex;
      gap: 1rem;
    }
    .social-link {
      color: inherit;
      font-size: 1.25rem;
      opacity: 0.7;
      transition: opacity 0.3s ease;
    }
    .social-link:hover {
      opacity: 1;
    }
    .footer-links-title, .footer-newsletter-title {
      font-size: 1.125rem;
      margin-bottom: 1.5rem;
      color: #fff;
    }
    .footer-links-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .footer-links-item {
      margin-bottom: 0.75rem;
    }
    .footer-link, .footer-legal-link {
      color: inherit;
      text-decoration: none;
      opacity: 0.8;
      transition: opacity 0.3s ease, color 0.3s ease;
    }
    .footer-link:hover, .footer-legal-link:hover {
      opacity: 1;
      color: #fff;
    }
    .footer-newsletter-text {
      margin-bottom: 1.25rem;
      opacity: 0.8;
      line-height: 1.6;
    }
    .newsletter-form {
      display: flex;
      gap: 0.5rem;
    }
    .newsletter-input {
      flex: 1;
      padding: 0.5rem 1rem;
      border: 1px solid rgba(255,255,255,0.1);
      background: rgba(255,255,255,0.05);
      border-radius: 4px;
      color: inherit;
    }
    .newsletter-button {
      padding: 0.5rem 1.25rem;
      background: #4a6cf7;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      transition: background 0.3s ease;
    }
    .newsletter-button:hover {
      background: #3a56d4;
    }
    .footer-bottom {
      padding-top: 2rem;
      border-top: 1px solid rgba(255,255,255,0.1);
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 1rem;
    }
    .copyright {
      margin: 0;
      opacity: 0.7;
      font-size: 0.875rem;
    }
    .footer-legal {
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;
      justify-content: center;
    }
    .footer-legal-link {
      font-size: 0.875rem;
    }
    
    @media (min-width: 768px) {
      .footer-bottom {
        flex-direction: row;
        justify-content: space-between;
        text-align: left;
      }
      .footer-legal {
        justify-content: flex-end;
      }
    }
  `]
})
export class FooterComponent {
  @Input() brandName: string = 'Your Brand';
  @Input() description: string = 'Creating amazing web experiences with modern technologies.';
  @Input() backgroundColor: string = '#2d3748';
  @Input() textColor: string = '#e2e8f0';
  @Input() showNewsletter: boolean = true;
  
  @Input() socialLinks: {icon: string, url: string}[] = [
    { icon: 'fab fa-facebook-f', url: '#' },
    { icon: 'fab fa-twitter', url: '#' },
    { icon: 'fab fa-instagram', url: '#' },
    { icon: 'fab fa-linkedin-in', url: '#' },
    { icon: 'fab fa-youtube', url: '#' }
  ];
  
  @Input() linkColumns: {title: string, links: {text: string, url: string}[]}[] = [
    {
      title: 'Company',
      links: [
        { text: 'About Us', url: '#' },
        { text: 'Our Team', url: '#' },
        { text: 'Careers', url: '#' },
        { text: 'Contact', url: '#' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { text: 'Blog', url: '#' },
        { text: 'Documentation', url: '#' },
        { text: 'Help Center', url: '#' },
        { text: 'Tutorials', url: '#' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { text: 'Privacy Policy', url: '#' },
        { text: 'Terms of Service', url: '#' },
        { text: 'Cookie Policy', url: '#' },
        { text: 'GDPR', url: '#' }
      ]
    }
  ];
  
  @Input() copyrightText: string = `© ${new Date().getFullYear()} Your Brand. All rights reserved.`;
  
  @Input() legalLinks: {text: string, url: string}[] = [
    { text: 'Privacy Policy', url: '#' },
    { text: 'Terms of Service', url: '#' },
    { text: 'Cookie Policy', url: '#' }
  ];
}
