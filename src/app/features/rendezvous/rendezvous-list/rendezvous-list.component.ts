import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RendezvousService } from '../../../core/services/rendezvous.service';
import { RendezVous } from '../../../core/models/rendez-vous.model';
import { RendezvousDialogComponent } from '../rendezvous-dialog/rendezvous-dialog.component';

@Component({
    selector: 'app-rendezvous-list',
    standalone: true,
    imports: [
        CommonModule,
        MatTableModule,
        MatButtonModule,
        MatIconModule,
        MatCardModule,
        MatChipsModule,
        MatDialogModule,
        MatSnackBarModule,
        MatTooltipModule
    ],
    template: `
        <div class="p-6">
            <mat-card class="shadow-lg">
                <mat-card-header class="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 rounded-t-lg">
                    <mat-card-title class="text-xl font-bold flex items-center gap-2">
                        <mat-icon>event_note</mat-icon>
                        Liste des Rendez-vous
                    </mat-card-title>
                    <div class="flex-grow"></div>
                    <button mat-raised-button color="accent" (click)="openAddDialog()">
                        <mat-icon>add</mat-icon>
                        Nouveau RDV
                    </button>
                </mat-card-header>
                
                <mat-card-content class="p-0">
                    <table mat-table [dataSource]="rendezvousList" class="w-full">
                        
                        <!-- Date Column -->
                        <ng-container matColumnDef="date">
                            <th mat-header-cell *matHeaderCellDef class="font-bold">Date</th>
                            <td mat-cell *matCellDef="let rdv">{{ rdv.date }}</td>
                        </ng-container>
                        
                        <!-- Heure Column -->
                        <ng-container matColumnDef="heure">
                            <th mat-header-cell *matHeaderCellDef class="font-bold">Horaire</th>
                            <td mat-cell *matCellDef="let rdv">{{ rdv.heureDebut }} - {{ rdv.heureFin }}</td>
                        </ng-container>
                        
                        <!-- Client Column -->
                        <ng-container matColumnDef="client">
                            <th mat-header-cell *matHeaderCellDef class="font-bold">Client</th>
                            <td mat-cell *matCellDef="let rdv">{{ rdv.clientName || 'N/A' }}</td>
                        </ng-container>
                        
                        <!-- Statut Column -->
                        <ng-container matColumnDef="statut">
                            <th mat-header-cell *matHeaderCellDef class="font-bold">Statut</th>
                            <td mat-cell *matCellDef="let rdv">
                                <span [class]="getStatutClass(rdv.statut)" class="px-3 py-1 rounded-full text-sm font-medium">
                                    {{ getStatutLabel(rdv.statut) }}
                                </span>
                            </td>
                        </ng-container>
                        
                        <!-- Actions Column -->
                        <ng-container matColumnDef="actions">
                            <th mat-header-cell *matHeaderCellDef class="font-bold">Actions</th>
                            <td mat-cell *matCellDef="let rdv">
                                <button mat-icon-button color="primary" matTooltip="Modifier" (click)="editRendezvous(rdv)">
                                    <mat-icon>edit</mat-icon>
                                </button>
                                <button mat-icon-button color="warn" matTooltip="Annuler" (click)="cancelRendezvous(rdv)" 
                                        [disabled]="rdv.statut === 'ANNULE'">
                                    <mat-icon>cancel</mat-icon>
                                </button>
                                <button mat-icon-button color="warn" matTooltip="Supprimer" (click)="deleteRendezvous(rdv)">
                                    <mat-icon>delete</mat-icon>
                                </button>
                            </td>
                        </ng-container>
                        
                        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                        <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="hover:bg-gray-50"></tr>
                    </table>
                    
                    <div *ngIf="rendezvousList.length === 0" class="p-8 text-center text-gray-500">
                        <mat-icon class="text-6xl text-gray-300">event_busy</mat-icon>
                        <p class="mt-4">Aucun rendez-vous trouvé</p>
                    </div>
                </mat-card-content>
            </mat-card>
        </div>
    `,
    styles: [`
        :host {
            display: block;
        }
        
        mat-card-header {
            display: flex;
            align-items: center;
        }
        
        table {
            width: 100%;
        }
        
        th.mat-header-cell {
            background-color: #f5f5f5;
            padding: 16px;
        }
        
        td.mat-cell {
            padding: 12px 16px;
        }
    `]
})
export class RendezvousListComponent implements OnInit {
    private rendezvousService = inject(RendezvousService);
    private dialog = inject(MatDialog);
    private snackBar = inject(MatSnackBar);

    rendezvousList: RendezVous[] = [];
    displayedColumns = ['date', 'heure', 'client', 'statut', 'actions'];

    ngOnInit() {
        this.loadRendezvous();
    }

    loadRendezvous() {
        this.rendezvousService.getAll().subscribe({
            next: (data) => {
                this.rendezvousList = data;
            },
            error: (err) => {
                console.error('Error loading rendezvous:', err);
                this.snackBar.open('Erreur lors du chargement', 'Fermer', { duration: 3000 });
            }
        });
    }

    openAddDialog() {
        const dialogRef = this.dialog.open(RendezvousDialogComponent, {
            width: '500px',
            data: null
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.rendezvousService.create(result).subscribe({
                    next: () => {
                        this.snackBar.open('Rendez-vous créé avec succès', 'Fermer', { duration: 3000 });
                        this.loadRendezvous();
                    },
                    error: () => {
                        this.snackBar.open('Erreur lors de la création', 'Fermer', { duration: 3000 });
                    }
                });
            }
        });
    }

    editRendezvous(rdv: RendezVous) {
        const dialogRef = this.dialog.open(RendezvousDialogComponent, {
            width: '500px',
            data: rdv
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.rendezvousService.update(rdv.id, result).subscribe({
                    next: () => {
                        this.snackBar.open('Rendez-vous modifié avec succès', 'Fermer', { duration: 3000 });
                        this.loadRendezvous();
                    },
                    error: () => {
                        this.snackBar.open('Erreur lors de la modification', 'Fermer', { duration: 3000 });
                    }
                });
            }
        });
    }

    cancelRendezvous(rdv: RendezVous) {
        if (confirm('Voulez-vous vraiment annuler ce rendez-vous ?')) {
            this.rendezvousService.cancel(rdv.id).subscribe({
                next: () => {
                    this.snackBar.open('Rendez-vous annulé', 'Fermer', { duration: 3000 });
                    this.loadRendezvous();
                },
                error: () => {
                    this.snackBar.open('Erreur lors de l\'annulation', 'Fermer', { duration: 3000 });
                }
            });
        }
    }

    deleteRendezvous(rdv: RendezVous) {
        if (confirm('Voulez-vous vraiment supprimer ce rendez-vous ?')) {
            this.rendezvousService.delete(rdv.id).subscribe({
                next: () => {
                    this.snackBar.open('Rendez-vous supprimé', 'Fermer', { duration: 3000 });
                    this.loadRendezvous();
                },
                error: () => {
                    this.snackBar.open('Erreur lors de la suppression', 'Fermer', { duration: 3000 });
                }
            });
        }
    }

    getStatutClass(statut: string): string {
        switch (statut) {
            case 'VALIDE': return 'bg-green-100 text-green-800';
            case 'EN_ATTENTE': return 'bg-yellow-100 text-yellow-800';
            case 'ANNULE': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    }

    getStatutLabel(statut: string): string {
        switch (statut) {
            case 'VALIDE': return 'Validé';
            case 'EN_ATTENTE': return 'En attente';
            case 'ANNULE': return 'Annulé';
            default: return statut;
        }
    }
}
