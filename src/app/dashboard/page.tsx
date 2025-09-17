import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/signin')
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">대시보드</h1>
          <p className="mt-2 text-gray-600">현금 흐름을 추적하고 관리하세요</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">환영합니다!</h2>
          <p className="text-gray-600 mb-4">
            안녕하세요, {user.email}님! 현금 흐름 추적기에 오신 것을 환영합니다.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">수입 추가</h3>
              <p className="text-blue-700 text-sm">월간 수입을 기록하여 현금 흐름을 추적하세요</p>
            </div>

            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="font-semibold text-red-900 mb-2">지출 관리</h3>
              <p className="text-red-700 text-sm">지출 내역을 카테고리별로 분류하고 관리하세요</p>
            </div>

            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2">월간 리포트</h3>
              <p className="text-green-700 text-sm">현금 흐름 패턴을 분석하고 트렌드를 확인하세요</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
