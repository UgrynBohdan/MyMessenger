import { useEffect, useState } from "react"
import '../styles/Contacts.css'
import { userGetContacts, userPostContacts } from "../apis/user"
import { useNavigate } from "react-router-dom"

function Contacts({ onSelectContact }: { onSelectContact: (c: IUserContacts) => void }) {
    const [emailNewContact, setEmailNewContact] = useState('')

    const navigate = useNavigate()

    const [userContacts, setUserContacts] = useState<IUserContacts[]>([])

    const [errorNewContact, setErrorNewContact] = useState('')
    const [reloadContacts, setReloadContacts] = useState(false)

    useEffect(() => {
        userGetContacts()
        .then((res) => setUserContacts(res.data.rows))
        .catch((err: any) => {
            if (err.response) {
                if (err.response.data.message === 'Invalid token') {
                    console.error('❌ Invalid token!')
                    localStorage.clear()
                    console.log('Дані очищено!')
                    navigate('/signin', { replace: true })
                    return
                }
                console.error('❌ Помилка сервера:', err.response.data)
            } else {
                console.error('❌ Мережева помилка:', err.message)
            }
        })

    }, [reloadContacts])

    const addUser = async (e: React.FormEvent) => {
        e.preventDefault()
        
        const postData = {
            contact_email: emailNewContact
        }
        console.log(postData);

        try {
            await userPostContacts(postData)

            setErrorNewContact('')
            setReloadContacts(prev => !prev) // перезапускає useEffect

        } catch (err: any) {
            if (err.response) {
                console.error('❌ Помилка сервера:', err.response.data);
                if ((err.response.data.message as string).startsWith('Duplicate entry ')) {
                    setErrorNewContact('У вас вже є цей контакт!')
                } else {
                    setErrorNewContact(err.response.data.message)
                }
            } else {
                console.error('❌ Мережева помилка:', err.message)
            }
        }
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
                {userContacts ? (
                    userContacts.map(contact => (
                        <button key={contact.contact_id} className="contactCard" onClick={() => onSelectContact(contact)}>
                            <p></p>
                            <h3 className="contactCardName">{contact.name}</h3>
                        </button>
                    ))) : (
                        <p>Loading contacts...</p>
                    )
                }
            </div>

        </div>
    )
}

export default Contacts