<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useTodos } from '../composables/useTodos'
import type { Column, ColumnId, Todo } from '../types'
import KanbanColumn from './KanbanColumn.vue'
import TodoModal from './TodoModal.vue'

const COLUMNS: Column[] = [
  { id: 'todo',        label: 'To Do',      accent: '#3b82f6' },
  { id: 'in_progress', label: 'In Progress', accent: '#f59e0b' },
  { id: 'complete',    label: 'Complete',    accent: '#10b981' },
]

const { byStatus, error, fetchTodos, createTodo, updateTodo, deleteTodo } = useTodos()

// ── Drag state ────────────────────────────────────────
const draggingId     = ref<string | null>(null)
const dragOverColumn = ref<ColumnId | null>(null)

async function handleDrop(colId: ColumnId) {
  dragOverColumn.value = null
  if (!draggingId.value) return
  await updateTodo(draggingId.value, { status: colId })
  draggingId.value = null
}

// ── Modal state ───────────────────────────────────────
const showModal    = ref(false)
const editingTodo  = ref<Todo | null>(null)

function openCreate() {
  editingTodo.value = null
  showModal.value   = true
}

function openEdit(todo: Todo) {
  editingTodo.value = todo
  showModal.value   = true
}

function closeModal() {
  showModal.value   = false
  editingTodo.value = null
}

async function handleSave(title: string, description: string) {
  if (editingTodo.value) {
    await updateTodo(editingTodo.value.id, { title, description })
  } else {
    await createTodo(title, description)
  }
  closeModal()
}

async function handleDelete(id: string) {
  if (!confirm('Delete this task?')) return
  await deleteTodo(id)
}

// ── Keyboard shortcut ─────────────────────────────────
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeModal()
}

onMounted(() => {
  fetchTodos()
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})

// Expose openCreate so App.vue header button can trigger it
defineExpose({ openCreate })
</script>

<template>
  <div class="board-wrapper">
    <div v-if="error" class="error-banner">{{ error }}</div>

    <main class="board">
      <KanbanColumn
        v-for="col in COLUMNS"
        :key="col.id"
        :id="col.id"
        :label="col.label"
        :accent="col.accent"
        :todos="byStatus[col.id]"
        :dragging-id="draggingId"
        :is-over="dragOverColumn === col.id"
        @dragenter="dragOverColumn = $event"
        @dragleave="dragOverColumn = null"
        @drop="handleDrop"
        @card-edit="openEdit"
        @card-delete="handleDelete"
        @card-dragstart="draggingId = $event.id"
        @card-dragend="draggingId = null"
      />
    </main>

    <TodoModal
      :show="showModal"
      :todo="editingTodo"
      @save="handleSave"
      @close="closeModal"
    />
  </div>
</template>

<style scoped>
.board-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.error-banner {
  background: #450a0a;
  border-bottom: 1px solid #7f1d1d;
  color: #fca5a5;
  padding: 0.6rem 1.5rem;
  font-size: 0.875rem;
  text-align: center;
}

.board {
  flex: 1;
  display: flex;
  gap: 1.25rem;
  padding: 1.5rem;
  align-items: flex-start;
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

@media (max-width: 768px) {
  .board {
    flex-direction: column;
    padding: 1rem;
    gap: 1rem;
  }
}
</style>
