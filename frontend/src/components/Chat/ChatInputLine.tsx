import { useEffect, useRef, useState } from "react"
import type { IMessage } from "./interfaces/IMessage"


function ChatInputLine(
    { selectedContact, setUserContactsMessages }: { selectedContact: IUserContacts, setUserContactsMessages: React.Dispatch<React.SetStateAction<Map<number, IMessage[]>>> }
) {
    const [userMessage, setUserMessage] = useState('')
    const [inputError, setInputError] = useState('Текст...')
    const ws = useRef<WebSocket | null>(null)

    const chatServiceUrl = import.meta.env.VITE_GATEWAY_ORIGIN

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

                const contactId = user.id === from ? to : from

                setUserContactsMessages(prev => {
                    const newMap = new Map(prev) // копія, щоб React зрозумів, що це новий об'єкт
                    const oldMessages = newMap.get(contactId) || [] // якщо нема — беремо порожній масив
                    newMap.set(contactId, [...oldMessages, { from, to, text }]) // додаємо нове повідомлення
                    return newMap
                })
            } else if (data.error) {
                console.error(data.error)
                setInputError(data.error)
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
            to: selectedContact.contact_id,
            text: userMessage
        }))

        setUserMessage('')
    }

    return (
        <form className='inputLine' onSubmit={sendMessage}>
            <input
                placeholder={inputError}
                onChange={text => {
                    setUserMessage(text.target.value)
                    setInputError('Текст...')
                }}
                value={userMessage}
            />
            <button type='submit'>Надіслати</button>
        </form>
    )
}

export default ChatInputLine