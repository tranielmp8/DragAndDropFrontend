import { computed, ref } from 'vue'
import type { ColumnId, Todo } from '../types'

interface UpdateTodoData {
  title?: string
  description?: string
  status?: string
}

export function useTodos() {
  const todos = ref<Todo[]>([])
  const error = ref<string | null>(null)

  const byStatus = computed(() => {
    const map: Record<ColumnId, Todo[]> = { todo: [], in_progress: [], complete: [] }
    for (const t of todos.value) map[t.status as ColumnId].push(t)
    return map
  })

  async function fetchTodos() {
    try {
      const res = await fetch('/api/todos')
      if (!res.ok) throw new Error()
      todos.value = await res.json()
    } catch {
      error.value = 'Could not connect to the server.'
    }
  }

  async function createTodo(title: string, description: string) {
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description: description || undefined }),
    })
    const created: Todo = await res.json()
    todos.value.unshift(created)
  }

  async function updateTodo(id: string, data: UpdateTodoData) {
    const res = await fetch(`/api/todos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    const updated: Todo = await res.json()
    const idx = todos.value.findIndex(t => t.id === updated.id)
    if (idx !== -1) todos.value[idx] = updated
  }

  async function deleteTodo(id: string) {
    await fetch(`/api/todos/${id}`, { method: 'DELETE' })
    todos.value = todos.value.filter(t => t.id !== id)
  }

  return { todos, error, byStatus, fetchTodos, createTodo, updateTodo, deleteTodo }
}
