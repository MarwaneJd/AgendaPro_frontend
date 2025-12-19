import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { User, UserRole } from '../models/user.model';
import { AuthResponse } from '../models/auth-response.model';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/auth`;
    private currentUserSubject = new BehaviorSubject<User | null>(null);
    public currentUser$ = this.currentUserSubject.asObservable();

    constructor() {
        this.loadUserFromStorage();
    }

    login(email: string, password: string): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/login`, { email, password }).pipe(
            tap(response => {
                localStorage.setItem('token', response.token);
                const user: User = {
                    id: response.id,
                    nom: response.nom,
                    email: response.email,
                    role: response.role as UserRole
                };
                localStorage.setItem('user', JSON.stringify(user));
                this.currentUserSubject.next(user);
            })
        );
    }

    register(userData: { nom: string; email: string; password: string; role: string }): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.apiUrl}/register`, userData);
    }

    logout(): void {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        this.currentUserSubject.next(null);
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }

    isAuthenticated(): boolean {
        return !!this.getToken();
    }

    hasRole(role: UserRole): boolean {
        const user = this.currentUserSubject.value;
        return user ? user.role === role : false;
    }

    getCurrentUser(): User | null {
        return this.currentUserSubject.value;
    }

    private loadUserFromStorage(): void {
        const token = this.getToken();
        if (token) {
            try {
                const userStr = localStorage.getItem('user');
                if (userStr) {
                    this.currentUserSubject.next(JSON.parse(userStr));
                }
            } catch (error) {
                console.error('Error loading user from storage', error);
                this.logout();
            }
        }
    }
}

