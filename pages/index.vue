<template>
  <div class="container">
    <div class="toolbar">
      <button class="btn primary" @click="goCreate">
        <span class="btn-icon">✨</span>
        Создать заметку
      </button>
    </div>

    <div v-if="notes.length === 0" class="empty">
      Нет заметок. Создайте первую.
    </div>

    <div class="grid">
      <div v-for="n in notes" :key="n.id" class="item">
        <NoteCard :note="n" @edit="goEdit(n.id)" @delete="confirmDelete(n.id)"
                  @update:todo="(index, done) => updateTodo(n.id, index, done)" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import NoteCard from '../components/NoteCard.vue';
import { useNotes } from '../composables/useNotes';

const router = useRouter();
const { notes, update, remove } = useNotes();

function goCreate() {
  router.push('/note/new');
}

function goEdit(id: string) {
  router.push(`/note/${id}`);
}

function confirmDelete(id: string) {
  if (confirm('Удалить заметку? Это действие необратимо.')) {
    remove(id);
  }
}

function updateTodo(noteId: string, todoIndex: number, isDone: boolean) {
  const note = notes.value.find(n => n.id === noteId);
  if (note) {
    const updatedTodos = [...note.todos];
    updatedTodos[todoIndex] = { ...updatedTodos[todoIndex], done: isDone };
    update(noteId, { todos: updatedTodos });
  }
}
</script>

<style scoped>
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.toolbar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 1.5rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border: 1px solid #bfdbfe;
  background: #ffffff;
  color: #083344;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn:hover {
  border-color: #94a3b8;
  transform: translateY(-1px);
}

.btn.primary {
  background: #3b82f6;
  color: white;
  border: none;
}

.btn.primary:hover {
  background: #1d4ed8;
}

.btn-icon {
  font-size: 1.1em;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
  justify-content: center;
  grid-auto-rows: auto;
  align-items: start;
  margin: 0 auto;
}

.item {
  display: flex;
  justify-content: center;
  align-items: start;
  box-sizing: border-box;
}

.empty {
  text-align: center;
  padding: 3rem 1rem;
  color: #4b5563;
  background: #ffffff;
  border-radius: 12px;
  border: 2px dashed #bfdbfe;
  font-size: 1.1rem;
}
</style>
