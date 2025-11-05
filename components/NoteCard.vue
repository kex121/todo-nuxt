<template>
  <div class="card">
    <div class="card-header">
      <h3 class="title" :title="note.title">
        {{ truncatedTitle }}
      </h3>
      <div class="actions">
        <button class="icon-btn edit" title="Изменить" @click="$emit('edit')">
          ✏️
        </button>
        <button class="icon-btn delete" title="Удалить" @click="$emit('delete')">
          🗑️
        </button>
      </div>
    </div>
    <ul class="todos">
      <li v-for="(t, i) in displayedTodos" :key="t.id" class="todo">
        <input type="checkbox" :checked="t.done" @change="toggleTodo(i)">
        <span :class="{ done: t.done }" :title="t.text">{{ truncateText(t.text) }}</span>
      </li>
      <li v-if="note.todos.length > 3" class="more-todos" @click="toggleExpand">
        <button class="expand-btn">
          <span class="expand-icon">{{ isExpanded ? '▲' : '▼' }}</span>
          {{ isExpanded ? 'Свернуть' : `Показать ещё (${note.todos.length - 3})` }}
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const props = defineProps<{
  note: {
    id: string;
    title: string;
    todos: Array<{ id: string; text: string; done: boolean; }>;
  }
}>();

const emit = defineEmits<{
  (e: 'edit' | 'delete'): void;
  (e: 'update:todo', index: number, done: boolean): void;
}>();

const isExpanded = ref(false);

const truncatedTitle = computed(() => {
  return props.note.title.length > 40
    ? props.note.title.slice(0, 40) + '...'
    : props.note.title;
});

const displayedTodos = computed(() => {
  return isExpanded.value
    ? props.note.todos
    : props.note.todos.slice(0, 3);
});

function truncateText(text: string): string {
  return text.length > 50 ? text.slice(0, 50) + '...' : text;
}

function toggleExpand() {
  isExpanded.value = !isExpanded.value;
}

function toggleTodo(index: number) {
  emit('update:todo', index, !props.note.todos[index].done);
}
</script>

<style scoped>
.card {
  min-height: 180px;
  width: 100%;
  max-width: 320px;
  border: 1px solid #bfdbfe;
  padding: 1rem;
  border-radius: 8px;
  background: #ffffff;
  box-shadow: 0 2px 6px rgba(59, 130, 246, 0.04);
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 1;
  box-sizing: border-box;
}

.card:hover {
  transform: translateY(-4px);
  border-color: #3b82f6;
  box-shadow: 0 8px 20px rgba(59, 130, 246, 0.10);
}

.card-header {
  display: flex;
  margin-bottom: 0.75rem;
  min-height: 32px;
  position: relative;
}

.title {
  margin: 0 10px 0 0;
  font-size: 1.1rem;
  font-weight: 600;
  color: #083344;
  overflow: hidden;
  text-overflow: ellipsis;
  padding-right: 68px;
  flex: 1;
}

.actions {
  display: flex;
  gap: 0.25rem;
  position: absolute;
  right: 0;
  top: 0;
}

.icon-btn {
  background: none;
  border: none;
  width: 32px;
  height: 32px;
  padding: 0;
  cursor: pointer;
  transition: all 0.15s ease;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
}

.icon-btn.edit {
  color: #3b82f6;
}

.icon-btn.delete {
  color: #ef4444;
}

.icon-btn:hover {
  background: #f1f5f9;
  transform: scale(1.05);
}

.todos {
  list-style: none;
  padding: 0;
  margin: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.todo {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  color: #475569;
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.todo span {
  flex: 1;
  word-break: break-word;
}

.todo input[type="checkbox"] {
  width: 1rem;
  height: 1rem;
  margin-top: 0.2rem;
  cursor: pointer;
  accent-color: #3b82f6;
}

.todo .done {
  opacity: 0.6;
  text-decoration: line-through;
  color: #64748b;
}

.more-todos {
  margin-top: auto;
  padding-top: 0.5rem;
}

.expand-btn {
  width: 100%;
  text-align: center;
  background: #f1f5f9;
  border: none;
  padding: 0.75rem;
  border-radius: 6px;
  color: #64748b;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.expand-btn:hover {
  background: #eef9ff;
  color: #1f2937;
}

.expand-icon {
  font-size: 0.8rem;
  transition: transform 0.2s ease;
}

.expand-btn:hover .expand-icon {
  transform: translateY(2px);
}
</style>
