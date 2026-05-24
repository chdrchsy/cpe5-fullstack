import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="nav-badge" *ngIf="count > 0" [class.alert]="count > 5">
      {{ count }}
    </span>
  `,
  styles: [`
    .nav-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 20px;
      height: 20px;
      padding: 0 6px;
      font-size: 11px;
      font-weight: 700;
      color: #050b15;
      background: #00f5d4; // Cyber Cyan
      border-radius: 10px;
      margin-left: auto;
      box-shadow: 0 0 10px rgba(0, 245, 212, 0.6);
      transition: all 0.3s ease;

      &.alert {
        background: #ff3b45; // Neon Red for higher alerts
        color: #ecf3ff;
        box-shadow: 0 0 10px rgba(255, 59, 69, 0.8);
      }
    }
  `]
})
export class NavBadgeComponent {
  @Input() count: number = 0;
}