import type { Metadata } from 'next';
import css from './Home.module.css';
import { OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/site';

const title = `Page not found | ${SITE_NAME}`;
const description = 'This page does not exist on NoteHub.';
const url = `${SITE_URL}/404`;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url, images: [OG_IMAGE] },
};

export default function NotFound() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>404 - Page not found</h1>
        <p className={css.description}>
          Sorry, the page you are looking for does not exist.
        </p>
      </div>
    </main>
  );
}
