import type { DomainId } from '@lib/atlas';

export interface Domain {
  readonly id: DomainId;
  readonly name: string;
  readonly description: string;
}

export const domains = [
  {
    id: 'foundations',
    name: 'Architecture Foundations',
    description:
      'The recurring decisions behind frontend systems: boundaries, state, data, rendering, ' +
      'reliability and security.',
  },
  {
    id: 'product-systems',
    name: 'Product Systems',
    description:
      'End-to-end designs for search, feeds, messaging, commerce, booking and data-heavy ' +
      'applications.',
  },
  {
    id: 'realtime-offline',
    name: 'Realtime & Offline Systems',
    description: 'Interfaces that coordinate work across users, devices and unreliable networks.',
  },
  {
    id: 'editors-platforms',
    name: 'Editors & Frontend Platforms',
    description:
      'Complex interactive environments, extensibility and the platforms behind product teams.',
  },
  {
    id: 'interview-practice',
    name: 'Interview Practice',
    description:
      'A practical method for decomposing unfamiliar prompts and defending architectural ' +
      'decisions.',
  },
] as const satisfies readonly Domain[];

export const domainById = new Map(domains.map((domain) => [domain.id, domain]));

export const featuredArticleIds = [
  'decomposing-frontend-systems',
  'frontend-state-ownership',
  'data-fetching-and-cache-architecture',
  'search-and-autocomplete',
  'messaging-application',
  'enterprise-data-grid',
] as const;
