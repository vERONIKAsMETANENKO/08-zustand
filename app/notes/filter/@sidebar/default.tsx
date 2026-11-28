import Link from 'next/link';
import css from './SidebarNotes.module.css';
import { ALL_TAGS, NOTE_TAGS } from '@/lib/tags';

export default function SidebarNotes() {
  return (
    <ul className={css.menuList}>
      <li className={css.menuItem}>
        <Link href={`/notes/filter/${ALL_TAGS}`} className={css.menuLink}>
          All notes
        </Link>
      </li>
      {NOTE_TAGS.map((tag) => (
        <li key={tag} className={css.menuItem}>
          <Link href={`/notes/filter/${tag}`} className={css.menuLink}>
            {tag}
          </Link>
        </li>
      ))}
    </ul>
  );
}
