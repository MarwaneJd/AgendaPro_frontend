import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Client } from '../../../core/models/client.model';

@Component({
    selector: 'app-client-dialog',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule
    ],
    template: `
        <div class="p-6">
            <h2 mat-dialog-title class="text-xl font-bold text-gray-900 mb-4">
                {{ data ? 'Modifier le client' : 'Nouveau client' }}
            </h2>
            
            <mat-dialog-content>
                <form [formGroup]="clientForm" class="flex flex-col gap-4">
                    <mat-form-field appearance="outline">
                        <mat-label>Nom complet</mat-label>
                        <mat-icon matPrefix>person</mat-icon>
                        <input matInput formControlName="nom" placeholder="Nom du client">
                        <mat-error *ngIf="clientForm.get('nom')?.hasError('required')">Nom requis</mat-error>
                    </mat-form-field>
                    
                    <mat-form-field appearance="outline">
                        <mat-label>Téléphone</mat-label>
                        <mat-icon matPrefix>phone</mat-icon>
                        <input matInput formControlName="telephone" placeholder="+33 6 00 00 00 00">
                    </mat-form-field>
                    
                    <mat-form-field appearance="outline">
                        <mat-label>Email</mat-label>
                        <mat-icon matPrefix>email</mat-icon>
                        <input matInput formControlName="email" type="email" placeholder="client@email.com">
                    </mat-form-field>
                    
                    <mat-form-field appearance="outline">
                        <mat-label>Notes / Informations</mat-label>
                        <mat-icon matPrefix>notes</mat-icon>
                        <textarea matInput formControlName="informations" rows="3" placeholder="Informations supplémentaires..."></textarea>
                    </mat-form-field>
                </form>
            </mat-dialog-content>
            
            <mat-dialog-actions align="end" class="mt-4 gap-3">
                <button mat-stroked-button (click)="onCancel()">Annuler</button>
                <button mat-raised-button color="primary" (click)="onSave()" [disabled]="clientForm.invalid">
                    <mat-icon>save</mat-icon>
                    {{ data ? 'Modifier' : 'Créer' }}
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
export class ClientDialogComponent {
    private fb = inject(FormBuilder);

    clientForm = this.fb.group({
        nom: ['', Validators.required],
        telephone: [''],
        email: ['', Validators.email],
        informations: ['']
    });

    constructor(
        public dialogRef: MatDialogRef<ClientDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: Client | null
    ) {
        if (data) {
            this.clientForm.patchValue({
                nom: data.nom,
                telephone: data.telephone || '',
                email: data.email || '',
                informations: data.informations || ''
            });
        }
    }

    onCancel() {
        this.dialogRef.close();
    }

    onSave() {
        if (this.clientForm.valid) {
            const clientData = {
                ...this.data,
                ...this.clientForm.value
            };
            this.dialogRef.close(clientData);
        }
    }
}
