import { useEffect, useRef, useState } from "react"


function ChatInputLine(
    { contact }: { contact: IUserContacts }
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
    // const sendMessage = (e: React.FormEvent) => {
    //     e.preventDefault()
        
    //     const messageSendToContact = {
    //         from: user.id,
    //         to: contact.contact_id,
    //         text: userMessage
    //     }
    //     axios.post(`${chatServiceUrl}/messages`, messageSendToContact, { headers: { Authorization: `Bearer ${token}` } })
    //     .then((res) => {
    //         console.log('✅ Повідомлення надіслано', res.data)
    //         setUserMessage('')
    //         getMessages()
    //     })
    //     .catch((err) => {
    //         if (err.response) {
    //             console.error('❌ Помилка сервера:', err.response.data)
    //         } else {
    //             console.error('❌ Мережева помилка:', err.message)
    //         }
    //     })
    // }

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