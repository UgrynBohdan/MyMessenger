import WebSocket from 'ws'
import Auth from '../websocket/Auth'
import Message from '../websocket/Message'
import { Server } from 'http'

function WebSocketServer (PORT: number, HOST: string, server: Server) {
    const wss = new WebSocket.Server({ server }, () => {
        console.log(`WebSocket server is available at the link: ws://${HOST}:${PORT}`)
    })

    const clients = new Map<number, WebSocket>()

    wss.on("connection", (ws) => {
        let userId: number | null = null;

        ws.on("message", async (msg) => {
            try {
                const data = JSON.parse(msg.toString())

                switch (data.type) {
                    case "auth":
                        const { token } = data
                        if (!token) {
                            ws.send(JSON.stringify({ error: "Відсутній токен" }))
                            return
                        }

                        try {
                            userId = Auth(token, clients, ws)
                        } catch (err) {
                            ws.send(JSON.stringify({ error: "Невірний токен!" }))
                            throw `Auth error: ${err}`
                        }

                        break


                    case "message":
                        const { from, to, text } = data

                        if (typeof from !== "number" || typeof to !== "number" || typeof text !== "string") {
                            ws.send(JSON.stringify({ error: "❌ Невірні дані повідомлення!" }))
                            break
                        }

                        if (text === '') {
                            ws.send(JSON.stringify({ error: "❌ Повідомлення порожнє!" }))
                            break
                        }

                        if (!clients.has(from)) {
                            ws.send(JSON.stringify({ error: "❌ Таке з'єднання не зареєстровано!" }))
                            break
                        }

                        try {
                            Message(from, to, text, clients)
                        } catch (err) {
                            ws.send(JSON.stringify({ error: '❌ Помилка при збереженні повідомлення!' }))
                            throw `Message error: ${err}`
                        }

                        break
                }

            } catch (err) {
                console.error("❌ WebSocket error:", err)
            }
        });

        ws.on("close", () => {
            if (userId) {
                clients.delete(userId);
                console.log(`🔌 Користувач ${userId} відключився`);
            }
        })

        ws.on("error", (err) => {
            console.error("❌ WebSocket error:", err);
        });
    })
}

export default WebSocketServer