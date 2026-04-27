import {useContext} from "react";
import {AuthContext} from "./AuthContext.jsx";

function LoginButton(){
    const {login, user} = useContext(AuthContext);
    if (user) return null
    return (
        <div>
            <button onClick={()=>login("Denys")}>УВІЙТИ</button>

        </div>
    )
}
export default LoginButton;