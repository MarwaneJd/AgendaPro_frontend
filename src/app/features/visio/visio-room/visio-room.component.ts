import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { RouterModule } from '@angular/router';
import { WebrtcService } from '../../../core/services/webrtc.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
    selector: 'app-visio-room',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule, MatCardModule, RouterModule],
    templateUrl: './visio-room.component.html',
    styleUrls: ['./visio-room.component.scss']
})
export class VisioRoomComponent implements OnInit {
    @ViewChild('localVideo') localVideo!: ElementRef<HTMLVideoElement>;
    @ViewChild('remoteVideo') remoteVideo!: ElementRef<HTMLVideoElement>;

    webrtcService = inject(WebrtcService);
    notificationService = inject(NotificationService);

    isInitiator = false; // Should be determined by route params or logic
    isConnected = false;

    ngOnInit() {
        this.startLocalStream();

        this.webrtcService.onStream.subscribe(stream => {
            if (this.remoteVideo) {
                this.remoteVideo.nativeElement.srcObject = stream;
            }
        });

        this.webrtcService.onConnect.subscribe(() => {
            this.isConnected = true;
            this.notificationService.showSuccess('Connecté au pair');
        });
    }

    async startLocalStream() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            if (this.localVideo) {
                this.localVideo.nativeElement.srcObject = stream;
            }
            // Initialize peer after getting stream
            // For demo, we might need a button to start as initiator or joiner
        } catch (err) {
            this.notificationService.showError('Impossible d\'accéder à la caméra/micro');
            console.error(err);
        }
    }

    startCall() {
        this.isInitiator = true;
        // In real app, pass stream from localVideo
        const stream = this.localVideo.nativeElement.srcObject as MediaStream;
        this.webrtcService.initPeer(true, stream);

        // Mock signaling: in real app, send this data to backend
        this.webrtcService.onSignal.subscribe(data => {
            console.log('SIGNAL DATA (send to remote):', JSON.stringify(data));
            // For demo: copy-paste this to the other client
            // alert('Copy signaling data from console');
        });
    }

    joinCall() {
        const stream = this.localVideo.nativeElement.srcObject as MediaStream;
        this.webrtcService.initPeer(false, stream);

        this.webrtcService.onSignal.subscribe(data => {
            console.log('SIGNAL DATA (send to initiator):', JSON.stringify(data));
        });
    }

    // Helper to paste signal data manually for demo without backend signaling
    manualSignal(dataStr: string) {
        try {
            const data = JSON.parse(dataStr);
            this.webrtcService.signal(data);
        } catch (e) {
            console.error('Invalid signal data');
        }
    }
}
