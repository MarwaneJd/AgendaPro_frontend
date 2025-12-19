import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AuthService } from '../../core/services/auth.service';
import { ChatbotComponent } from '../chatbot/chatbot.component';

@Component({
    selector: 'app-main-layout',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        RouterOutlet,
        MatSidenavModule,
        MatToolbarModule,
        MatListModule,
        MatIconModule,
        MatButtonModule,
        MatTooltipModule,
        ChatbotComponent
    ],
    template: `
        <div class="app-container">
            <!-- Sidebar -->
            <aside class="sidebar" [class.collapsed]="sidebarCollapsed">
                <!-- Logo -->
                <div class="sidebar-header">
                    <div class="logo-container">
                        <div class="logo-icon">
                            <mat-icon>event_note</mat-icon>
                        </div>
                        <span class="logo-text" *ngIf="!sidebarCollapsed">AgendaPro</span>
                    </div>
                    <button mat-icon-button class="collapse-btn" (click)="toggleSidebar()">
                        <mat-icon>{{ sidebarCollapsed ? 'chevron_right' : 'chevron_left' }}</mat-icon>
                    </button>
                </div>

                <!-- Navigation -->
                <nav class="sidebar-nav">
                    <a routerLink="/dashboard" routerLinkActive="active" class="nav-item" [matTooltip]="sidebarCollapsed ? 'Tableau de bord' : ''">
                        <mat-icon>dashboard</mat-icon>
                        <span *ngIf="!sidebarCollapsed">Tableau de bord</span>
                    </a>
                    <a routerLink="/rendezvous/list" routerLinkActive="active" class="nav-item" [matTooltip]="sidebarCollapsed ? 'Liste RDV' : ''">
                        <mat-icon>list_alt</mat-icon>
                        <span *ngIf="!sidebarCollapsed">Liste des RDV</span>
                    </a>
                    <a routerLink="/rendezvous/calendar" routerLinkActive="active" class="nav-item" [matTooltip]="sidebarCollapsed ? 'Calendrier' : ''">
                        <mat-icon>calendar_month</mat-icon>
                        <span *ngIf="!sidebarCollapsed">Calendrier</span>
                    </a>
                    <a routerLink="/clients" routerLinkActive="active" class="nav-item" [matTooltip]="sidebarCollapsed ? 'Clients' : ''">
                        <mat-icon>people</mat-icon>
                        <span *ngIf="!sidebarCollapsed">Clients</span>
                    </a>
                    <a routerLink="/visio" routerLinkActive="active" class="nav-item" [matTooltip]="sidebarCollapsed ? 'Visioconférence' : ''">
                        <mat-icon>videocam</mat-icon>
                        <span *ngIf="!sidebarCollapsed">Visioconférence</span>
                    </a>
                </nav>

                <!-- User Section -->
                <div class="sidebar-footer">
                    <div class="user-info" *ngIf="!sidebarCollapsed">
                        <div class="user-avatar">
                            {{ getUserInitials() }}
                        </div>
                        <div class="user-details">
                            <span class="user-name">{{ currentUser?.nom }}</span>
                            <span class="user-role">{{ currentUser?.role }}</span>
                        </div>
                    </div>
                    <button mat-icon-button class="logout-btn" (click)="logout()" matTooltip="Déconnexion">
                        <mat-icon>logout</mat-icon>
                    </button>
                </div>
            </aside>

            <!-- Main Content -->
            <main class="main-content">
                <router-outlet></router-outlet>
            </main>

            <!-- AI Chatbot -->
            <app-chatbot></app-chatbot>
        </div>
    `,
    styles: [`
        .app-container {
            display: flex;
            min-height: 100vh;
            background: linear-gradient(135deg, #f5f7fa 0%, #e4e8eb 100%);
        }

        .sidebar {
            width: 260px;
            background: linear-gradient(180deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%);
            display: flex;
            flex-direction: column;
            transition: width 0.3s ease;
            box-shadow: 4px 0 20px rgba(0, 0, 0, 0.15);
            z-index: 100;
        }

        .sidebar.collapsed {
            width: 70px;
        }

        .sidebar-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 20px 16px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .logo-container {
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .logo-icon {
            width: 40px;
            height: 40px;
            background: linear-gradient(135deg, #818cf8 0%, #c084fc 100%);
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(129, 140, 248, 0.4);
        }

        .logo-icon mat-icon {
            color: white;
            font-size: 22px;
            width: 22px;
            height: 22px;
        }

        .logo-text {
            font-size: 20px;
            font-weight: 700;
            color: white;
            letter-spacing: -0.5px;
        }

        .collapse-btn {
            color: rgba(255, 255, 255, 0.7);
        }

        .collapse-btn:hover {
            color: white;
            background: rgba(255, 255, 255, 0.1);
        }

        .sidebar-nav {
            flex: 1;
            padding: 20px 12px;
            display: flex;
            flex-direction: column;
            gap: 8px;
        }

        .nav-item {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 12px 16px;
            border-radius: 12px;
            color: rgba(255, 255, 255, 0.75);
            text-decoration: none;
            transition: all 0.2s ease;
            font-weight: 500;
            font-size: 14px;
        }

        .nav-item mat-icon {
            font-size: 22px;
            width: 22px;
            height: 22px;
        }

        .nav-item:hover {
            background: rgba(255, 255, 255, 0.1);
            color: white;
            transform: translateX(4px);
        }

        .nav-item.active {
            background: linear-gradient(135deg, rgba(129, 140, 248, 0.3) 0%, rgba(192, 132, 252, 0.3) 100%);
            color: white;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .collapsed .nav-item {
            justify-content: center;
            padding: 12px;
        }

        .sidebar-footer {
            padding: 16px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .user-info {
            flex: 1;
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .user-avatar {
            width: 36px;
            height: 36px;
            background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: 600;
            font-size: 14px;
        }

        .user-details {
            display: flex;
            flex-direction: column;
        }

        .user-name {
            color: white;
            font-weight: 600;
            font-size: 14px;
        }

        .user-role {
            color: rgba(255, 255, 255, 0.6);
            font-size: 12px;
            text-transform: capitalize;
        }

        .logout-btn {
            color: rgba(255, 255, 255, 0.7);
        }

        .logout-btn:hover {
            color: #f87171;
            background: rgba(248, 113, 113, 0.1);
        }

        .main-content {
            flex: 1;
            overflow-y: auto;
            min-height: 100vh;
        }

        .collapsed .sidebar-footer {
            justify-content: center;
        }
    `]
})
export class MainLayoutComponent {
    authService = inject(AuthService);
    sidebarCollapsed = false;
    currentUser: any = null;

    constructor() {
        this.authService.currentUser$.subscribe(user => this.currentUser = user);
    }

    toggleSidebar() {
        this.sidebarCollapsed = !this.sidebarCollapsed;
    }

    getUserInitials(): string {
        const name = this.currentUser?.nom || '';
        return name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2);
    }

    logout() {
        this.authService.logout();
    }
}

