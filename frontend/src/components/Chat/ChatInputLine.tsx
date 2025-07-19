import axios from "axios"
import { useState } from "react"


function ChatInputLine(
    { contact, getMessages }: { contact: IUserContacts, getMessages: () => void }
) {
    const [userMessage, setUserMessage] = useState('')

    const chatServiceUrl = import.meta.env.VITE_CHAT_SERVICE_URL

    const token = localStorage.getItem('token')
    const user = JSON.parse(localStorage.getItem('user') as string)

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
            getMessages()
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
        <form className='inputLine' onSubmit={sendMessage}>
            <input
                placeholder='Текст...'
                onChange={text => setUserMessage(text.target.value)}
                value={userMessage}
            />
            <button type='submit'>Надіслати</button>
        </form>
    )
}

export default ChatInputLine