import { useState } from 'react';
import '../../styles/Chat.css'
import ChatHeader from './СhatHeader';
import ChatWithContact from './ChatWithContact';
import ChatInputLine from './ChatInputLine';
import type { IMessage } from './interfaces/IMessage';
import { chatGetMessages } from '../../apis/chat';
import type { AxiosResponse } from 'axios';

function Chat({ contact }: { contact: IUserContacts | null }) {
    const [messages, setMessages] = useState<IMessage[]>([])

    if (!contact) return (
        <div className="chatWithNone">
            <p>Виберіть контакт</p>
        </div>
    )

    const user = JSON.parse(localStorage.getItem('user') as string)

    const getMessages = async () => {
        try {
            const res: AxiosResponse = await chatGetMessages(user.id, contact.contact_id)
            setMessages(res.data)
        } catch (err: any) {
            if (err.response) {
                console.error('❌ Помилка сервера:', err.response.data)
            } else {
                console.error('❌ Мережева помилка:', err.message)
            }
        }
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