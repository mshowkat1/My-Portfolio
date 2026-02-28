import Navbar from '../components/Navbar';
import './globals.css';

export const metadata = {
  title: 'Interview Simulation Platform',
  description: 'MVP interview simulator'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="px-4">
          <Navbar />
          <main className="mx-auto max-w-5xl py-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
