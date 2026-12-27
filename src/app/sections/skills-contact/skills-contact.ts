import { Component } from '@angular/core';
import { SKILL_GROUPS, SOCIAL_LINKS } from '../../core/config/portfolio.data';

@Component({
  selector: 'app-skills-contact',
  templateUrl: './skills-contact.html',
  styleUrl: './skills-contact.scss',
})
export class SkillsContact {
  protected readonly skillGroups = SKILL_GROUPS;
  protected readonly socialLinks = SOCIAL_LINKS;
  protected readonly currentYear = new Date().getFullYear();
}
