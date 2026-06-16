import './globals.css';

export const metadata = {
  title: 'EASTERN EDITION',
  description: 'Traditional aesthetics blend with contemporary design.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Playfair Display Font for Luxury Serif Look */}
        <link 
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;1,400&family=Inter:wght@300;400;500&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}