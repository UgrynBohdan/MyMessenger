import dotenv from 'dotenv'
dotenv.config()
import WebSocket from 'ws'
import * as messagesRepository from './db/repositories/messages.repository'
import jwt from 'jsonwebtoken'
import fs from 'fs'
import path from 'path'

const PORT = Number(process.env.SERVER_PORT)
const HOST = process.env.SERVER_HOST as string
const wss = new WebSocket.Server({ port: PORT }, () => {
    console.log(`WebSocket server is available at the link: ws://${HOST}:${PORT}`)
})

const clients = new Map<number, WebSocket>()
const PUBLIC_KEY = fs.readFileSync(path.join(__dirname, './keys/public.pem'), 'utf8')

wss.on("connection", (ws) => {
    let userId: number | null = null;

    ws.on("message", async (msg) => {
        try {
            const data = JSON.parse(msg.toString());

            if (data.type === "auth") {
                const { token } = data
                if (!token) {
                    ws.send(JSON.stringify({ error: "Відсутній токен" }))
                    return
                }
                try {
                    const decoded: any = jwt.verify(token, PUBLIC_KEY)
                    userId = Number(decoded.id)
                    if (clients.has(userId)) {
                        clients.get(userId)?.close();
                    }
                    clients.set(userId, ws);
                    ws.send(JSON.stringify({ message: '✅ Підключення успішне' }))
                    console.log(`🔐 Користувач ${userId} підключився`)
                    return
                } catch (err) {
                    ws.send(JSON.stringify({ error: "Невірний токен!" }))
                    return
                }
            }

            if (data.type === "message") {
                const { from, to, text } = data

                if (typeof from !== "number" || typeof to !== "number" || typeof text !== "string") {
                    ws.send(JSON.stringify({ error: "Невірні дані повідомлення" }));
                    return;
                }

                // зберігаємо в БД
                try {
                    await messagesRepository.createNewMessage(`${from}`, `${to}`, text)
                } catch (err) {
                    console.error(err)
                    clients.get(from)?.send(JSON.stringify({ message: 'Помилка при збереженні повідомлення' }))
                }

                 // надсилаємо повідомлення отримувачу (якщо онлайн)
                try {
                    const response = JSON.stringify(await messagesRepository.findUsersMessages(`${from}`, `${to}`))
                    clients.get(to)?.send(response);
                    clients.get(from)?.send(response); // також собі
                    return
                } catch (err) {
                    console.error(err)
                    clients.get(from)?.send(JSON.stringify({ message: 'Помилка при отриманні повідомлень' }))
                }
            }

        } catch (e) {
            console.error("❌ WebSocket error:", e)
        }
    });

    ws.on("close", () => {
        if (userId) {
            clients.delete(userId);
            console.log(`🔌 Користувач ${userId} відключився`);
        }
    })
})

import express from 'express'
import loggerMiddleware from './middlewares/logger'
import cors from 'cors'
import messagesRouter from './routes/messages.route'
import * as errorsMiddlewares from './middlewares/error'

const app = express()
app.use(express.json())
app.use(loggerMiddleware)
app.use(cors())

app.use(messagesRouter)

app.use(errorsMiddlewares.notFoundMiddleware)
app.use(errorsMiddlewares.errorMiddleware)

// const PORT = Number(process.env.SERVER_PORT)
// const HOST = process.env.SERVER_HOST as string
app.listen(PORT, HOST, () => {
    console.log(`Express server is available at the link: http://${HOST}:${PORT}`)
})