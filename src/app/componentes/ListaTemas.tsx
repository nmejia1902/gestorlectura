"use client"; 

import { usarTemas } from "@/app/contexto/TemasContexto"; 

export default function ListaTemas({ 
soloInteresantes = false, 
}: { 
soloInteresantes? : boolean; 
}) { 
const { temas, alternarInteresante } = usarTemas(); 

const lista = soloInteresantes ? temas.filter((t) => t.interesante) : temas; 

return ( 
<div> 
{lista.map((tema) => ( 
<div 
key={tema.id} 
style={{ display: "flex", gap: "10px", marginBottom: "8px" }} 
> 
<span 
style={{ 
backgroundColor: tema.interesante ? "#bbf7d0" : "#ecfdf5", 
padding: "6px 10px", 
minWidth: "120px", 
}} 
> 
{tema.titulo} 
</span> 
<button className="btn btn-primary mt-3" onClick={() => alternarInteresante(tema.id)}> 
{tema.interesante ? "Quitar de interesantes" : "Marcar como interesante"} 
</button> 
</div> 
))} 
</div> 
); 
} 