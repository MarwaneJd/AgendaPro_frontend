import { Component, inject, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ChatService, ChatMessage } from '../../core/services/chat.service';
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
    selector: 'app-chatbot',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MatButtonModule,
        MatIconModule,
        MatInputModule,
        MatFormFieldModule,
        MatProgressSpinnerModule
    ],
    animations: [
        trigger('slideIn', [
            transition(':enter', [
                style({ opacity: 0, transform: 'translateY(20px) scale(0.95)' }),
                animate('200ms ease-out', style({ opacity: 1, transform: 'translateY(0) scale(1)' }))
            ]),
            transition(':leave', [
                animate('150ms ease-in', style({ opacity: 0, transform: 'translateY(20px) scale(0.95)' }))
            ])
        ])
    ],
    template: `
        <!-- Floating Chat Button -->
        <button 
            *ngIf="!isOpen" 
            class="chat-fab" 
            (click)="toggleChat()"
            matTooltip="Assistant de réservation">
            <mat-icon>smart_toy</mat-icon>
        </button>

        <!-- Chat Window -->
        <div *ngIf="isOpen" class="chat-window" @slideIn>
            <!-- Header -->
            <div class="chat-header">
                <div class="header-info">
                    <div class="bot-avatar">
                        <mat-icon>smart_toy</mat-icon>
                    </div>
                    <div>
                        <h3>Assistant AgendaPro</h3>
                        <span class="status">En ligne</span>
                    </div>
                </div>
                <button mat-icon-button (click)="toggleChat()">
                    <mat-icon>close</mat-icon>
                </button>
            </div>

            <!-- Messages -->
            <div class="chat-messages" #messagesContainer>
                <div *ngFor="let msg of messages" 
                     class="message" 
                     [class.user]="msg.role === 'user'"
                     [class.assistant]="msg.role === 'assistant'">
                    <div class="message-content" [innerHTML]="formatMessage(msg.content)"></div>
                </div>
                
                <div *ngIf="isLoading" class="message assistant">
                    <div class="message-content loading">
                        <mat-spinner diameter="20"></mat-spinner>
                        <span>En train de réfléchir...</span>
                    </div>
                </div>
            </div>

            <!-- Input -->
            <div class="chat-input">
                <input 
                    type="text" 
                    [(ngModel)]="userInput" 
                    (keydown.enter)="sendMessage()"
                    placeholder="Réservez un RDV, posez une question..."
                    [disabled]="isLoading">
                <button mat-icon-button color="primary" (click)="sendMessage()" [disabled]="isLoading || !userInput.trim()">
                    <mat-icon>send</mat-icon>
                </button>
            </div>
        </div>
    `,
    styles: [`
        :host {
            position: fixed;
            bottom: 24px;
            right: 24px;
            z-index: 1000;
        }

        .chat-fab {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);
            transition: all 0.3s ease;

            mat-icon {
                color: white;
                font-size: 28px;
                width: 28px;
                height: 28px;
            }

            &:hover {
                transform: scale(1.1);
                box-shadow: 0 6px 30px rgba(99, 102, 241, 0.5);
            }
        }

        .chat-window {
            width: 380px;
            height: 550px;
            background: white;
            border-radius: 20px;
            box-shadow: 0 10px 50px rgba(0, 0, 0, 0.15);
            display: flex;
            flex-direction: column;
            overflow: hidden;
        }

        .chat-header {
            background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
            padding: 16px 20px;
            display: flex;
            align-items: center;
            justify-content: space-between;

            .header-info {
                display: flex;
                align-items: center;
                gap: 12px;
            }

            .bot-avatar {
                width: 40px;
                height: 40px;
                background: rgba(255, 255, 255, 0.2);
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;

                mat-icon {
                    color: white;
                }
            }

            h3 {
                margin: 0;
                font-size: 16px;
                font-weight: 600;
                color: white;
            }

            .status {
                font-size: 12px;
                color: rgba(255, 255, 255, 0.8);
            }

            button {
                color: white;
            }
        }

        .chat-messages {
            flex: 1;
            overflow-y: auto;
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 12px;
            background: #f8fafc;
        }

        .message {
            max-width: 85%;
            
            &.user {
                align-self: flex-end;
                
                .message-content {
                    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
                    color: white;
                    border-radius: 16px 16px 4px 16px;
                }
            }

            &.assistant {
                align-self: flex-start;
                
                .message-content {
                    background: white;
                    color: #1e293b;
                    border-radius: 16px 16px 16px 4px;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
                }
            }
        }

        .message-content {
            padding: 12px 16px;
            font-size: 14px;
            line-height: 1.5;
            white-space: pre-wrap;

            &.loading {
                display: flex;
                align-items: center;
                gap: 10px;
                color: #64748b;
            }

            :deep(strong) {
                font-weight: 600;
            }
        }

        .chat-input {
            padding: 16px;
            background: white;
            border-top: 1px solid #e2e8f0;
            display: flex;
            gap: 12px;

            input {
                flex: 1;
                border: 1px solid #e2e8f0;
                border-radius: 12px;
                padding: 12px 16px;
                font-size: 14px;
                outline: none;
                transition: border-color 0.2s;

                &:focus {
                    border-color: #6366f1;
                }

                &::placeholder {
                    color: #94a3b8;
                }
            }
        }

        @media (max-width: 480px) {
            :host {
                bottom: 16px;
                right: 16px;
            }

            .chat-window {
                width: calc(100vw - 32px);
                height: calc(100vh - 100px);
            }
        }
    `]
})
export class ChatbotComponent {
    private chatService = inject(ChatService);
    @ViewChild('messagesContainer') messagesContainer!: ElementRef;

    isOpen = false;
    isLoading = false;
    userInput = '';
    messages: ChatMessage[] = [
        {
            role: 'assistant',
            content: '👋 Bonjour ! Je suis votre assistant AgendaPro.\n\nJe peux vous aider à réserver des rendez-vous. Dites-moi par exemple :\n- "Je veux réserver un RDV demain à 14h"\n- "Planifie un rendez-vous avec [client] le 25 décembre"'
        }
    ];

    toggleChat() {
        this.isOpen = !this.isOpen;
    }

    sendMessage() {
        if (!this.userInput.trim() || this.isLoading) return;

        const userMessage = this.userInput.trim();
        this.messages.push({ role: 'user', content: userMessage });
        this.userInput = '';
        this.isLoading = true;
        this.scrollToBottom();

        // Build history (exclude the greeting message)
        const history = this.messages.slice(1).map(m => ({
            role: m.role,
            content: m.content
        }));

        this.chatService.sendMessage(userMessage, history).subscribe({
            next: (response) => {
                this.messages.push({ role: 'assistant', content: response.message });
                this.isLoading = false;
                this.scrollToBottom();
            },
            error: (err) => {
                console.error('Chat error:', err);
                this.messages.push({
                    role: 'assistant',
                    content: '❌ Désolé, une erreur s\'est produite. Veuillez réessayer.'
                });
                this.isLoading = false;
                this.scrollToBottom();
            }
        });
    }

    formatMessage(content: string): string {
        // Convert markdown-like bold to HTML
        return content
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');
    }

    private scrollToBottom() {
        setTimeout(() => {
            if (this.messagesContainer) {
                this.messagesContainer.nativeElement.scrollTop =
                    this.messagesContainer.nativeElement.scrollHeight;
            }
        }, 100);
    }
}
