import { useState } from "react";
import { authLogin } from "../services/auth.service";
import { useApiKey } from "../components/providers/ApiKeyContext";
import { redirect } from "react-router-dom";
import { EMAIL_REGEX } from "../types/regex";

export default function LoginPage() {

    const {setKey} = useApiKey();

    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("")

    function submit(){
        setError(""); //REset error

        if (email.trim() == "" || !email.match(EMAIL_REGEX)) {
            setError("E-Mail invalide!");
            return;
        }

        if (password == "") {
            setError("Mot de passe vide!");
            return;
        }

        authLogin({
            email: email,
            password: password
        }).then((v) => {
            setKey(v.token);
            redirect("/");
        }, () => {
            setError("E-mail ou mot de passe invalide!")
        })
    }

    return (
        <div>
            <h1>Login Page</h1>
            <p>Please enter your credentials to log in.</p>
            <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                <span>{error}</span>
                <div>
                    <span>E-mail : </span>
                    <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div>
                    <span>Mot de passe: </span>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                </div>
                <div>
                    <button onClick={() => submit()}>Login</button>
                </div>
            </div>
        </div>
    );
}