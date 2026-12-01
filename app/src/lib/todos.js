// Where the todos are kept: the `todos` table in the Supabase database.
//
// The database's row level security checks who is signed in and only hands
// back that person's rows, so none of these functions need to send user_id.

import { supabase } from './supabase.js'

export async function listTodos() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) throw error
  return data
}

export async function addTodo(title) {
  const { data, error } = await supabase
    .from('todos')
    .insert({ title })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateTodo(id, changes) {
  const { error } = await supabase.from('todos').update(changes).eq('id', id)

  if (error) throw error
}

export async function deleteTodo(id) {
  const { error } = await supabase.from('todos').delete().eq('id', id)

  if (error) throw error
}
