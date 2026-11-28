import type { NoteTag } from '@/types/note';

export const NOTE_TAGS: NoteTag[] = [
  'Todo',
  'Work',
  'Personal',
  'Meeting',
  'Shopping',
];

export const ALL_TAGS = 'all';

export function tagFromSlug(slug: string | undefined): NoteTag | undefined {
  return NOTE_TAGS.find((tag) => tag === slug);
}
