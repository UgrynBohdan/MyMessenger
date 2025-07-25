import { useEffect, useRef } from "react"
import type { IMessage } from "./interfaces/IMessage";


function ChatWithContact(
    { selectedContact, messages, getMessages }: { selectedContact: IUserContacts, messages: IMessage[] | undefined, getMessages: () => void }
) {
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        getMessages(); // отримати одразу при завантаженні

        const interval = setInterval(() => {
        getMessages();
        }, 20000); // кожні 20 секунди

        return () => clearInterval(interval); // очищення при анмаунті
    }, [selectedContact.contact_id])

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'instant' })
    }, [messages])

    const user = JSON.parse(localStorage.getItem('user') as string)

    return (
        <div className='chatWithContact'>
            {messages ?
                messages.map((msg, i) => (
                    <div key={i} className='messagesWrapper'>
                        {user.id === Number(msg.from) ? (
                            <>
                                <p className='userMessageHeader'>{user.name}:</p>
                                <p className='userMessage'>{msg.text}</p>
                            </>
                        ) : (
                            <>
                                <p className='contactMessageHeader'>{selectedContact.name}:</p>
                                <p className='contactMessage'>{msg.text}</p>
                            </>
                        )}
                    </div>
                ))
                :
                <p>Відправте своє перше повідомлення!</p>
            }
            <div ref={messagesEndRef} />
        </div>
    )
}

export default ChatWithContact