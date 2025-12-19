import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
// import SimplePeer from 'simple-peer'; // Commented out due to build issues with Angular 17+ and Node polyfills

@Injectable({
    providedIn: 'root'
})
export class WebrtcService {
    // private peer: SimplePeer.Instance | null = null;
    private peer: any = null;
    public onSignal = new Subject<any>();
    public onStream = new Subject<MediaStream>();
    public onConnect = new Subject<void>();
    public onData = new Subject<any>();

    constructor() { }

    initPeer(initiator: boolean, stream: MediaStream): void {
        console.warn('WebRTC (SimplePeer) is disabled in this build due to polyfill issues.');
        /*
        this.peer = new SimplePeer({
            initiator: initiator,
            trickle: false,
            stream: stream
        });

        this.peer.on('signal', (data) => {
            this.onSignal.next(data);
        });

        this.peer.on('stream', (stream) => {
            this.onStream.next(stream);
        });

        this.peer.on('connect', () => {
            this.onConnect.next();
        });

        this.peer.on('data', (data) => {
            this.onData.next(data);
        });
        */
    }

    signal(data: any): void {
        if (this.peer) {
            this.peer.signal(data);
        }
    }

    destroy(): void {
        if (this.peer) {
            this.peer.destroy();
            this.peer = null;
        }
    }
}
