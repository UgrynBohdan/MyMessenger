import React, { useEffect, useRef, useState } from 'react';
import '../styles/Chat.css'
import axios from 'axios';

function Chat({ contact }: { contact: IUserContacts | null }) {
    const [messages, setMessages] = useState<string[]>([])
    const messagesEndRef = useRef<HTMLDivElement | null>(null);
    const chatServiceUrl = import.meta.env.VITE_CHAT_SERVICE_URL

    const token = localStorage.getItem('token')
    const user = JSON.parse(localStorage.getItem('user') as string)

    useEffect(() => {
        // getMessages()
        // Кожного разу при зміні messages — скролимо до низу
        messagesEndRef.current?.scrollIntoView({ behavior: 'instant' });
    }, [/* messages */]);

    if (!contact) return (
        <div className="chatWithNone">
            <p>Виберіть контакт</p>
        </div>
    )

    const getMessages = () => {
        console.log(user.id, contact.contact_id);
        
        axios.get(`${chatServiceUrl}/messages/${user.id}/${contact.contact_id}`, { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => {
            console.log('✅ Дані успішно отримано', res.data)
            setMessages(res.data)
        })
        .catch((err) => {
            if (err.response) {
                console.error('❌ Помилка сервера:', err.response.data)
            } else {
                console.error('❌ Мережева помилка:', err.message)
            }
        })
    }

    const sendMessage = (e: React.FormEvent) => {
        e.preventDefault()
        getMessages()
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
                <input placeholder='Текст...' />
                <button type='submit'>Надіслати</button>
            </form>
        </div>
    )
}

export default Chat