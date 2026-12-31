import Sidebar from "./Sidebar";

function Layout({ chats, children }) {

    return (
        <div className="layout">

            <Sidebar chats={chats} />

            <div className="chat-area">

                {children}

            </div>

        </div>
    );
}

export default Layout;