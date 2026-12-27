export interface NavLink {
  readonly label: string;
  readonly targetId: string;
}

export type WorldAccent = 'violet' | 'blue' | 'lavender' | 'cyan' | 'indigo' | 'starlight';

export interface WorldCard {
  readonly index: string;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly accent: WorldAccent;
  readonly emblem: 'origin' | 'legal' | 'health' | 'studio' | 'lab' | 'next';
}

export interface FeaturedProject {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly domain: string;
  readonly description: string;
  readonly accent: 'violet' | 'blue' | 'lavender';
  readonly focus: readonly string[];
}

export interface SkillGroup {
  readonly category: string;
  readonly items: readonly string[];
}

export interface SocialLink {
  readonly label: string;
  readonly handle: string;
  readonly url: string;
}
