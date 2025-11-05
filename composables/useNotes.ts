import { useState } from 'nuxt/app';
import { watch, onMounted } from 'vue';
import type { Note, Todo } from '../types/note';

const STORAGE_KEY = 'notes-v1';

export function useNotes() {
  const notes = useState<Note[]>('notes', () => []);

  onMounted(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        notes.value = JSON.parse(raw);
      }
    } catch (e) {
      console.error('Не удалось загрузить данные с localStorage: ', e);
    }

    watch(
      notes,
      (newNotes) => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(newNotes));
        } catch (e) {
          console.error('Не удалось сохранить данные в localStorage: ', e);
        }
      },
      { deep: true },
    );
  });

  function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function list(): Note[] {
    return notes.value;
  }

  function get(id: string): Note | null {
    return notes.value.find((note) => note.id === id) ?? null;
  }

  function create(payload: { title: string; todos?: Todo[] }): Note {
    const note: Note = {
      id: generateId(),
      title: payload.title || 'Без названия',
      todos: payload.todos || [],
      updatedAt: Date.now(),
    };
    notes.value.unshift(note);
    return note;
  }

  function update(
    id: string,
    payload: Partial<Omit<Note, 'id' | 'updatedAt'>>,
  ): Note | null {
    const index = notes.value.findIndex((note) => note.id === id);
    if (index === -1) return null;

    const existingNote = notes.value[index];
    const updatedNote: Note = {
      ...existingNote,
      ...payload,
      updatedAt: Date.now(),
    };
    notes.value[index] = updatedNote;
    return updatedNote;
  }

  function remove(id: string): boolean {
    const index = notes.value.findIndex((note) => note.id === id);
    if (index === -1) return false;

    notes.value.splice(index, 1);
    return true;
  }

  return {
    notes,
    list,
    get,
    create,
    update,
    remove,
  };
}
