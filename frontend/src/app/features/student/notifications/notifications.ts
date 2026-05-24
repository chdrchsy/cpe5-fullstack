import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notifications-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications.html',
  styleUrls: ['./notifications.scss']
})
export class NotificationsComponent {
  alerts = [
    { text: 'LSPU Campus Advisory: Midterm Assessment records schedule tracking interface is live.', date: 'May 23, 2026' }
  ];
}