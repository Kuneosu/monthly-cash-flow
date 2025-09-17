import Link from 'next/link'
import { signup } from '../actions'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export default async function SignUpPage({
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
          새 계정을 만드세요
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card>
          <CardHeader>
            <CardTitle>회원가입</CardTitle>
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
                autoComplete="new-password"
                required
                placeholder="••••••••"
                className="min-w-0"
              />

              <div className="text-xs text-gray-500">
                비밀번호는 최소 6자 이상이어야 합니다.
              </div>

              <Button
                type="submit"
                className="w-full"
                formAction={signup}
              >
                회원가입
              </Button>

              <div className="text-center">
                <span className="text-sm text-gray-600">
                  이미 계정이 있으신가요?{' '}
                  <Link
                    href="/auth/signin"
                    className="font-medium text-primary-600 hover:text-primary-500"
                  >
                    로그인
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