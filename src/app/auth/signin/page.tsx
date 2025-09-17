import Link from 'next/link'
import { login } from '../actions'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>
}) {
  const params = await searchParams
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
          현금 흐름 추적기
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          계정에 로그인하세요
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card>
          <CardHeader>
            <CardTitle>로그인</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              {params?.error && (
                <div className="p-4 rounded-md bg-danger-50 border border-danger-200">
                  <p className="text-sm text-danger-600">{params.error}</p>
                </div>
              )}

              {params?.message && (
                <div className="p-4 rounded-md bg-success-50 border border-success-200">
                  <p className="text-sm text-success-600">{params.message}</p>
                </div>
              )}

              <Input
                label="이메일"
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="your@email.com"
              />

              <Input
                label="비밀번호"
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="••••••••"
              />

              <div className="flex items-center justify-between">
                <div className="text-sm">
                  <Link
                    href="/auth/reset-password"
                    className="font-medium text-primary-600 hover:text-primary-500"
                  >
                    비밀번호를 잊으셨나요?
                  </Link>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full"
                formAction={login}
              >
                로그인
              </Button>

              <div className="text-center">
                <span className="text-sm text-gray-600">
                  계정이 없으신가요?{' '}
                  <Link
                    href="/auth/signup"
                    className="font-medium text-primary-600 hover:text-primary-500"
                  >
                    회원가입
                  </Link>
                </span>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}