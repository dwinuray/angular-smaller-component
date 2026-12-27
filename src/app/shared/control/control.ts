import { afterEveryRender, afterNextRender, Component, contentChild, ContentChild, ElementRef, HostBinding, HostListener, inject, input, Input, ViewEncapsulation } from '@angular/core';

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

  // old angular
  // @ContentChild("input") private control?: ElementRef<HTMLInputElement | HTMLTextAreaElement>;

  // angular 17 or higher
  private control = contentChild<ElementRef<HTMLInputElement | HTMLTextAreaElement>>('input');


  constructor() {
    afterEveryRender(() => {
      console.log("After every render");
    });
    afterNextRender(() => {
      console.log("After next render");
    });
  }

  onClickA() {
    // console.log("Yey", this.el);
    console.log("clicked", this.control());
  }
}

