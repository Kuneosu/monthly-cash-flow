// 화폐 포맷팅 유틸리티
export const formatCurrency = (amount: number, currency: string = 'KRW'): string => {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

// 숫자 포맷팅 (천 단위 구분)
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('ko-KR').format(num)
}

// 통화 기호 제거하고 숫자만 반환
export const parseCurrency = (value: string): number => {
  const cleaned = value.replace(/[^\d.-]/g, '')
  return parseFloat(cleaned) || 0
}

// 화폐 입력 시 자동 포맷팅
export const formatCurrencyInput = (value: string): string => {
  const num = parseCurrency(value)
  if (isNaN(num)) return ''
  return formatNumber(num)
}