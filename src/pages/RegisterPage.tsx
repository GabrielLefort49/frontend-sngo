import { useState } from "react";
import { redirect } from "react-router-dom";
import { useApiKey } from "../components/providers/ApiKeyContext";
import { authRegister } from "../services/auth.service";
import { EMAIL_REGEX } from "../types/regex";

function RegisterPage() {
    const {setKey} = useApiKey();

    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [login, setLogin] = useState("");
    const [error, setError] = useState("");

    function submit(){
        setError(""); //REset error

        if (login.trim() == "") {
            setError("Pseudo vide!");
            return;
        }

        if (email.trim() == "" || !email.match(EMAIL_REGEX)) {
            setError("E-Mail invalide!");
            return;
        }

        if (password == "") {
            setError("Mot de passe vide!");
            return;
        }

        authRegister({
            email: email,
            password: password,
            pseudo: login
        }).then((v) => {
            setKey(v.token);
            redirect("/");
        }, () => {
            setError("Pseudo, E-mail ou mot de passe invalide!")
        })
    }

    return (
        <div>
            <h1>Register Page</h1>
            <p>Please enter your credentials to Register.</p>
            <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                <span>{error}</span>
                <div>
                    <span>Pseudo : </span>
                    <input type="text" value={login} onChange={(e) => setLogin(e.target.value)} />
                </div>
                <div>
                    <span>E-mail : </span>
                    <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div>
                    <span>Mot de passe : </span>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
                </div>
                <div>
                    <button onClick={() => submit()}>Login</button>
                </div>
            </div>
        </div>
    );
}
export default RegisterPage