"use client";

import Link from "next/link";
import ListaTemas from "@/app/componentes/ListaTemas";

export default function PaginaInteresantes() {
  return (
    <main style={{ padding: "20px" }}>
      <h2>Solo Interesantes</h2>

      <ListaTemas soloInteresantes />

      <Link href="/">
        <button style={{ marginTop: "20px" }}>Volver</button>
      </Link>
    </main>
  );
}
