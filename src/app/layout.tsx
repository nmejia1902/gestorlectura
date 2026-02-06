import "./globals.css";
import { ProveedorTemas } from "@/app/contexto/TemasContexto";
import "bootstrap/dist/css/bootstrap.min.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <ProveedorTemas>{children}</ProveedorTemas>
      </body>
    </html>
  );
}
