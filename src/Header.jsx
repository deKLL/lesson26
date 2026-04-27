import { useContext } from 'react';
import { AuthContext } from "./AuthContext.jsx";

function Header() {
    const { user } = useContext(AuthContext);

    return (
        <div>
            <h1>Hello! {user?.name || "Гість"}</h1>
        </div>
    );
}

export default Header;