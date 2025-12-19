import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CalendarOptions, EventClickArg } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RendezvousService } from '../../../core/services/rendezvous.service';
import { NotificationService } from '../../../core/services/notification.service';
import { RouterModule } from '@angular/router';
import { RendezvousDialogComponent } from '../rendezvous-dialog/rendezvous-dialog.component';

@Component({
    selector: 'app-calendar',
    standalone: true,
    imports: [CommonModule, FullCalendarModule, MatCardModule, MatButtonModule, MatIconModule, RouterModule, MatDialogModule],
    templateUrl: './calendar.component.html',
    styleUrls: ['./calendar.component.scss']
})
export class CalendarComponent implements OnInit {
    private rendezvousService = inject(RendezvousService);
    private notificationService = inject(NotificationService);
    private dialog = inject(MatDialog);

    calendarOptions: CalendarOptions = {
        initialView: 'dayGridMonth',
        plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
        headerToolbar: {
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
        },
        editable: true,
        selectable: true,
        events: [],
        eventClick: this.handleEventClick.bind(this),
        dateClick: this.handleDateClick.bind(this)
    };

    ngOnInit() {
        this.loadEvents();
    }

    loadEvents() {
        this.rendezvousService.getAll().subscribe(rdvs => {
            this.calendarOptions.events = rdvs.map(r => ({
                id: r.id.toString(),
                title: `${r.clientName} (${r.statut})`,
                start: `${r.date}T${r.heureDebut}`,
                end: `${r.date}T${r.heureFin}`,
                color: r.statut === 'VALIDE' ? '#4f46e5' : (r.statut === 'ANNULE' ? '#f43f5e' : '#eab308')
            }));
        });
    }

    handleEventClick(arg: EventClickArg) {
        this.notificationService.showInfo(`Rendez-vous avec ${arg.event.title}`);
    }

    handleDateClick(arg: any) {
        this.openAddDialog(arg.dateStr);
    }

    openAddDialog(selectedDate?: string) {
        const dialogRef = this.dialog.open(RendezvousDialogComponent, {
            width: '500px',
            data: selectedDate ? { date: selectedDate } : null
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.rendezvousService.create(result).subscribe({
                    next: () => {
                        this.notificationService.showSuccess('Rendez-vous créé avec succès');
                        this.loadEvents();
                    },
                    error: () => {
                        this.notificationService.showError('Erreur lors de la création du rendez-vous');
                    }
                });
            }
        });
    }
}

