function ChatHeader({ name }) {

    return (
        <div className="chat-header">

            <div className="chat-avatar">
                {name.charAt(0)}
            </div>

            <div>
                <h3>{name}</h3>
                <p>Online</p>
            </div>

        </div>
    );
}

export default ChatHeader;