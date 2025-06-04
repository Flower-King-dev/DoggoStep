import * as functions from "firebase-functions"
import * as admin from "firebase-admin"
import fetch from "node-fetch"

admin.initializeApp()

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
