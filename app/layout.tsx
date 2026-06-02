import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projeto Login",
  description: "Criando meu primeiro projeto com o back-end",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
