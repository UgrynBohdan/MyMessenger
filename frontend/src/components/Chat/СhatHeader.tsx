import axios from "axios"
import { useEffect } from "react"
import type { IMessage } from "./interfaces/IMessage"


function ChatHeader(
    { contact, setMessages }: { contact: IUserContacts, messages: IMessage[], setMessages: (m: IMessage[]) => void }
) {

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

    useEffect(() => {
        getMessages()
    }, [contact])

    return (
        <div className='chatHeader'>
            <h3>Чат з {contact.name}</h3>
            <button onClick={getMessages}>Refresh</button>
        </div>
    )
}

export default ChatHeader