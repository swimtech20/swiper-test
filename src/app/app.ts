import { Component } from '@angular/core';
import { Swiper } from './components/swiper/swiper';

@Component({
  selector: 'app-root',
  imports: [Swiper],
  template: `
    <div class="container py-4">
      <div class="card border rounded-3 shadow-sm">
        <h4 class="mb-4 ps-3 pt-3 fw-normal">I Want To...</h4>

        <!-- Swiper wrapper needs position:relative for the buttons -->
        <div class="position-relative">
          <app-swiper></app-swiper>
        </div>
      </div>
    </div>
  `,
})
export class AppComponent {}
