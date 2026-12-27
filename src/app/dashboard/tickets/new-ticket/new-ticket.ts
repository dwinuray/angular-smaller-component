import { AfterViewInit, Component, ElementRef, EventEmitter, OnInit, output, Output, viewChild, ViewChild } from '@angular/core';
import { Button } from '../../../shared/button/button';
import { Control } from '../../../shared/control/control';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-ticket',
  imports: [Button, Control, FormsModule],
  templateUrl: './new-ticket.html',
  styleUrl: './new-ticket.css',
})
export class NewTicket implements OnInit, AfterViewInit {
  // @ViewChild("form") form?: ElementRef<HTMLFormElement>;

  private form = viewChild.required<ElementRef<HTMLFormElement>>("form");
  // @Output() add = new EventEmitter<{title: string; text: string}>();

  // with non signal props 
  enteredTitle = '';
  enteredText = '';
  add = output<{ title: string; text: string }>();

  ngOnInit(): void {
    // console.log("ON INIT"); 
    // console.log(this.form()?.nativeElement);
  }
  ngAfterViewInit(): void {
    // console.log("AFTER VIEW INIT");  
    // console.log(this.form()?.nativeElement);
  }

  onSubmit() {
    // this.add.emit({title: titleElement, text: textElement});

    // non signal props 
    this.add.emit({title: this.enteredTitle, text: this.enteredText});
    this.enteredTitle = "";
    this.enteredText = "";
    // this.form().nativeElement.reset();
  }
}
