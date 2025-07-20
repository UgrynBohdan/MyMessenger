import dotenv from 'dotenv'
dotenv.config()
import WebSocket from 'ws'
import * as messagesRepository from './db/repositories/messages.repository'

const PORT = Number(process.env.SERVER_PORT)
const HOST = process.env.SERVER_HOST as string
const ws = new WebSocket.Server({ host: HOST, port: PORT })

ws.on("connection", (socket) => {
    console.log("🔌 Клієнт підключився")

    socket.on("message", async (msg) => {
        const parseMsg = JSON.parse(msg.toString())
        console.log("📨 Повідомлення:", parseMsg);

        const { user1, user2 } = parseMsg

        const messages = await messagesRepository.findUsersMessages(user1, user2)
        console.log(messages);
        
        
        ws.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(JSON.stringify(messages))
            }
        })
    })

    socket.on("close", () => {
        console.log("❌ Клієнт відключився")
    })
});