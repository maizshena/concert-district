import '@/app/globals.css';

export const metadata = {
  title: 'Concert District Admin',
  description: 'Panel admin Concert District',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}