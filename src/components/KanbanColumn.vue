<script setup lang="ts">
import type { ColumnId, Todo } from '../types'
import TodoCard from './TodoCard.vue'

const props = defineProps<{
  id: ColumnId
  label: string
  accent: string
  todos: Todo[]
  draggingId: string | null
  isOver: boolean
}>()

const emit = defineEmits<{
  dragenter: [colId: ColumnId]
  dragleave: []
  drop: [colId: ColumnId]
  'card-edit': [todo: Todo]
  'card-delete': [id: string]
  'card-dragstart': [todo: Todo]
  'card-dragend': []
}>()

function onDragOver(e: DragEvent) {
  e.preventDefault()
  emit('dragenter', props.id)
}

function onDragLeave(e: DragEvent) {
  const target = e.currentTarget as HTMLElement
  if (!target.contains(e.relatedTarget as Node)) {
    emit('dragleave')
  }
}
</script>

<template>
  <div
    class="column"
    :class="{ 'drag-over': isOver }"
    @dragover="onDragOver"
    @dragleave="onDragLeave"
    @drop="emit('drop', id)"
  >
    <div class="column-header">
      <div class="column-title-row">
        <span class="column-dot" :style="{ background: accent }"></span>
        <h2 class="column-title">{{ label }}</h2>
      </div>
      <span class="column-badge" :style="{ background: accent }">{{ todos.length }}</span>
    </div>

    <div class="card-list">
      <TodoCard
        v-for="todo in todos"
        :key="todo.id"
        :todo="todo"
        :accent="accent"
        :is-dragging="draggingId === todo.id"
        @edit="emit('card-edit', $event)"
        @delete="emit('card-delete', $event)"
        @dragstart="emit('card-dragstart', $event)"
        @dragend="emit('card-dragend')"
      />
      <div v-if="todos.length === 0" class="empty-col">
        <span>Drop tasks here</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.column {
  flex: 1;
  min-width: 0;
  background: #12121f;
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.column.drag-over {
  border-color: rgba(255,255,255,0.25);
  box-shadow: 0 0 0 2px rgba(255,255,255,0.08);
}

.column-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1rem 0.75rem;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.column-title-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.column-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.column-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: #cbd5e1;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.column-badge {
  font-size: 0.75rem;
  font-weight: 700;
  color: #0a0a14;
  padding: 2px 8px;
  border-radius: 999px;
  min-width: 24px;
  text-align: center;
}

.card-list {
  flex: 1;
  padding: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  min-height: 120px;
}

.empty-col {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #334155;
  font-size: 0.8rem;
  border: 2px dashed rgba(255,255,255,0.05);
  border-radius: 8px;
  min-height: 80px;
}
</style>
