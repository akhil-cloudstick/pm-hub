export interface Skill {
  id: string;
  name: string;
  version: number;
  meta: string;
  status: 'stable' | 'fix-pending';
}

export interface FixRequest {
  id: string;
  skillName: string;
  summary: string;
  sentBy: string;
  sentAgo: string;
  oldCode: string;
  newCode: string;
  why: string;
}

export const SKILLS: Skill[] = [
  { id: 's1', name: 'deploy-staging', version: 4, meta: 'last changed 2 days ago · used by 6 developers this week', status: 'stable' },
  { id: 's2', name: 'pr-review-checklist', version: 2, meta: 'last changed 3 weeks ago', status: 'stable' },
  { id: 's3', name: 'db-migration-runner', version: 7, meta: '1 pending fix below', status: 'fix-pending' },
];

export const FIX_REQUESTS: FixRequest[] = [
  {
    id: 'f1',
    skillName: 'db-migration-runner',
    summary: 'db-migration-runner — step 3 fails on empty schema',
    sentBy: 'Jon Peters',
    sentAgo: '1 hr ago',
    oldCode: 'if (tables.length > 0) {\n  runMigration(tables)\n}',
    newCode: 'runMigration(tables || [])',
    why: 'Step 3 assumed at least one table existed and threw on a brand-new empty database. Finished the task by running the migration with an empty list instead, then reported the fix here rather than changing the skill directly.',
  },
];
