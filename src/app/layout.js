import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata = {
  title: "Weslley Cosmo Barbosa | Desenvolvedor Full Stack",
  description:
    "Portfólio de Weslley Cosmo Barbosa, desenvolvedor full stack e professor de tecnologia e IA. React, JavaScript, Python, C#, APIs REST, Git e Docker.",
  openGraph: {
    title: "Weslley Cosmo Barbosa | Desenvolvedor Full Stack",
    description: "Desenvolvedor full stack e professor de tecnologia e IA, em Autazes - AM.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0f19" },
    { media: "(prefers-color-scheme: light)", color: "#f7f8fc" },
  ],
};

// Aplica o tema salvo antes da página aparecer, para não piscar.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t='dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className={`${inter.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
