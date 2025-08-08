import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageBuilderComponent } from './components/page-builder/page-builder.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PageBuilderComponent],
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1>CMS Page Builder POC</h1>
        <div class="header-actions">
          <button (click)="pageBuilder.saveProject()" class="btn btn-primary">
            Save
          </button>
          <button (click)="pageBuilder.loadProject()" class="btn btn-secondary">
            Load
          </button>
          <button (click)="pageBuilder.exportHtml()" class="btn btn-success">
            Export HTML
          </button>
        </div>
      </header>
      <main class="app-main">
        <app-page-builder #pageBuilder></app-page-builder>
      </main>
    </div>
  `,
  styles: [
    `
      .app-container {
        height: 100vh;
        display: flex;
        flex-direction: column;
      }

      .app-header {
        background: #2c3e50;
        color: white;
        padding: 1rem 2rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }

      .app-header h1 {
        margin: 0;
        font-size: 1.5rem;
      }

      .header-actions {
        display: flex;
        gap: 1rem;
      }

      .btn {
        padding: 0.5rem 1rem;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-weight: 500;
        transition: background-color 0.2s;
      }

      .btn-primary {
        background: #3498db;
        color: white;
      }
      .btn-secondary {
        background: #95a5a6;
        color: white;
      }
      .btn-success {
        background: #27ae60;
        color: white;
      }

      .btn:hover {
        opacity: 0.9;
      }

      .app-main {
        flex: 1;
        overflow: hidden;
      }
    `,
  ],
})
export class AppComponent {
  title = 'cms-page-builder';
}
