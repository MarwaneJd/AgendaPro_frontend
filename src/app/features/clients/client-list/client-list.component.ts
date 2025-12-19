import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RouterModule } from '@angular/router';
import { ClientService } from '../../../core/services/client.service';
import { Client } from '../../../core/models/client.model';
import { ClientDialogComponent } from '../client-dialog/client-dialog.component';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
    selector: 'app-client-list',
    standalone: true,
    imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatCardModule, RouterModule, MatDialogModule],
    templateUrl: './client-list.component.html',
    styleUrls: ['./client-list.component.scss']
})
export class ClientListComponent implements OnInit {
    private clientService = inject(ClientService);
    private dialog = inject(MatDialog);
    private notificationService = inject(NotificationService);

    clients: Client[] = [];
    displayedColumns: string[] = ['id', 'nom', 'telephone', 'informations', 'actions'];

    ngOnInit() {
        this.loadClients();
    }

    loadClients() {
        this.clientService.getAll().subscribe(data => this.clients = data);
    }

    openAddDialog() {
        const dialogRef = this.dialog.open(ClientDialogComponent, {
            width: '500px',
            data: null
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.clientService.create(result).subscribe({
                    next: () => {
                        this.notificationService.showSuccess('Client créé avec succès');
                        this.loadClients();
                    },
                    error: () => {
                        this.notificationService.showError('Erreur lors de la création du client');
                    }
                });
            }
        });
    }

    openEditDialog(client: Client) {
        const dialogRef = this.dialog.open(ClientDialogComponent, {
            width: '500px',
            data: client
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.clientService.update(result.id, result).subscribe({
                    next: () => {
                        this.notificationService.showSuccess('Client modifié avec succès');
                        this.loadClients();
                    },
                    error: () => {
                        this.notificationService.showError('Erreur lors de la modification du client');
                    }
                });
            }
        });
    }

    deleteClient(client: Client) {
        if (confirm(`Êtes-vous sûr de vouloir supprimer ${client.nom} ?`)) {
            this.clientService.delete(client.id!).subscribe({
                next: () => {
                    this.notificationService.showSuccess('Client supprimé avec succès');
                    this.loadClients();
                },
                error: () => {
                    this.notificationService.showError('Erreur lors de la suppression du client');
                }
            });
        }
    }
}

