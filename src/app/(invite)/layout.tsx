import { Cormorant_Garamond, Noto_Naskh_Arabic, Pinyon_Script } from 'next/font/google';
import './invite.css';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-invite-serif',
  display: 'swap',
});

const script = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-invite-script',
  display: 'swap',
});

// For the Arabic hymns in the order of service. Not preloaded: it is only
// needed once that sheet is opened.
const arabic = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500'],
  variable: '--font-invite-arabic',
  display: 'swap',
  preload: false,
});

/**
 * (invite) group layout — standalone wedding invitation, no site chrome.
 * Its typefaces and palette live here so they never reach the main site.
 */
export default function InviteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className={`${serif.variable} ${script.variable} ${arabic.variable}`}>{children}</div>;
}
