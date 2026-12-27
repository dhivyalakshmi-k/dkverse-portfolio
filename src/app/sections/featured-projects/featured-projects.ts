import { Component } from '@angular/core';
import { FEATURED_PROJECTS } from '../../core/config/portfolio.data';

@Component({
  selector: 'app-featured-projects',
  templateUrl: './featured-projects.html',
  styleUrl: './featured-projects.scss',
})
export class FeaturedProjects {
  protected readonly projects = FEATURED_PROJECTS;
}
