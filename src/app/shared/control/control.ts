import { Component, ElementRef, HostBinding, HostListener, inject, input, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-control',
  imports: [],
  templateUrl: './control.html',
  styleUrl: './control.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    '(click)': 'onClickA()'
  }
})
export class Control {

  // @HostBinding('class') className = 'control';
  // @HostListener('click') aw() {

  //   console.log("Hello ini klik dari hostlinerer");
  // }
  label = input.required<string>();
  private el = inject(ElementRef);

  onClickA() {
    console.log("Yey", this.el);
  }
}

