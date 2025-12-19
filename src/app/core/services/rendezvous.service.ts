import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RendezVous } from '../models/rendez-vous.model';

@Injectable({
    providedIn: 'root'
})
export class RendezvousService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/rendezvous`;

    getAll(): Observable<RendezVous[]> {
        return this.http.get<RendezVous[]>(this.apiUrl);
    }

    getById(id: number): Observable<RendezVous> {
        return this.http.get<RendezVous>(`${this.apiUrl}/${id}`);
    }

    create(rdv: RendezVous): Observable<RendezVous> {
        return this.http.post<RendezVous>(`${this.apiUrl}/planifier`, rdv);
    }

    update(id: number, rdv: RendezVous): Observable<RendezVous> {
        return this.http.put<RendezVous>(`${this.apiUrl}/${id}`, rdv);
    }

    cancel(id: number): Observable<RendezVous> {
        return this.http.post<RendezVous>(`${this.apiUrl}/${id}/annuler`, {});
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    assignProfessional(rendezvousId: number, professionnelId: number): Observable<void> {
        return this.http.post<void>(`${this.apiUrl}/${rendezvousId}/associer-professionnel/${professionnelId}`, {});
    }
}

