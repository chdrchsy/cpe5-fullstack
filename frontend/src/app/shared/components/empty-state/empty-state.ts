import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="empty-state">
      <div class="empty-icon">{{ icon }}</div>
      <h3>{{ title }}</h3>
      <p>{{ message }}</p>
    </div>
  `,
  styles: [`
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 40px 20px;
      background: rgba(7, 21, 34, 0.4);
      border: 1px dashed rgba(122, 190, 255, 0.15);
      border-radius: 12px;
      margin: 16px 0;

      .empty-icon {
        font-size: 42px;
        margin-bottom: 12px;
        filter: drop-shadow(0 0 8px rgba(0, 245, 212, 0.4));
      }

      h3 {
        font-size: 18px;
        font-weight: 600;
        margin: 0 0 6px 0;
        color: #ecf3ff;
      }

      p {
        font-size: 14px;
        margin: 0;
        color: #9aa8ba;
        max-width: 320px;
        line-height: 1.4;
      }
    }
  `]
})
export class EmptyStateComponent {
  @Input() icon: string = '📄';
  @Input() title: string = 'No Data Available';
  @Input() message: string = 'There are no items to display at this time.';
}