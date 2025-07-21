import jwt from 'jsonwebtoken'
import fs from 'fs'
import path from 'path'
import WebSocket from 'ws'

const PUBLIC_KEY = fs.readFileSync(path.join(__dirname, '../keys/public.pem'), 'utf8')

function Auth(token: string, clients: Map<number, WebSocket>, ws: WebSocket) {
    // throw new Error("Тест №2")
    const decoded: any = jwt.verify(token, PUBLIC_KEY)
    const userId = Number(decoded.id)
    if (clients.has(userId)) {
        clients.get(userId)?.close()
    }
    clients.set(userId, ws);
    ws.send(JSON.stringify({ message: '✅ Підключення успішне' }))
    console.log(`🔐 Користувач ${userId} підключився`)

    return userId
}

export default Auth