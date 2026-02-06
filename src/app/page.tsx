"use client";

import Link from "next/link";
import ListaTemas from "@/app/componentes/ListaTemas";

export default function PaginaPrincipal() {
  return (
    <main style={{ padding: "20px" }}>
      <h2>Pantalla Principal</h2>

      <ListaTemas />

      <Link href="/interesantes">
        <button className="btn btn-primary mt-3" style={{ marginTop: "20px" }}>
          visualizar temas interesantes
        </button>
      </Link>
    </main>
  );
}
