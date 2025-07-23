import { useState } from 'react';
import '../../styles/Chat.css'
import ChatHeader from './СhatHeader';
import ChatWithContact from './ChatWithContact';
import ChatInputLine from './ChatInputLine';
import type { IMessage } from './interfaces/IMessage';
import axios from 'axios';

function Chat({ contact }: { contact: IUserContacts | null }) {
    const [messages, setMessages] = useState<IMessage[]>([])

    if (!contact) return (
        <div className="chatWithNone">
            <p>Виберіть контакт</p>
        </div>
    )

    const chatServiceUrl = import.meta.env.VITE_CHAT_SERVICE_URL

    const token = localStorage.getItem('token')
    const user = JSON.parse(localStorage.getItem('user') as string)

    const getMessages = () => {
        axios.get(`${chatServiceUrl}/messages/${user.id}/${contact.contact_id}`, { headers: { Authorization: `Bearer ${token}` } })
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
    }

    return (
        <div className="chat">
            <ChatHeader contact={contact} getMessages={getMessages} />

            <ChatWithContact contact={contact} messages={messages} getMessages={getMessages} />

            <ChatInputLine contact={contact} setMessages={setMessages} />
        </div>
    )
}

export default Chat