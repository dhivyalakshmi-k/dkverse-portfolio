import { Component } from '@angular/core';
import { FeaturedProjects } from '../../sections/featured-projects/featured-projects';
import { ProfileSections } from '../../sections/profile-sections/profile-sections';
import { SkillsContact } from '../../sections/skills-contact/skills-contact';
import { UniverseOverview } from '../../sections/universe-overview/universe-overview';

@Component({
  selector: 'app-landing',
  imports: [UniverseOverview, ProfileSections, FeaturedProjects, SkillsContact],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class Landing {
  protected scrollToSection(event: Event, sectionId: string): void {
    event.preventDefault();
    const target = document.getElementById(sectionId);
    if (!target) {
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  }
}
