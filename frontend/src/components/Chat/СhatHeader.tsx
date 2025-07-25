

function ChatHeader(
    { selectedContact, getMessages }: { selectedContact: IUserContacts, getMessages: () => void }
) {

    return (
        <div className='chatHeader'>
            <h3>Чат з {selectedContact.name}</h3>
            <button onClick={getMessages}>Refresh</button>
        </div>
    )
}

export default ChatHeader