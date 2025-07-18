import { useEffect, useState } from "react"
import '../styles/Contacts.css'
import axios from "axios"

function Contacts({ onSelectContact }: { onSelectContact: (c: IUserContacts) => void }) {
    const token = localStorage.getItem('token')
    const userServiceUrl = import.meta.env.VITE_USER_SERVICE_URL

    const [emailNewContact, setEmailNewContact] = useState('')

    const [userContacts, setUserContacts] = useState<IUserContacts[]>([])

    const [errorNewContact, setErrorNewContact] = useState('')
    const [reloadContacts, setReloadContacts] = useState(false)


    useEffect(() => {
        axios.get(`${userServiceUrl}/contacts`, { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => {
            console.log('✅ Контакти отримано', res.data)
            setUserContacts(res.data.rows)
        })
        .catch((err) => {
            if (err.response) {
                console.error('❌ Помилка сервера:', err.response.data);
            } else {
                console.error('❌ Мережева помилка:', err.message);
            }
        })
    }, [reloadContacts])

    const addUser = (e: React.FormEvent) => {
        e.preventDefault()
        
        const postData = {
            contact_email: emailNewContact
        }
        console.log(postData);

        axios.post(`${userServiceUrl}/contacts`, postData, { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => {
            console.log('✅ Контакт додано', res.data)
            setErrorNewContact('')
            setReloadContacts(prev => !prev); // перезапускає useEffect
        })
        .catch((err) => {
            if (err.response) {
                console.error('❌ Помилка сервера:', err.response.data);
                if ((err.response.data.message as string).startsWith('Duplicate entry ')) {
                    setErrorNewContact('У вас вже є цей контакт!')
                    // setTimeout(() => {
                    //     setErrorNewContact('')
                    // }, 3000)

                } else {
                    setErrorNewContact(err.response.data.message)
                    // setTimeout(() => {
                    //     setErrorNewContact('')
                    // }, 5000)
                }
            } else {
                console.error('❌ Мережева помилка:', err.message)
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
            
            <div className="contactsList">
                {userContacts.map(contact => (
                    <button key={contact.contact_id} className="contactCard" onClick={() => onSelectContact(contact)}>
                        <p></p>
                        <h3 className="contactCardName">{contact.name}</h3>
                    </button>
                ))}
            </div>

        </div>
    )
}

export default Contacts