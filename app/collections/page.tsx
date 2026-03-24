import { Suspense } from 'react'
import CollectionsClient from './collections-client'

export default function CollectionsPage() {
  // useSearchParams() 在预渲染阶段会触发 Suspense bailout
  // 所以必须用 Suspense 边界包裹，保证 next build 能导出成功
  return (
    <Suspense fallback={null}>
      <CollectionsClient />
    </Suspense>
  )
}
