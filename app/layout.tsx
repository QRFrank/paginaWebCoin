import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joyería Monolito | Medallas y monedas militares personalizadas Bolivia",
  description: "Fabricantes de medallas, monedas y condecoraciones militares personalizadas en Bolivia desde 1972. Diseños inspirados en Tiwanaku. Grabado de nombre en tiempo real.",
  keywords: "medallas militares bolivia, monedas personalizadas, condecoraciones, joyería tiwanaku, La Paz",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
