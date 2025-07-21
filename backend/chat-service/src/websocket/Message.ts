import * as messagesRepository from '../db/repositories/messages.repository'
import WebSocket from 'ws'

async function Message(from: number, to: number, text: string, clients: Map<number, WebSocket>) {
    // зберігаємо в БД
    // throw new Error("Тест")
    const newMessage = await messagesRepository.createNewMessage(from, to, text)

    // надсилаємо повідомлення отримувачу (якщо онлайн)
    const response = JSON.stringify({
        type: "message",
        from,
        to,
        text,
        created_at: (newMessage as any).created_at
    });

    clients.get(to)?.send(response);
    clients.get(from)?.send(response); // також собі
}

export default Message