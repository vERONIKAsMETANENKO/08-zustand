'use client';

import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import css from './NoteForm.module.css';
import { createNote } from '@/lib/api';
import { NOTE_TAGS } from '@/lib/tags';
import { initialDraft, useNoteDraftStore } from '@/lib/store/noteStore';
import type { NewNote, NoteTag } from '@/types/note';

type FormErrors = Partial<Record<keyof NewNote, string>>;

function validate(note: NewNote): FormErrors {
  const errors: FormErrors = {};
  const title = note.title.trim();
  if (!title) errors.title = 'Title is required';
  else if (title.length < 3)
    errors.title = 'Title must be at least 3 characters';
  else if (title.length > 50)
    errors.title = 'Title must be at most 50 characters';
  if (note.content.length > 500) {
    errors.content = 'Content must be at most 500 characters';
  }
  if (!NOTE_TAGS.includes(note.tag)) errors.tag = 'Choose one of the tags';
  return errors;
}

export default function NoteForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const storedDraft = useNoteDraftStore((state) => state.draft);
  const setDraft = useNoteDraftStore((state) => state.setDraft);
  const clearDraft = useNoteDraftStore((state) => state.clearDraft);
  const [errors, setErrors] = useState<FormErrors>({});

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const draft = mounted ? storedDraft : initialDraft;

  const goBack = () => {
    if (window.history.length > 1) router.back();
    else router.push('/notes/filter/all');
  };

  const addNote = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      clearDraft();
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      toast.success('Note created');
      goBack();
    },
    onError: () => toast.error('Could not create the note'),
  });

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    setDraft({ [name]: value });
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const submit = (formData: FormData) => {
    const note: NewNote = {
      title: String(formData.get('title') ?? ''),
      content: String(formData.get('content') ?? ''),
      tag: String(formData.get('tag') ?? '') as NoteTag,
    };
    const found = validate(note);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    addNote.mutate({ ...note, title: note.title.trim() });
  };

  return (
    <form className={css.form} action={submit}>
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          className={css.input}
          value={draft.title}
          onChange={handleChange}
        />
        <span className={css.error}>{errors.title}</span>
      </div>

      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={8}
          className={css.textarea}
          value={draft.content}
          onChange={handleChange}
        />
        <span className={css.error}>{errors.content}</span>
      </div>

      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          name="tag"
          className={css.select}
          value={draft.tag}
          onChange={handleChange}
        >
          {NOTE_TAGS.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
        <span className={css.error}>{errors.tag}</span>
      </div>

      <div className={css.actions}>
        <button type="button" className={css.cancelButton} onClick={goBack}>
          Cancel
        </button>
        <button
          type="submit"
          className={css.submitButton}
          disabled={addNote.isPending}
        >
          Create note
        </button>
      </div>
    </form>
  );
}
