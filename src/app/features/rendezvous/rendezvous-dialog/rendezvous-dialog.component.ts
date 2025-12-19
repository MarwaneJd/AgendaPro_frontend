import { Component, Inject, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ClientService } from '../../../core/services/client.service';
import { Client } from '../../../core/models/client.model';

export interface RendezvousDialogData {
    id?: number;
    date?: string;
    heureDebut?: string;
    heureFin?: string;
    clientId?: number;
    statut?: string;
    notes?: string;
}

@Component({
    selector: 'app-rendezvous-dialog',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatSelectModule,
        MatDatepickerModule,
        MatNativeDateModule
    ],
    template: `
        <div class="p-6">
            <h2 mat-dialog-title class="text-xl font-bold text-gray-900 mb-4">
                {{ data?.id ? 'Modifier le rendez-vous' : 'Nouveau rendez-vous' }}
            </h2>
            
            <mat-dialog-content>
                <form [formGroup]="rdvForm" class="flex flex-col gap-4">
                    <mat-form-field appearance="outline">
                        <mat-label>Client</mat-label>
                        <mat-icon matPrefix>person</mat-icon>
                        <mat-select formControlName="clientId">
                            <mat-option *ngFor="let client of clients" [value]="client.id">
                                {{ client.nom }}
                            </mat-option>
                        </mat-select>
                        <mat-error *ngIf="rdvForm.get('clientId')?.hasError('required')">Client requis</mat-error>
                    </mat-form-field>
                    
                    <mat-form-field appearance="outline">
                        <mat-label>Date</mat-label>
                        <mat-icon matPrefix>calendar_today</mat-icon>
                        <input matInput [matDatepicker]="picker" formControlName="date">
                        <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
                        <mat-datepicker #picker></mat-datepicker>
                        <mat-error *ngIf="rdvForm.get('date')?.hasError('required')">Date requise</mat-error>
                    </mat-form-field>
                    
                    <div class="grid grid-cols-2 gap-4">
                        <mat-form-field appearance="outline">
                            <mat-label>Heure début</mat-label>
                            <mat-icon matPrefix>schedule</mat-icon>
                            <input matInput type="time" formControlName="heureDebut">
                            <mat-error *ngIf="rdvForm.get('heureDebut')?.hasError('required')">Heure requise</mat-error>
                        </mat-form-field>
                        
                        <mat-form-field appearance="outline">
                            <mat-label>Heure fin</mat-label>
                            <mat-icon matPrefix>schedule</mat-icon>
                            <input matInput type="time" formControlName="heureFin">
                            <mat-error *ngIf="rdvForm.get('heureFin')?.hasError('required')">Heure requise</mat-error>
                        </mat-form-field>
                    </div>
                    
                    <mat-form-field appearance="outline">
                        <mat-label>Statut</mat-label>
                        <mat-icon matPrefix>flag</mat-icon>
                        <mat-select formControlName="statut">
                            <mat-option value="EN_ATTENTE">En attente</mat-option>
                            <mat-option value="VALIDE">Validé</mat-option>
                            <mat-option value="ANNULE">Annulé</mat-option>
                        </mat-select>
                    </mat-form-field>
                    
                    <mat-form-field appearance="outline">
                        <mat-label>Notes</mat-label>
                        <mat-icon matPrefix>notes</mat-icon>
                        <textarea matInput formControlName="notes" rows="3" placeholder="Notes supplémentaires..."></textarea>
                    </mat-form-field>
                </form>
            </mat-dialog-content>
            
            <mat-dialog-actions align="end" class="mt-4 gap-3">
                <button mat-stroked-button (click)="onCancel()">Annuler</button>
                <button mat-raised-button color="primary" (click)="onSave()" [disabled]="rdvForm.invalid">
                    <mat-icon>save</mat-icon>
                    {{ data?.id ? 'Modifier' : 'Créer' }}
                </button>
            </mat-dialog-actions>
        </div>
    `,
    styles: [`
        :host {
            display: block;
        }
        
        mat-dialog-content {
            max-height: 60vh;
            overflow-y: auto;
        }
    `]
})
export class RendezvousDialogComponent implements OnInit {
    private fb = inject(FormBuilder);
    private clientService = inject(ClientService);

    clients: Client[] = [];

    rdvForm = this.fb.group({
        clientId: [null as number | null, Validators.required],
        date: [null as Date | null, Validators.required],
        heureDebut: ['09:00', Validators.required],
        heureFin: ['10:00', Validators.required],
        statut: ['EN_ATTENTE'],
        notes: ['']
    });

    constructor(
        public dialogRef: MatDialogRef<RendezvousDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: RendezvousDialogData | null
    ) {
        if (data) {
            this.rdvForm.patchValue({
                clientId: data.clientId || null,
                date: data.date ? new Date(data.date) : null,
                heureDebut: data.heureDebut || '09:00',
                heureFin: data.heureFin || '10:00',
                statut: data.statut || 'EN_ATTENTE',
                notes: data.notes || ''
            });
        }
    }

    ngOnInit() {
        this.clientService.getAll().subscribe(clients => {
            this.clients = clients;
        });
    }

    onCancel() {
        this.dialogRef.close();
    }

    onSave() {
        if (this.rdvForm.valid) {
            const formValue = this.rdvForm.value;
            const date = formValue.date as Date;

            // Format date as YYYY-MM-DD using local date (not UTC to avoid timezone shift)
            let dateStr: string | null = null;
            if (date) {
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const day = String(date.getDate()).padStart(2, '0');
                dateStr = `${year}-${month}-${day}`;
            }

            const rdvData = {
                ...this.data,
                clientId: formValue.clientId,
                date: dateStr,
                heureDebut: formValue.heureDebut,
                heureFin: formValue.heureFin,
                statut: formValue.statut,
                notes: formValue.notes
            };
            this.dialogRef.close(rdvData);
        }
    }
}
