import { Component } from '@angular/core';
import { ABOUT_HIGHLIGHTS } from '../../core/config/portfolio.data';

@Component({
  selector: 'app-profile-sections',
  templateUrl: './profile-sections.html',
  styleUrl: './profile-sections.scss',
})
export class ProfileSections {
  protected readonly aboutHighlights = ABOUT_HIGHLIGHTS;
}
