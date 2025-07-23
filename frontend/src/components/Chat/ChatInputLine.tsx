import { useEffect, useRef, useState } from "react"
import type { IMessage } from "./interfaces/IMessage"


function ChatInputLine(
    { contact, setMessages }: { contact: IUserContacts, setMessages: React.Dispatch<React.SetStateAction<IMessage[]>> }
) {
    const [userMessage, setUserMessage] = useState('')
    const ws = useRef<WebSocket | null>(null);

    const chatServiceUrl = import.meta.env.VITE_CHAT_SERVICE_WS_URL

    const token = localStorage.getItem('token')
    const user = JSON.parse(localStorage.getItem('user') as string)

    useEffect(() => {
        const socket = new WebSocket(chatServiceUrl)
        ws.current = socket

        socket.onopen = () => {
            console.log('✅ З’єднання встановлено')
            socket.send(JSON.stringify({ type: 'auth', token }))
        }

        socket.onmessage = (event) => {
            const data = JSON.parse(event.data)
            console.log('📩 Отримано повідомлення:', data)
            
            if (data.type === 'message') {
                const { from, to, text } = data
                setMessages((prev) => [...prev, { from, to, text }])
            }
        }

        socket.onerror = (err) => {
            console.error('❌ WebSocket error:', err)
        }

        socket.onclose = () => {
            console.log('🔌 З’єднання закрите')
        }

        return () => {
            socket.close()
        }
    }, [token])


    const sendMessage = (e: React.FormEvent) => {
        e.preventDefault()

        if (!ws.current || ws.current.readyState !== WebSocket.OPEN) return

        ws.current.send(JSON.stringify({
            type: 'message',
            from: user.id,
            to: contact.contact_id,
            text: userMessage
        }))

        setUserMessage('')
    }

    return (
        <form className='inputLine' onSubmit={sendMessage}>
            <input
                placeholder='Текст...'
                onChange={text => setUserMessage(text.target.value)}
                value={userMessage}
            />
            <button type='submit'>Надіслати</button>
        </form>
    )
}

export default ChatInputLine