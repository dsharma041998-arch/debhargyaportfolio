import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
 title: 'Debarghya Biswas — Financial Analysis & Corporate Finance',
 description: 'Aspiring financial analyst focused on financial modeling, corporate finance, financial research and business analytics.',
 keywords: ['Financial Analyst','Corporate Finance','Financial Modeling','Business Analytics'],
 openGraph: { title: 'Debarghya Biswas | Finance × Analytics × Strategy', description: 'Turning financial information into meaningful business insight.', type: 'website' }
};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
