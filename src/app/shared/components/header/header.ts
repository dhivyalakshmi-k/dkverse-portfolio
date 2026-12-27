import { Component, HostListener, signal } from '@angular/core';
import { NAV_LINKS, SOCIAL_LINKS } from '../../../core/config/portfolio.data';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly navLinks = NAV_LINKS;
  protected readonly linkedInUrl = SOCIAL_LINKS[0].url;
  protected readonly isMenuOpen = signal(false);
  protected readonly isScrolled = signal(false);
  protected readonly showResumeNotice = signal(false);

  @HostListener('window:scroll')
  protected onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 24);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.isMenuOpen()) {
      this.isMenuOpen.set(false);
    }
    if (this.showResumeNotice()) {
      this.showResumeNotice.set(false);
    }
  }

  protected toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
    if (this.isMenuOpen()) {
      this.showResumeNotice.set(false);
    }
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  protected toggleResumeNotice(): void {
    this.showResumeNotice.update((shown) => !shown);
    this.isMenuOpen.set(false);
  }

  protected dismissResumeNotice(): void {
    this.showResumeNotice.set(false);
  }

  protected navigateTo(event: Event, targetId: string): void {
    event.preventDefault();
    this.closeMenu();
    this.showResumeNotice.set(false);

    const target = document.getElementById(targetId);
    if (!target) {
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  }
}
