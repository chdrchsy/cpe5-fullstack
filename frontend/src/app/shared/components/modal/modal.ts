import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="modal-backdrop" *ngIf="isOpen" (click)="closeModal()">
      <div class="modal-surface panel" (click)="$event.stopPropagation()">
        <header class="modal-header">
          <h3>{{ headerTitle }}</h3>
          <button class="close-btn" (click)="closeModal()">&times;</button>
        </header>
        
        <main class="modal-content">
          <ng-content></ng-content>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(3, 7, 18, 0.85);
      backdrop-filter: blur(6px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2000;
      animation: fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .modal-surface {
      background: #071522;
      border: 1px solid rgba(122, 190, 255, 0.2);
      box-shadow: 0 18px 55px rgba(0, 0, 0, 0.5), 0 0 30px rgba(0, 157, 255, 0.15);
      border-radius: 14px;
      width: 100%;
      max-width: 500px;
      padding: 24px;
      transform: scale(1);
      animation: scaleUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);

      .modal-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 20px;
        border-bottom: 1px solid rgba(122, 190, 255, 0.1);
        padding-bottom: 12px;

        h3 {
          margin: 0;
          font-size: 18px;
          color: #00f5d4; // Cyan accent header
          letter-spacing: 0.5px;
        }

        .close-btn {
          background: none;
          border: none;
          color: #9aa8ba;
          font-size: 26px;
          cursor: pointer;
          line-height: 1;
          padding: 0;
          transition: color 0.2s;

          &:hover {
            color: #ff3b45;
          }
        }
      }
    }

    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes scaleUp { from { transform: scale(0.92); opacity: 0; } to { transform: scale(1); opacity: 1; } }
  `]
})
export class ModalComponent {
  @Input() isOpen: boolean = false;
  @Input() headerTitle: string = 'System Action';
  @Output() closed = new EventEmitter<void>();

  closeModal(): void {
    this.isOpen = false;
    this.closed.emit();
  }
}