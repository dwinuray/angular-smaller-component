import { Component, OnDestroy, OnInit, inject, DestroyRef, signal, effect } from '@angular/core';

@Component({
  selector: 'app-server-status',
  imports: [],
  templateUrl: './server-status.html',
  styleUrl: './server-status.css',
})
export class ServerStatus implements OnInit{
  currentStatus =  signal<'online' | 'offline' | 'unknown'>("online");
  private destroyRef = inject(DestroyRef);

  constructor() {
    effect(() => {
      console.log("constructor", this.currentStatus());
    });
  }

  ngOnInit() {
    console.log("Okee");
    const interval = setInterval(() => {
      const rdn = Math.random();
      if ( rdn < 0.5 ) {
        this.currentStatus.set("online");
      } else if ( rdn < 0.9 ) {
        this.currentStatus.set("offline");
      } else {
        this.currentStatus.set("unknown");
      }
    }, 5000);

    this.destroyRef.onDestroy(() => {
      clearInterval(interval);
    });
  }


  // ngOnDestroy(): void {
  //   clearTimeout(this.interval);
  // }
}
