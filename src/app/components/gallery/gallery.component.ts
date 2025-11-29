import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BackToTopComponent } from '../back-to-top/back-to-top.component';


@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, BackToTopComponent],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent {
  images = [
    // HORIZONTAL
    'assets/images/one leg upstretch.jpg',
    'assets/images/IMG_E4131.jpg',
    'assets/images/Brooke Porcelli 5143.JPG',

    // VERTICAL
    'assets/images/tricep extension.jpg',
    'assets/images/B teach C preg pilates 1.png',
    'assets/images/Brooke Porcelli 4120.JPG'
  ];
}
