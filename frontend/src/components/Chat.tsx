import React, { useEffect, useRef, useState } from 'react';
import '../styles/Chat.css'
import axios from 'axios';

function Chat({ contact }: { contact: IUserContacts | null }) {
    const [messages, setMessages] = useState<string[]>([])
    const messagesEndRef = useRef<HTMLDivElement | null>(null);
    const chatServiceUrl = import.meta.env.VITE_CHAT_SERVICE_URL
    const [userMessage, setUserMessage] = useState('')

    const token = localStorage.getItem('token')
    const user = JSON.parse(localStorage.getItem('user') as string)

    useEffect(() => {
        // getMessages()
        // Кожного разу при зміні messages — скролимо до низу
        messagesEndRef.current?.scrollIntoView({ behavior: 'instant' });
    }, [messages])

    if (!contact) return (
        <div className="chatWithNone">
            <p>Виберіть контакт</p>
        </div>
    )

    const getMessages = () => {
        axios.get(`${chatServiceUrl}/messages/${user.id}/${(contact as any).contact_id}`, { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => {
            console.log('✅ Дані отримано', res.data)
            setMessages(res.data)
        })
        .catch((err) => {
            if (err.response) {
                console.error('❌ Помилка сервера:', err.response.data)
            } else {
                console.error('❌ Мережева помилка:', err.message)
            }
        })
        .finally(() => {
            // setTimeout(() => {
            //     getMessages()
            // }, 5000)
        })
    }

    const sendMessage = (e: React.FormEvent) => {
        e.preventDefault()
        
        const messageSendToContact = {
            from: user.id,
            to: contact.contact_id,
            text: userMessage
        }
        axios.post(`${chatServiceUrl}/messages`, messageSendToContact, { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => {
            console.log('✅ Повідомлення надіслано', res.data)
            setUserMessage('')
        })
        .catch((err) => {
            if (err.response) {
                console.error('❌ Помилка сервера:', err.response.data)
            } else {
                console.error('❌ Мережева помилка:', err.message)
            }
        })
        .finally(() => {
            getMessages()
        })
    }

    return (
        <div className="chat">
            <div className='chatHeader'>
                <h3>Чат з {contact.name}</h3>
                <button onClick={getMessages}>Refresh</button>
            </div>

            <div className='chatWithContact'>
                {messages.map((_, i) => (
                    <div key={i} className='messagesWrapper'>
                        { user.id === Number((messages[i] as any).from) ?
                            <>
                                <p className='userMessageHeader'>{user.name}:</p>
                                <p className='userMessage'>{(messages[i] as any).text}</p>
                            </>

                            :

                            <>
                                <p className='contactMessageHeader'>{contact.name}:</p>
                                <p className='contactMessage'>{(messages[i] as any).text}</p>
                            </>
                        }
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <form className='inputLine' onSubmit={sendMessage}>
                <input
                    placeholder='Текст...'
                    onChange={text => setUserMessage(text.target.value)}
                    value={userMessage}
                />
                <button type='submit'>Надіслати</button>
            </form>
        </div>
    )
}

export default Chat