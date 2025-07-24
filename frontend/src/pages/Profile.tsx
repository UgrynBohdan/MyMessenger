import { useEffect, useState } from "react"
import Header from "../components/Header"
import '../styles/Profile.css'
import { useNavigate } from "react-router-dom"
import Contacts from "../components/Contacts"
import Chat from "../components/Chat/Chat"

function Profile() {
    const navigate = useNavigate()
    const [selectedContact, setSelectedContact] = useState<IUserContacts | null>(null)
    const user = JSON.parse(localStorage.getItem('user') as string)

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/signin', { replace: true })
            return
        }
    }, [])

    return (
        <>
            <Header />

            <div className="profile">
                <div className="left">
                    <div className="userInfo">{user.name}</div>
                    <Contacts onSelectContact={setSelectedContact} />
                </div>
                
                <Chat contact={selectedContact} />
            </div>
        </>
    )
}

export default Profile