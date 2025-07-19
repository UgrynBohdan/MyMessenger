import { useEffect, useRef } from "react"
import type { IMessage } from "./interfaces/IMessage";


function ChatWithContact(
    { contact, messages }: { contact: IUserContacts, messages: IMessage[] }
) {
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'instant' })
    }, [messages])

    const user = JSON.parse(localStorage.getItem('user') as string)

    return (
        <div className='chatWithContact'>
            {messages.map((msg, i) => (
                <div key={i} className='messagesWrapper'>
                    {user.id === Number(msg.from) ? (
                        <>
                            <p className='userMessageHeader'>{user.name}:</p>
                            <p className='userMessage'>{msg.text}</p>
                        </>
                    ) : (
                        <>
                            <p className='contactMessageHeader'>{contact.name}:</p>
                            <p className='contactMessage'>{msg.text}</p>
                        </>
                    )}
                </div>
            ))}
            <div ref={messagesEndRef} />
        </div>
    )
}

export default ChatWithContact