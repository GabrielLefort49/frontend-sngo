import apiConfig from "../config/api";
import { apiFetch } from "./api.service";

interface LoginDetails {
    email: string;
    password: string;
}

interface RegisterDetails extends LoginDetails{
    pseudo: string;
}

interface Token {
    token: string;
}

function authLogin(details : LoginDetails) : Promise<Token> {
    return apiFetch<Token>(
        apiConfig.endpoints.auth.login
    );
}

function authRegister(details : RegisterDetails) : Promise<Token> {
    return apiFetch<Token>(
        apiConfig.endpoints.auth.register
    );
}

export { authLogin, authRegister }