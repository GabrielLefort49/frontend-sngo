import type { ReactNode } from "react"
import { useState } from "react";
import { ApiKeyContext } from "./ApiKeyContext";

interface ApiKeyProviderProps {
    children: ReactNode;
}

export const ApiKeyProvider = ({children} : ApiKeyProviderProps) => {

    const [key, setKey] = useState<string>(localStorage.getItem("ApiKey") as string);

    function setApiKey(k: string) : void {
        localStorage.setItem("ApiKey", k);
        setKey(k);
    }

    return <ApiKeyContext value={{key: key, setKey: setApiKey}}>
        {children}
    </ApiKeyContext>
}