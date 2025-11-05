<template>
  <div class="editor">
    <div class="editor-head">
      <input v-model="draft.title" placeholder="Название заметки" class="title-input" maxlength="100"
             @input="(e) => updateTitle((e.target as HTMLInputElement).value)">
      <div class="actions">
        <div class="history-actions">
          <button class="btn icon-btn" title="Отменить изменение" :disabled="!canUndo" @click="undo">
            ↶
          </button>
          <button class="btn icon-btn" title="Повторить изменение" :disabled="!canRedo" @click="redo">
            ↷
          </button>
        </div>
        <button class="btn primary" @click="save">
          Сохранить
        </button>
        <button class="btn" @click="cancelEdit">
          Отмена
        </button>
      </div>
    </div>

    <section class="todos">
      <header class="todos-header">
        <h4>Задачи</h4>
        <span v-if="draft.todos.length > 0" class="todo-count">
          {{draft.todos.filter(t => t.done).length}}/{{ draft.todos.length }}
        </span>
      </header>

      <ul>
        <li v-for="(t, idx) in draft.todos" :key="t.id" class="todo-row">
          <input type="checkbox" :checked="t.done" @change="toggleTodo(idx)">
          <input class="todo-text" :value="t.text" placeholder="Текст задачи" maxlength="200"
                 @input="(e) => updateTodoText(idx, (e.target as HTMLInputElement).value)">
          <button class="icon-btn danger" title="Удалить задачу" @click="removeTodo(idx)">
            🗑️
          </button>
        </li>
      </ul>

      <form class="add-form" @submit.prevent="addTodo">
        <input v-model="newTodoText" placeholder="Новая задача" class="add-input" maxlength="200">
        <button type="submit" class="btn primary" :disabled="!newTodoText.trim()">
          Добавить
        </button>
      </form>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useNotes } from '../../composables/useNotes';

const router = useRouter();
const route = useRoute();
const { get, create, update } = useNotes();

const id = route.params.id as string;
const isNew = id === 'new';

interface TodoItem {
  id: string;
  text: string;
  done: boolean;
}

interface DraftState {
  title: string;
  todos: TodoItem[];
}

const draft = reactive<DraftState>({
  title: '',
  todos: []
});

const history = reactive({
  past: [] as DraftState[],
  future: [] as DraftState[],
  ignoreNext: false
});

const newTodoText = ref('');

function saveToHistory() {
  if (history.ignoreNext) {
    history.ignoreNext = false;
    return;
  }

  history.past.push(JSON.parse(JSON.stringify(draft)));
  history.future = [];
}

function undo() {
  if (history.past.length === 0) return;

  const lastState = history.past.pop()!;
  history.future.push(JSON.parse(JSON.stringify(draft)));

  history.ignoreNext = true;
  Object.assign(draft, lastState);
}

function redo() {
  if (history.future.length === 0) return;

  const nextState = history.future.pop()!;
  history.past.push(JSON.parse(JSON.stringify(draft)));

  history.ignoreNext = true;
  Object.assign(draft, nextState);
}

function addTodo() {
  const text = newTodoText.value.trim();
  if (!text) return;

  saveToHistory();
  draft.todos.push({
    id: Date.now().toString(36),
    text,
    done: false
  });
  newTodoText.value = '';
}

function removeTodo(idx: number) {
  saveToHistory();
  draft.todos.splice(idx, 1);
}

function updateTodoText(idx: number, text: string) {
  saveToHistory();
  draft.todos[idx].text = text;
}

function toggleTodo(idx: number) {
  saveToHistory();
  draft.todos[idx].done = !draft.todos[idx].done;
}

function updateTitle(title: string) {
  saveToHistory();
  draft.title = title;
}

function save() {
  const payload = {
    title: draft.title.trim() || 'Без названия',
    todos: draft.todos
  };

  if (isNew) {
    create(payload);
  } else {
    update(id, payload);
  }
  router.push('/');
}

function cancelEdit() {
  if (hasChanges()) {
    if (!confirm('Отменить изменения? Несохранённые данные будут потеряны.')) {
      return;
    }
  }
  router.push('/');
}

function hasChanges(): boolean {
  const original = isNew ? { title: '', todos: [] } : get(id);
  if (!original) return false;

  return draft.title !== original.title ||
    JSON.stringify(draft.todos) !== JSON.stringify(original.todos);
}

const canUndo = computed(() => history.past.length > 0);
const canRedo = computed(() => history.future.length > 0);

if (!isNew) {
  const note = get(id);
  if (note) {
    draft.title = note.title;
    draft.todos = note.todos.map((t: TodoItem) => ({ ...t }));
  } else {
    router.push('/');
  }
}
</script>

<style scoped>
.editor {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.editor-head {
  display: flex;
  gap: 1rem;
  align-items: center;
  background: #ffffff;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(59, 130, 246, 0.04);
}

.title-input {
  flex: 1;
  padding: 0.75rem;
  border-radius: 6px;
  border: 1px solid #bfdbfe;
  font-size: 1.1rem;
  transition: border-color 0.2s;
}

.title-input:focus {
  outline: none;
  border-color: #3b82f6;
}

.actions {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.history-actions {
  display: flex;
  gap: 0.5rem;
  margin-right: 1rem;
}

.todos {
  background: #ffffff;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(59, 130, 246, 0.04);
}

.todos-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.todos-header h4 {
  margin: 0;
  color: #1e293b;
  font-size: 1.1rem;
}

.todo-count {
  font-size: 0.875rem;
  color: #4b5563;
  background: #eef9ff;
  padding: 0.125rem 0.5rem;
  border-radius: 1rem;
}

.todos ul {
  list-style: none;
  padding: 0;
  margin: 0 0 1.5rem 0;
}

.todo-row {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  margin-bottom: 0.75rem;
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.todo-row input[type="checkbox"] {
  width: 1.1rem;
  height: 1.1rem;
  cursor: pointer;
}

.todo-text {
  flex: 1;
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #bfdbfe;
  transition: border-color 0.2s;
}

.todo-text:focus {
  outline: none;
  border-color: #3b82f6;
}

.add-form {
  display: flex;
  gap: 0.75rem;
  margin-top: 1rem;
}

.add-input {
  flex: 1;
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #bfdbfe;
  transition: border-color 0.2s;
}

.add-input:focus {
  outline: none;
  border-color: #3b82f6;
}

.btn {
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: 1px solid #dbeafe;
  background: #ffffff;
  color: #083344;
  cursor: pointer;
  transition: all 0.2s;
}

.btn:hover {
  border-color: #3b82f6;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn.primary {
  background: #3b82f6;
  color: white;
  border: none;
}

.btn.primary:hover {
  background: #2563eb;
}

.icon-btn {
  background: none;
  border: none;
  padding: 0.25rem;
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.2s;
  font-size: 1.1rem;
}

.icon-btn:hover {
  opacity: 1;
}

.icon-btn.danger:hover {
  color: #dc2626;
}

@media (max-width: 640px) {
  .editor-head {
    flex-direction: column;
    align-items: stretch;
  }

  .actions {
    margin-top: 0.75rem;
  }

  .btn {
    width: 100%;
  }
}
</style>
