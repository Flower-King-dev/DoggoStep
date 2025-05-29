import { Timestamp } from "firebase/firestore"

interface UserData {
  birthday: Timestamp | null
  breed: string
  calorieCount: number
  dailyCount: number,
  dailyStepRewardCount: number,
  dailyStepRewardDoneCount: number
  email: string
  inviteCode: string
  invitedBy: string
  lastLogin: Timestamp | null
  name: string
  point: number
  profilePicture: string
  sex: string
  stepCount: number
  totalLoginCount: number
  isStepShare: boolean
  isLoginBonus: boolean
  personName: string
  phoneNumber: string
  address: string
  postalCode: string
}

export type { UserData }
