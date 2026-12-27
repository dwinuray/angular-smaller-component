import { Component } from '@angular/core';
import { NewTicket } from './new-ticket/new-ticket';
import { TicketModel } from './tickets.model';
import { Ticket } from './ticket/ticket';

@Component({
  selector: 'app-tickets',
  imports: [NewTicket, Ticket],
  templateUrl: './tickets.html',
  styleUrl: './tickets.css',
})
export class Tickets {
  tickets: TicketModel[] = [];

  onAdd(TicketData: {title: string; text: string}) {
    console.log("ticket data", TicketData);

    const ticket: TicketModel = {
      title: TicketData.title,
      request: TicketData.text,
      id: Math.random().toString(),
      status: 'open'
    };

    this.tickets.push(ticket);
  }


  onCloseTicket(id: string) {
    this.tickets = this.tickets.map((ticket) => {
      if (ticket.id === id) {
        return {...ticket, status: 'closed'}
      }
      return ticket;
    });
  }
}
