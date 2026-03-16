/*src/app/features/layout/layout.component.ts*/
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark">
      <div class="container-fluid px-4">
        <a class="navbar-brand d-flex align-items-center gap-2" routerLink="/">
          <div class="logo-icon">
            <i class="bi bi-people-fill"></i>
          </div>
          <div>
            <span class="brand-name">IIBS RH</span>
            <span class="brand-sub d-none d-lg-block">Gestion des Ressources Humaines</span>
          </div>
        </a>

        <button class="navbar-toggler border-0" type="button"
                data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto align-items-center gap-1">
            <li class="nav-item">
              <a class="nav-link" routerLink="/departments" routerLinkActive="active">
                <i class="bi bi-building me-1"></i> Départements
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/services" routerLinkActive="active">
                <i class="bi bi-diagram-3 me-1"></i> Services
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/employees" routerLinkActive="active">
                <i class="bi bi-person-badge me-1"></i> Employés
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <main class="main-content">
      <router-outlet></router-outlet>
    </main>

    <footer class="app-footer">
      <div class="container text-center">
        <span>© 2026 IIBS — Gestion des Ressources Humaines</span>
      </div>
    </footer>
  `,
  styles: [`
    :host {
      --blue-900: #0a2a6e;
      --blue-800: #0d3a9e;
      --blue: #0d6efd;
      --yellow: #ffc107;
      --gold: #f59e0b;
    }

    .navbar {
      background: linear-gradient(90deg, var(--blue-900) 0%, #0f1e4a 100%);
      border-bottom: 3px solid var(--yellow);
      font-family: 'Plus Jakarta Sans', sans-serif;
    }

    .logo-icon {
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, var(--yellow), var(--gold));
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--blue-900);
      font-size: 1.2rem;
      box-shadow: 0 4px 12px rgba(255,193,7,0.35);
    }

    .brand-name {
      font-size: 1.1rem;
      font-weight: 800;
      color: white;
      display: block;
      font-family: 'Plus Jakarta Sans', sans-serif;
    }

    .brand-sub {
      font-size: 0.65rem;
      color: rgba(255,255,255,0.5);
      font-weight: 500;
    }

    .nav-link {
      font-weight: 600;
      font-size: 0.9rem;
      padding: 8px 14px !important;
      border-radius: 8px;
      color: rgba(255,255,255,0.75) !important;
      transition: all 0.25s;
    }

    .nav-link:hover, .nav-link.active {
      background: rgba(255,255,255,0.1);
      color: var(--yellow) !important;
    }

    .main-content {
      min-height: calc(100vh - 130px);
      padding: 28px;
      background: #f9fafb;
    }

    .app-footer {
      background: linear-gradient(90deg, var(--blue-900), #0f1e4a);
      color: rgba(255,255,255,0.5);
      padding: 16px;
      font-size: 0.82rem;
      border-top: 3px solid var(--yellow);
      font-family: 'Plus Jakarta Sans', sans-serif;
    }
  `]
})
export class LayoutComponent {}
