import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { ScanBox } from '../modals/scan-box/scan-box';

interface Level {
  noParte: string;
  level: number;
  completo: boolean;
  sobrante: number;
  labels: { id: number; type: string; quantity: number }[];
}

@Component({
  selector: 'app-prueba-scan',
  imports: [CardModule, InputTextModule, FormsModule, ScanBox],
  templateUrl: './prueba-scan.html',
  styleUrl: './prueba-scan.scss',
})
export class PruebaScan {
  level1: Level = {
    noParte: '32434234',
    level: 1,
    completo: true,
    sobrante: 0,
    labels: [{ id: 1, type: 'Prod', quantity: 50 }],
  };

  level1C: Level = {
    noParte: '32434234',
    level: 1,
    completo: true,
    sobrante: 10,
    labels: [{ id: 2, type: 'Caja', quantity: 10 }],
  };

  level1P: Level = {
    noParte: '32434234',
    level: 1,
    completo: true,
    sobrante: 10,
    labels: [{ id: 3, type: 'Pallet', quantity: 10 }],
  };

  level2: Level = {
    noParte: '32434234',
    level: 2,
    completo: true,
    sobrante: 10,
    labels: [
      { id: 3, type: 'Pallet', quantity: 1 },
      { id: 2, type: 'Caja', quantity: 10 },
    ],
  };

  level2PB: Level = {
    noParte: '32434234',
    level: 2,
    completo: true,
    sobrante: 10,
    labels: [
      { id: 1, type: 'Product', quantity: 1 },
      { id: 2, type: 'Caja', quantity: 10 },
    ],
  };

  level2PP: Level = {
    noParte: '32434234',
    level: 2,
    completo: true,
    sobrante: 10,
    labels: [
      { id: 3, type: 'Pallet', quantity: 1 },
      { id: 1, type: 'Producto', quantity: 10 },
    ],
  };

  level3: Level = {
    noParte: '32434234',
    level: 3,
    completo: true,
    sobrante: 0,
    labels: [
      { id: 3, type: 'Pallet', quantity: 1 },
      { id: 1, type: 'Producto', quantity: 100 },
      { id: 2, type: 'Caja', quantity: 10 },
    ],
  };

  hasProd: boolean = false;
  hasBox: boolean = false;
  hasPallet: boolean = false;
  labels: { id: number; type: string; quantity: number }[] = [];
  level: any;
  PiecesScanned: number = 0;
  totalPieces: number = 0;
  totalbox: number = 0;
  flujoActual: any;
  tag: string = '';
  showModal: boolean = false;

  @ViewChild('inputScann') myInput!: ElementRef;

  ngOnInit() {
    this.flujoActual = this.level3;
    this.labels = [...this.flujoActual.labels].sort((a, b) => a.id - b.id);
    this.PiecesScanned = this.flujoActual.sobrante;
    this.totalPieces = Math.max(...this.labels.map((label) => label.quantity));

    switch (this.flujoActual.level) {
      case 1:
        if (this.labels[0].id == 1) {
          this.hasProd = true;
        } else {
          this.hasBox = true;
          this.totalbox = this.labels[0].quantity;
        }
        break;
      case 2:
        if (this.labels[0].id == 1 && this.labels[1].id == 2) {
          this.hasProd = true;
          this.hasBox = true;
          this.totalbox = this.labels[0].quantity;
        }
        if (this.labels[0].id == 1 && this.labels[1].id == 3) {
          this.hasProd = true;
          this.hasPallet = true;
        }
        if (this.labels[0].id == 2 && this.labels[1].id == 3) {
          this.hasBox = true;
          this.hasPallet = true;
          this.totalbox = this.labels[1].quantity;
        }
        break;
      case 3:
        this.hasProd = true;
        this.hasBox = true;
        this.hasPallet = true;
        this.totalbox = this.labels[1].quantity;
    }
    console.log(this.PiecesScanned);
    console.log('Producto: ', this.hasProd);
    console.log('Caja: ', this.hasBox);
    console.log('Pallet: ', this.hasPallet);
    console.log(this.labels);
    console.log('Total pieces: ', this.totalPieces);
  }

  ngAfterViewInit() {
    this.myInput.nativeElement.focus();
  }

  scannInput(tag: string) {
    if (this.hasProd) {
      console.log("Ecsaneo prod")
      this.PiecesScanned++;

      if (this.hasBox) {
        if (this.PiecesScanned % this.totalbox == 0) {
          this.showModal = true;
          console.log('Escaneo box');
        }
      }
      if (this.hasPallet && (this.PiecesScanned == this.totalPieces)) {
        console.log('Escaneo pall');
      }
    }
  }
  cerrarModal(){
    this.showModal = false;
  }
}
