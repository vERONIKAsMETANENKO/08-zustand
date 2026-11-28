import type { Metadata } from 'next';
import css from './CreateNote.module.css';
import NoteForm from '@/components/NoteForm/NoteForm';
import { OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/site';

const title = `Create note | ${SITE_NAME}`;
const description = 'Write a new note and save it to your NoteHub collection.';
const url = `${SITE_URL}/notes/action/create`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url, images: [OG_IMAGE] },
};

export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}
