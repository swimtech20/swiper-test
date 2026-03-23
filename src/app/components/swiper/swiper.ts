import {
  AfterViewInit,
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-swiper',
  imports: [],
  templateUrl: './swiper.html',
  styleUrl: './swiper.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Swiper implements AfterViewInit {
  @ViewChild('swiperEl') swiperRef!: ElementRef;
  prevHovered = false;
  nextHovered = false;
  items = [
    { label: 'Order Line/Device', icon: 'devices' },
    { label: 'Upgrade Device', icon: 'install_mobile' },
    { label: 'Manage Lines', icon: 'signal_cellular_alt' },
    { label: 'Travel', icon: 'flight' },
    { label: 'Transfer Liability', icon: 'swap_horiz' },
    { label: 'Bulk Order', icon: 'inventory_2' },
    { label: 'Action 1', icon: 'settings' },
    { label: 'Action 2', icon: 'support' },
    { label: 'Action 3', icon: 'analytics' },
    { label: 'Action 4', icon: 'security' },
    { label: 'Action 5', icon: 'payments' },
    { label: 'Action 6', icon: 'notifications_active' },
    { label: 'Action 7', icon: 'cloud_upload' },
  ];
  ngAfterViewInit() {
    const swiperEl = this.swiperRef.nativeElement;

    Object.assign(swiperEl, {
      slidesPerView: 6,
      slidesPerGroup: 6,
      loop: true,
      navigation: false, // disabled — using custom buttons instead
      pagination: { clickable: true },
      spaceBetween: 24,
      grabCursor: true,
      injectStyles: [
        `
        :host .swiper,
        :host .swiper-wrapper {
          cursor: grab !important;
        }

        /* While dragging = grabbing everywhere */
        :host(.is-dragging) .swiper,
        :host(.is-dragging) .swiper-wrapper,
        :host(.is-dragging) .swiper-slide,
        :host(.is-dragging) .swiper-slide * {
          cursor: grabbing !important;
        }

        :host .swiper {
          padding: 2px 0;
          overflow: visible !important;
        }

        :host .swiper-pagination {
          position: relative !important;
          margin-top: 16px;
        }

        :host .swiper-pagination-bullet {
          width: 32px;
          height: 8px;
          background: #ced4da;
          opacity: 1;
          border-radius: 9999px;
          border: none;
          padding: 0;
          cursor: pointer;
          transition: background-color 0.2s ease;
          margin: 0;
        }

        :host .swiper-pagination-bullet-active {
          background: #157db9;
          width: 32px;
          height: 8px;
          border-radius: 9999px;
        }
        `,
      ],
      breakpoints: {
        0: { slidesPerView: 2, slidesPerGroup: 2 },
        576: { slidesPerView: 3, slidesPerGroup: 3 },
        768: { slidesPerView: 4, slidesPerGroup: 4 },
        992: { slidesPerView: 5, slidesPerGroup: 5 },
        1200: { slidesPerView: 6, slidesPerGroup: 6 },
      },
    });

    swiperEl.initialize();

    // Toggle dragging class on the swiper element
    swiperEl.swiper.on('touchStart', () => swiperEl.classList.add('is-dragging'));
    swiperEl.swiper.on('touchEnd', () => swiperEl.classList.remove('is-dragging'));
  }

  onItemClick(item: { label: string; icon: string }) {
    console.log('Clicked:', item.label);
  }

  slidePrev() {
    this.swiperRef.nativeElement.swiper.slidePrev();
  }

  slideNext() {
    this.swiperRef.nativeElement.swiper.slideNext();
  }
}
