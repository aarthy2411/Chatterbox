function MessageBubble({ text, sender, time }) {

    return (
        <div className={`message-bubble ${sender}`}>

            <p>{text}</p>

            <span>{time}</span>

        </div>
    );
}

export default MessageBubble;