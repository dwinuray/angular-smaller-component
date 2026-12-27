import { Component, input, output, signal } from '@angular/core';
import { TicketModel } from '../tickets.model';

@Component({
  selector: 'app-ticket',
  imports: [],
  templateUrl: './ticket.html',
  styleUrl: './ticket.css',
})
export class Ticket {
  // @Input({})
  ticket  = input.required<TicketModel>({alias: 'data'});
  close = output({alias: 'closeTicket'});
  detailsVisible = signal(false);

  onToggleDetails() {
    // this.detailsVisible.set(!this.detailsVisible());
    this.detailsVisible.update((wasVisible) => !wasVisible);
  }

  onMarkAsCompleted() {
    this.close.emit();
  }
}
