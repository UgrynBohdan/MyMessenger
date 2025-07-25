import { useEffect, useState } from "react"
import Header from "../components/Header"
import '../styles/Profile.css'
import { useNavigate } from "react-router-dom"
import Contacts from "../components/Contacts"
import Chat from "../components/Chat/Chat"

function Profile() {
    const navigate = useNavigate()
    const [selectedContact, setSelectedContact] = useState<IUserContacts | null>(null)

    useEffect(() => {
        const token = localStorage.getItem('token')
        
        if (!token) {
            navigate('/signin', { replace: true })
            return
        }
    }, [])

    const user = JSON.parse(localStorage.getItem('user') as string)

    return (
        <>
            <Header />

            <div className="profile">
                <div className="left">
                    <div className="userInfo">{user?.name}</div>
                    <Contacts onSelectContact={setSelectedContact} />
                </div>
                
                <Chat selectedContact={selectedContact} />
            </div>
        </>
    )
}

export default Profile