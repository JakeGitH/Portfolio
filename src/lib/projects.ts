import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type ProjectStatus = Project['data']['status'];

export const statusFolders = ['released', 'in-progress', 'open-source'] as const;
export type StatusFolder = (typeof statusFolders)[number];

/** Folder a project lives in (planned projects sit inside in-progress/). */
export function folderOf(status: ProjectStatus): StatusFolder {
  return status === 'planned' ? 'in-progress' : status;
}

export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects');
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** True for empty values and unfilled `TODO:` placeholders. */
export function isTodo(value: string | undefined | null): boolean {
  return !value || value.trim().startsWith('TODO');
}

export const statusColorVar: Record<ProjectStatus, string> = {
  released: 'var(--status-released)',
  'in-progress': 'var(--status-in-progress)',
  planned: 'var(--status-planned)',
  'open-source': 'var(--status-open-source)',
};

/**
 * Remove unfilled `TODO: …` notes from text shown on the live site.
 * The notes stay in the content files as reminders for the author.
 */
export function stripTodo(text: string | undefined | null): string {
  if (!text) return '';
  return text.replace(/\s*TODO:.*$/s, '').trim();
}
