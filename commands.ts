import { WASocket } from "@whiskeysockets/baileys"
import { searchYouTube } from "./youtube"
import { getSystemInfo } from "./system"

const prefix = "A"
const userSearches = new Map<string, any[]>()

export async function handleMessage(sock: WASocket, msg: any, text: string) {

  if (text === "P") {
    const info = getSystemInfo()
    await sock.sendMessage(msg.key.remoteJid, { text: info })
    return
  }

  if (!text.startsWith(prefix)) {
    if (!isNaN(Number(text))) {
      const results = userSearches.get(msg.key.remoteJid)
      if (!results) return

      const index = Number(text) - 1
      const video = results[index]
      if (!video) return

      const url = `https://www.youtube.com/watch?v=${video.id}`

      await sock.sendMessage(msg.key.remoteJid, {
        text: `${video.title}\n${url}`
      })
    }
    return
  }

  const args = text.slice(prefix.length).trim().split(" ")
  const command = args.shift()?.toLowerCase()

  switch (command) {
    case "ping":
      await sock.sendMessage(msg.key.remoteJid, { text: "Pong!" })
      break

    case "ytbuscar":
      const query = args.join(" ")
      if (!query) {
        await sock.sendMessage(msg.key.remoteJid, {
          text: "Usá: Aytbuscar nombre"
        })
        return
      }

      const results = await searchYouTube(query)
      if (!results.length) {
        await sock.sendMessage(msg.key.remoteJid, {
          text: "No encontré resultados"
        })
        return
      }

      userSearches.set(msg.key.remoteJid, results)

      let reply = "Resultados:\n\n"
      results.forEach((v, i) => {
        reply += `${i + 1}. ${v.title}\n`
      })

      reply += "\nRespondé con el número."

      await sock.sendMessage(msg.key.remoteJid, { text: reply })
      break
  }
}