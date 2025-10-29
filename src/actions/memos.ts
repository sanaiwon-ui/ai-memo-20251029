'use server'

import { revalidatePath } from 'next/cache'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { Memo, MemoFormData } from '@/types/memo'

// Supabase 데이터베이스 Row를 Memo 타입으로 변환
function mapDbRowToMemo(row: any): Memo {
  return {
    id: row.id,
    title: row.title,
    content: row.content,
    category: row.category,
    tags: row.tags || [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}

// 모든 메모 가져오기
export async function getMemos(): Promise<Memo[]> {
  const supabase = createServerSupabaseClient()

  const { data, error } = await supabase
    .from('memos')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching memos:', error)
    throw new Error('Failed to fetch memos')
  }

  return data.map(mapDbRowToMemo)
}

// 특정 메모 가져오기
export async function getMemoById(id: string): Promise<Memo | null> {
  const supabase = createServerSupabaseClient()

  const { data, error } = await supabase
    .from('memos')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('Error fetching memo:', error)
    return null
  }

  return mapDbRowToMemo(data)
}

// 메모 생성
export async function createMemo(formData: MemoFormData): Promise<Memo> {
  const supabase = createServerSupabaseClient()

  const { data, error } = await supabase
    .from('memos')
    .insert({
      title: formData.title,
      content: formData.content,
      category: formData.category,
      tags: formData.tags,
    })
    .select()
    .single()

  if (error) {
    console.error('Error creating memo:', error)
    throw new Error('Failed to create memo')
  }

  revalidatePath('/')
  return mapDbRowToMemo(data)
}

// 메모 업데이트
export async function updateMemo(
  id: string,
  formData: MemoFormData
): Promise<Memo> {
  const supabase = createServerSupabaseClient()

  const { data, error } = await supabase
    .from('memos')
    .update({
      title: formData.title,
      content: formData.content,
      category: formData.category,
      tags: formData.tags,
    })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Error updating memo:', error)
    throw new Error('Failed to update memo')
  }

  revalidatePath('/')
  return mapDbRowToMemo(data)
}

// 메모 삭제
export async function deleteMemo(id: string): Promise<void> {
  const supabase = createServerSupabaseClient()

  const { error } = await supabase.from('memos').delete().eq('id', id)

  if (error) {
    console.error('Error deleting memo:', error)
    throw new Error('Failed to delete memo')
  }

  revalidatePath('/')
}

// 카테고리별 메모 가져오기
export async function getMemosByCategory(category: string): Promise<Memo[]> {
  if (category === 'all') {
    return getMemos()
  }

  const supabase = createServerSupabaseClient()

  const { data, error } = await supabase
    .from('memos')
    .select('*')
    .eq('category', category)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching memos by category:', error)
    throw new Error('Failed to fetch memos by category')
  }

  return data.map(mapDbRowToMemo)
}

// 메모 검색
export async function searchMemos(query: string): Promise<Memo[]> {
  const supabase = createServerSupabaseClient()

  const { data, error } = await supabase
    .from('memos')
    .select('*')
    .or(`title.ilike.%${query}%,content.ilike.%${query}%`)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error searching memos:', error)
    throw new Error('Failed to search memos')
  }

  return data.map(mapDbRowToMemo)
}

// 모든 메모 삭제
export async function clearAllMemos(): Promise<void> {
  const supabase = createServerSupabaseClient()

  const { error } = await supabase.from('memos').delete().neq('id', '')

  if (error) {
    console.error('Error clearing all memos:', error)
    throw new Error('Failed to clear all memos')
  }

  revalidatePath('/')
}

