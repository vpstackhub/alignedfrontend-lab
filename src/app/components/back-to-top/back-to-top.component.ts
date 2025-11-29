import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  templateUrl: './back-to-top.component.html',
  styleUrl: './back-to-top.component.css'
})
export class BackToTopComponent {

  // 👇 Add this line — it defines the "visible" flag used in HTML
  visible = false;

  // 👇 Listen for scroll events and toggle visibility
  @HostListener('window:scroll')
  onScroll() {
    this.visible = window.scrollY > 200; // shows button after 200px
  }

  // 👇 Smooth scroll to top
  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
