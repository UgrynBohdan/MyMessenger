import { useState } from 'react';
import '../../styles/Chat.css'
import ChatHeader from './СhatHeader';
import ChatWithContact from './ChatWithContact';
import ChatInputLine from './ChatInputLine';
import type { IMessage } from './interfaces/IMessage';
import { chatGetMessages } from '../../apis/chat';
import type { AxiosResponse } from 'axios';

function Chat({ selectedContact }: { selectedContact: IUserContacts | null }) {
    const [userContactsMessages, setUserContactsMessages] = useState<Map<number, IMessage[]>>(new Map())

    if (!selectedContact) return (
        <div className="chatWithNone">
            <p>Виберіть контакт</p>
        </div>
    )

    const user = JSON.parse(localStorage.getItem('user') as string)

    const getMessages = async () => {
        try {
            const res: AxiosResponse = await chatGetMessages(user.id, selectedContact.contact_id)
            setUserContactsMessages(prev => {
                const newMap = new Map(prev) // копія, щоб React зрозумів, що це новий об'єкт
                newMap.set(selectedContact.contact_id, res.data) // оновлюємо потрібний елемент
                return newMap
            })
            // setMessages(res.data)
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
            <ChatHeader selectedContact={selectedContact} getMessages={getMessages} />

            <ChatWithContact selectedContact={selectedContact} messages={userContactsMessages.get(selectedContact.contact_id)} getMessages={getMessages} />

            <ChatInputLine selectedContact={selectedContact} setUserContactsMessages={setUserContactsMessages} />
        </div>
    )
}

export default Chat