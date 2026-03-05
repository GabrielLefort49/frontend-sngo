import { createContext, useContext } from "react";

export const ApiKeyContext = createContext<{key: string, setKey: (k:string) => void }>({key: "", setKey: ()=>""});


export const useApiKey = () => useContext(ApiKeyContext);