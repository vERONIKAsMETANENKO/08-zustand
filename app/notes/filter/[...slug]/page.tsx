import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api/notes';
import { ALL_TAGS, tagFromSlug } from '@/lib/tags';
import { OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/site';
import NotesClient from './Notes.client';

interface FilteredNotesProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({
  params,
}: FilteredNotesProps): Promise<Metadata> {
  const { slug } = await params;
  const filter = slug[0];
  const label = filter === ALL_TAGS ? 'All notes' : `${filter} notes`;
  const title = `${label} | ${SITE_NAME}`;
  const description =
    filter === ALL_TAGS
      ? 'Browse every note in your NoteHub collection.'
      : `Notes tagged "${filter}" in your NoteHub collection.`;
  const url = `${SITE_URL}/notes/filter/${filter}`;

  return {
    title,
    description,
    openGraph: { title, description, url, images: [OG_IMAGE] },
  };
}

export default async function FilteredNotes({ params }: FilteredNotesProps) {
  const { slug } = await params;
  const filter = slug[0];
  const tag = tagFromSlug(filter);

  if (filter !== ALL_TAGS && !tag) notFound();

  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ['notes', tag ?? ALL_TAGS, '', 1],
    queryFn: () => fetchNotes({ page: 1, tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
}
