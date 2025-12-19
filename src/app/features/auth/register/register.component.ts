import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { UserRole } from '../../../core/models/user.model';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule, MatCardModule, MatInputModule, MatButtonModule, MatSelectModule, MatIconModule],
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
    private fb = inject(FormBuilder);
    private authService = inject(AuthService);
    private router = inject(Router);
    private notificationService = inject(NotificationService);

    roles = Object.values(UserRole);

    registerForm = this.fb.group({
        nom: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        role: [UserRole.CLIENT, Validators.required]
    });

    onSubmit() {
        if (this.registerForm.valid) {
            const formValue = this.registerForm.value;
            const user: any = {
                nom: formValue.nom,
                email: formValue.email,
                password: formValue.password,
                role: formValue.role
            };

            this.authService.register(user).subscribe({
                next: () => {
                    this.notificationService.showSuccess('Inscription réussie');
                    this.router.navigate(['/auth/login']);
                },
                error: () => {
                    this.notificationService.showError('Échec de l\'inscription');
                }
            });
        }
    }
}
