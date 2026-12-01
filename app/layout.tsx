import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'UniNiaga — Pasar Kampus Anda',description:'Temui pilihan komuniti kampus dalam satu tempat.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ms"><body>{children}</body></html>}
