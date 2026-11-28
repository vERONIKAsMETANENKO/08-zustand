import type { Metadata } from 'next';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNoteById } from '@/lib/api/notes';
import { OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/site';
import NoteDetailsClient from '../NoteDetails.client';

interface NoteDetailsProps {
  params: Promise<{ id: string }>;
}

const shorten = (text: string, max = 150) =>
  text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;

export async function generateMetadata({
  params,
}: NoteDetailsProps): Promise<Metadata> {
  const { id } = await params;
  const url = `${SITE_URL}/notes/${id}`;

  try {
    const note = await fetchNoteById(id);
    const title = `${note.title} | ${SITE_NAME}`;
    const description = shorten(note.content || `A ${note.tag} note.`);
    return {
      title,
      description,
      openGraph: { title, description, url, images: [OG_IMAGE] },
    };
  } catch {
    const title = `Note | ${SITE_NAME}`;
    const description = 'Note details on NoteHub.';
    return {
      title,
      description,
      openGraph: { title, description, url, images: [OG_IMAGE] },
    };
  }
}

export default async function NoteDetails({ params }: NoteDetailsProps) {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['note', id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
}
