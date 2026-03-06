import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'app-scan-box',
  imports: [],
  templateUrl: './scan-box.html',
  styleUrl: './scan-box.scss',
})
export class ScanBox {

  @ViewChild('modalInput') modalInput!: ElementRef;

  @Output() closed = new EventEmitter<void>();

  ngAfterViewInit() {

    this.modalInput.nativeElement.focus()

    // Garantiza que el input reciba foco cuando el modal se renderice
    //setTimeout(() => this.modalInput.nativeElement.focus());
  }

  close() {
    this.closed.emit();
  }

}
