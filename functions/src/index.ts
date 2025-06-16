import * as functions from "firebase-functions"
import * as admin from "firebase-admin"
import fetch from "node-fetch"

admin.initializeApp()

export const helloWorld = functions.https.onRequest((request, response) => {
  response.send("Hello from Firebase!")
})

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
