'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export async function login(formData: FormData) {
  const supabase = await createClient()

  // Type-casting here for convenience
  // In practice, you should validate your inputs
  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    redirect('/auth/signin?error=Could not authenticate user')
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  console.log('Attempting signup with:', { email: data.email })

  const { data: authData, error } = await supabase.auth.signUp({
    ...data,
    options: {
      emailRedirectTo: undefined // 이메일 확인 비활성화
    }
  })

  console.log('Signup response:', { authData, error })

  if (error) {
    console.error('Signup error:', error)
    redirect(`/auth/signup?error=${encodeURIComponent(error.message)}`)
  }

  if (authData.user) {
    console.log('User created successfully:', authData.user.id)

    // 사용자 프로필 및 카테고리 생성 (RLS 우회 함수 사용)
    try {
      console.log('Creating user profile and categories...')
      const { data: setupResult, error: setupError } = await supabase.rpc('create_user_profile_and_categories', {
        user_id: authData.user.id,
        user_email: authData.user.email
      })

      if (setupError) {
        console.error('User setup error:', setupError)
      } else {
        console.log('User setup result:', setupResult)
      }
    } catch (setupError) {
      console.error('Error during user setup:', setupError)
    }
  }

  // 사용자가 성공적으로 생성되었으면 자동 로그인 처리
  if (authData.user && authData.session) {
    console.log('Session created, redirecting to dashboard...')
    revalidatePath('/', 'layout')
    redirect('/dashboard')
  } else {
    console.log('No session created, redirecting to signin...')
    redirect('/auth/signin?message=회원가입이 완료되었습니다. 로그인해주세요.')
  }
}

export async function signOut() {
  const supabase = await createClient()

  const { error } = await supabase.auth.signOut()

  if (error) {
    redirect('/error')
  }

  revalidatePath('/', 'layout')
  redirect('/')
}