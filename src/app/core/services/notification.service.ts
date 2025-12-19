import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
    providedIn: 'root'
})
export class NotificationService {
    private snackBar = inject(MatSnackBar);

    showSuccess(message: string): void {
        this.snackBar.open(message, 'Fermer', {
            duration: 3000,
            panelClass: ['bg-green-500', 'text-white']
        });
    }

    showError(message: string): void {
        this.snackBar.open(message, 'Fermer', {
            duration: 5000,
            panelClass: ['bg-red-500', 'text-white']
        });
    }

    showInfo(message: string): void {
        this.snackBar.open(message, 'OK', {
            duration: 3000
        });
    }
}
