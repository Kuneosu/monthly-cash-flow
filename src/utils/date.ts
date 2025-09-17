// 날짜 포맷팅 유틸리티
export const formatDate = (date: string | Date, format: 'short' | 'long' | 'month-year' = 'short'): string => {
  const d = typeof date === 'string' ? new Date(date) : date

  switch (format) {
    case 'short':
      return d.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      })
    case 'long':
      return d.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long',
      })
    case 'month-year':
      return d.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
      })
    default:
      return d.toLocaleDateString('ko-KR')
  }
}

// 현재 월의 시작일과 끝일 반환
export const getCurrentMonthRange = (): { start: Date; end: Date } => {
  const now = new Date()
  const start = new Date(now.getFullYear(), now.getMonth(), 1)
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0)
  return { start, end }
}

// 특정 월의 시작일과 끝일 반환
export const getMonthRange = (year: number, month: number): { start: Date; end: Date } => {
  const start = new Date(year, month, 1)
  const end = new Date(year, month + 1, 0)
  return { start, end }
}

// 날짜를 ISO 문자열로 변환 (시간 제거)
export const toDateString = (date: Date): string => {
  return date.toISOString().split('T')[0]
}

// ISO 문자열을 Date 객체로 변환
export const fromDateString = (dateString: string): Date => {
  return new Date(dateString + 'T00:00:00.000Z')
}