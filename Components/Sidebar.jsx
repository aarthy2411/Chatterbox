import ChatListItem from "./ChatListItem";

function Sidebar({ chats }) {

    return (
        <div className="sidebar">

            <h2>CHATS</h2>

            <input
                type="text"
                placeholder="Search chats..."
                className="search-box"
            />

            <div className="chat-list">

                {chats.map((chat) => (
                    <ChatListItem
                        key={chat.id}
                        name={chat.name}
                        lastMessage={chat.lastMessage}
                        time={chat.time}
                    />
                ))}

            </div>

        </div>
    );
}

export default Sidebar;