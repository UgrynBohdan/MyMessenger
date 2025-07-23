

function ChatHeader(
    { contact, getMessages }: { contact: IUserContacts, getMessages: () => void }
) {

    return (
        <div className='chatHeader'>
            <h3>Чат з {contact.name}</h3>
            <button onClick={getMessages}>Refresh</button>
        </div>
    )
}

export default ChatHeader