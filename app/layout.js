import "./globals.css";

export const metadata = {
  title: "TabNews: em construção",
  description:
    "Estamos nesse exato momento reconstruindo o TabNews pelo curso.dev/IA.",
};

export default function RootLayout({ children }) {
  return (
    <html   lang="pt-BR" >
      <body>{children}</body>
    </html>
  );
}
