'use client';

import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import css from './NotePreview.module.css';
import Modal from '@/components/Modal/Modal';
import { fetchNoteById } from '@/lib/api/notes';

interface NotePreviewClientProps {
  id: string;
}

const formatDate = (value: string) =>
  new Date(value).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

export default function NotePreviewClient({ id }: NotePreviewClientProps) {
  const router = useRouter();
  const close = () => router.back();

  const {
    data: note,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['note', id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });

  return (
    <Modal onClose={close}>
      {isLoading && <p>Loading, please wait...</p>}
      {(error || (!isLoading && !note)) && <p>Something went wrong.</p>}
      {note && (
        <div className={css.container}>
          <div className={css.item}>
            <button type="button" className={css.backBtn} onClick={close}>
              ← Back
            </button>
            <div className={css.header}>
              <h2>{note.title}</h2>
            </div>
            <p className={css.tag}>{note.tag}</p>
            <p className={css.content}>{note.content}</p>
            <p className={css.date}>{formatDate(note.createdAt)}</p>
          </div>
        </div>
      )}
    </Modal>
  );
}
