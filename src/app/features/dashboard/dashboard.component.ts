import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { RendezvousService } from '../../core/services/rendezvous.service';
import { ClientService } from '../../core/services/client.service';
import { NotificationService } from '../../core/services/notification.service';
import { User } from '../../core/models/user.model';
import { RendezvousDialogComponent } from '../rendezvous/rendezvous-dialog/rendezvous-dialog.component';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, RouterModule, MatDialogModule],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
    authService = inject(AuthService);
    private rendezvousService = inject(RendezvousService);
    private clientService = inject(ClientService);
    private dialog = inject(MatDialog);
    private notificationService = inject(NotificationService);

    currentUser: User | null = null;
    stats = {
        rendezvousCount: 0,
        clientsCount: 0,
        nextRendezvous: null as any
    };

    ngOnInit() {
        this.authService.currentUser$.subscribe(user => this.currentUser = user);
        this.loadStats();
    }

    loadStats() {
        this.rendezvousService.getAll().subscribe(rdvs => {
            this.stats.rendezvousCount = rdvs.length;
            this.stats.nextRendezvous = rdvs.find(r => new Date(r.date) >= new Date());
        });

        this.clientService.getAll().subscribe(clients => {
            this.stats.clientsCount = clients.length;
        });
    }

    openAddRdvDialog() {
        const dialogRef = this.dialog.open(RendezvousDialogComponent, {
            width: '500px',
            data: null
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.rendezvousService.create(result).subscribe({
                    next: () => {
                        this.notificationService.showSuccess('Rendez-vous créé avec succès');
                        this.loadStats();
                    },
                    error: () => {
                        this.notificationService.showError('Erreur lors de la création du rendez-vous');
                    }
                });
            }
        });
    }
}

