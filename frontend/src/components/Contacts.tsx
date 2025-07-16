import { useEffect, useState } from "react"
import '../styles/Contacts.css'
import axios from "axios"

function Contacts() {

    useEffect(() => {
        
    }, [])

    const [emailNewContact, setEmailNewContact] = useState('')
    const [errorNewContact, setErrorNewContact] = useState('')

    const addUser = (e: React.FormEvent) => {
        e.preventDefault()

        const token = localStorage.getItem('token')
        const userServiceUrl = import.meta.env.VITE_USER_SERVICE_URL
        
        const postData = {
            contact_email: emailNewContact
        }
        console.log(postData);

        axios.post(`${userServiceUrl}/contacts`, postData, { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => {
            console.log('✅ Контакт додано', res.data)
            setErrorNewContact('')
        })
        .catch((err) => {
            if (err.response) {
                console.error('❌ Помилка сервера:', err.response.data);
                if ((err.response.data.message as string).startsWith('Duplicate entry ')) {
                    setErrorNewContact('У вас вже є цей контакт!')
                } else {
                    setErrorNewContact(err.response.data.message)
                }
            } else {
                console.error('❌ Мережева помилка:', err.message);
            }
        })
    }

    return (
        <div className="contacts">
            <form className="addNewContact" onSubmit={addUser}>
                <div className="inputRow">
                    <input onChange={newContact => setEmailNewContact(newContact.target.value)} type="email" placeholder="Додати контакт (email)" />
                    <button type="submit">Додати</button>
                </div>

                { !(errorNewContact === '') ?
                    <p className="errorNewContact">{errorNewContact}</p> :
                    <></>
                }
            </form>

            

        </div>
    )
}

export default Contacts