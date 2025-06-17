import * as functions from "firebase-functions"
import * as admin from "firebase-admin"
import fetch from "node-fetch"

admin.initializeApp()

// Slack通知のためのWebhook URL
const SLACK_WEBHOOK_URL = "https://hooks.slack.com/services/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"

export const notifySlackOnExchange = functions.https.onCall(async (data) => {
  const { userId, userName, rewardName, postalCode, address, phoneNumber, email } = data.data

  const message = {
    text:
      "🎁 商品交換リクエスト\n" +
      `商品: ${rewardName}\n` +
      `ユーザー名: ${userName}\n` +
      `ユーザーID: ${userId}\n` +
      `郵便番号: ${postalCode}\n` +
      `住所: ${address}\n` +
      `メールアドレス: ${email}\n` +
      `電話番号: ${phoneNumber}`
  }

  await fetch(SLACK_WEBHOOK_URL, {
    method: "POST",
    body: JSON.stringify(message),
    headers: { "Content-Type": "application/json" }
  })

  return { result: "ok" }
})

// ユニークな招待コードの作成
const generateRandomCode = (length = 6): string => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let code = ''
  for (let i = 0; i < length; i++) {
    code += characters.charAt(Math.floor(Math.random() * characters.length))
  }
  return code
}
export const generateUniqueInviteCode = functions.https.onCall(async (request) => {
  const uid = request.auth?.uid
  if (!uid) {
    throw new functions.https.HttpsError("unauthenticated", "認証が必要です")
  }
  const usersRef = admin.firestore().collection("users")
  let unique = false
  let code = ""

  while (!unique) {
    code = generateRandomCode()

    const snapshot = await usersRef.where("inviteCode", "==", code).get()
    if (snapshot.empty) {
      unique = true
    }
  }

  if (!unique) {
    throw new functions.https.HttpsError("internal", "ユニークなコードを生成できませんでした")
  }

  return { inviteCode: code }
})

export const checkInvitedByExists = functions.https.onCall(async (data) => {
  const { invitedBy } = data.data
  if (!invitedBy) return { userId: null }
  const usersRef = admin.firestore().collection("users")
  const q = usersRef.where("inviteCode", "==", invitedBy)
  const snapshot = await q.get()
  const inviteReward = 1000

  if (!snapshot.empty) {
    // 1件だけのはず
    const userDoc = snapshot.docs[0]
    const userId = userDoc.id
    const ref = usersRef.doc(userId)
    const pointLogRef = ref.collection("pointLog")

    // 現在のポイントを取得
    const currentPoint = userDoc.data().point || 0

    // ポイントを加算
    await ref.set({ point: currentPoint + inviteReward }, { merge: true })

    // ポイントログを追加
    await pointLogRef.add({
      point: inviteReward,
      createdAt: admin.firestore.Timestamp.now(),
      desc: "招待コード入力によるポイント付与"
    })

    return { userId }
  }
  return { userId: null }
})

// ユーザーとそのサブコレクションを削除する関数
export const deleteUserWithSubcollections = functions.https.onCall(async (data) => {
  const { userId } = data.data
  const userRef = admin.firestore().collection("users").doc(userId)

  // サブコレクション(pointLog)の全ドキュメントを取得
  const pointLogSnap = await userRef.collection("pointLog").get()
  const docs = pointLogSnap.docs

  // 500件ずつバッチで削除
  while (docs.length > 0) {
    const batch = admin.firestore().batch()
    docs.splice(0, 500).forEach(doc => batch.delete(doc.ref))
    await batch.commit()
  }

  // ユーザードキュメント本体を削除
  await userRef.delete()

  return { result: "deleted" }
})
