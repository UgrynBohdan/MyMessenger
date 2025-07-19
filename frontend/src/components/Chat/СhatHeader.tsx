import { useEffect } from "react"

function ChatHeader(
    { contact, getMessages }: { contact: IUserContacts, getMessages: () => void }
) {
    useEffect(() => {
        getMessages(); // отримати одразу при завантаженні

        const interval = setInterval(() => {
        getMessages();
        }, 3000); // кожні 3 секунди

        return () => clearInterval(interval); // очищення при анмаунті
    }, [contact.contact_id])

    return (
        <div className='chatHeader'>
            <h3>Чат з {contact.name}</h3>
            <button onClick={getMessages}>Refresh</button>
        </div>
    )
}

export default ChatHeader