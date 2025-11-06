import { Component } from '@angular/core';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonItem, 
  IonInput, 
  IonLabel, 
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonList
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonButton, 
    IonLabel, 
    IonInput, 
    IonItem, 
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonList,
    FormsModule, 
    CommonModule
  ],
})
export class HomePage {
  nombreNuevo: string = '';
  listaNombres: string[] = [];
  
  constructor(public navCtrl: NavController) {}
  
  agregarNombre() {
    if (this.nombreNuevo.trim() !== '') {
      this.listaNombres.push(this.nombreNuevo.trim());
      this.nombreNuevo = '';
    }
  }
  
  eliminarNombre(index: number) {
    this.listaNombres.splice(index, 1);
  }
  
  irPagina2() {
    if (this.listaNombres.length > 0) {
      this.navCtrl.navigateForward('/pagina2', {
        state: { nombres: this.listaNombres }
      });
    }
  }
}