import { Component } from '@angular/core';
import { UNIVERSE_WORLDS } from '../../core/config/portfolio.data';

@Component({
  selector: 'app-universe-overview',
  templateUrl: './universe-overview.html',
  styleUrl: './universe-overview.scss',
})
export class UniverseOverview {
  protected readonly worlds = UNIVERSE_WORLDS;
}
