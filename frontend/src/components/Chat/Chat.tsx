import { useState } from 'react';
import '../../styles/Chat.css'
import ChatHeader from './СhatHeader';
import ChatWithContact from './ChatWithContact';
import ChatInputLine from './ChatInputLine';
import type { IMessage } from './interfaces/IMessage';

function Chat({ contact }: { contact: IUserContacts | null }) {
    const [messages, setMessages] = useState<IMessage[]>([])

    if (!contact) return (
        <div className="chatWithNone">
            <p>Виберіть контакт</p>
        </div>
    )

    return (
        <div className="chat">
            <ChatHeader contact={contact} messages={messages} setMessages={setMessages} />

            <ChatWithContact contact={contact} messages={messages} />

            <ChatInputLine contact={contact} />
        </div>
    )
}

export default Chat