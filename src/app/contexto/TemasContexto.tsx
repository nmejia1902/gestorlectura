"use client"; 

import { createContext, useContext, useEffect, useState } from "react"; 

export type Tema = { 
id: number; 
titulo: string; 
interesante: boolean; 
}; 

type ContextoTemasType = { 
temas: Tema[]; 
alternarInteresante: (id: number) => void; 
}; 

const ContextoTemas = createContext<ContextoTemasType | undefined>(undefined); 

export function ProveedorTemas({ children }: { children: React.ReactNode }) { 
const [temas, setTemas] = useState<Tema[]>([]); 

useEffect(() => { 
const listaInicial: Tema[] = []; 

for (let i = 1; i <= 20; i++) { 
listaInicial.push({ 
id: i, 
titulo: "Libro " + i, 
interesante: false, 
}); 
} 

setTemas(listaInicial); 
}, []); 

const alternarInteresante = (id: number) => { 
setTemas((prev) => 
prev.map((tema) => 
tema.id === id ? { ...tema, interesante: !tema.interesante } : tema 
) 
); 
}; 

return ( 
<ContextoTemas.Provider value={{ temas, alternarInteresante }}> 
{children} 
</ContextoTemas.Provider> 
); 
} 

export function usarTemas() { 
const contexto = useContext(ContextoTemas); 
if (!contexto) { 
throw new Error("usarTemas debe usarse dentro de ProveedorTemas");
} 
return contexto; 
} 