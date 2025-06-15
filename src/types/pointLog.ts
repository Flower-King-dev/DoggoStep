import { Timestamp } from 'firebase/firestore'

interface PointLog {
  id: string // ドキュメントID
  point: number // ポイント数
  createdAt: Timestamp // ポイントが付与された日時
  desc: string // 説明（オプション）
}

export type { PointLog }
