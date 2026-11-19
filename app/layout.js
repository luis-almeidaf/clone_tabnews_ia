import './globals.css';

export const metadata = {
  title: 'Crônicas de Azeroth - Review de Todas as Expansões de World of Warcraft',
  description: 'Retrospectiva completa e análise crítica de todas as expansões de World of Warcraft em Next.js.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
