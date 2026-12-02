import Link from 'next/link'
import { Analytics } from '@vercel/analytics/next'
import { client } from '@/sanity/lib/client'
import { settingsQuery } from '@/sanity/lib/queries'
import { RichText } from '../components/RichText'
import { NavLink } from '../components/NavLink'

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const settings = await client.fetch(settingsQuery)

  return (
    <>
      <header className="fade-in flex justify-between items-start px-[20px] pt-[16px] pb-[70px]">
        <div>
          <Link href="/" className="hover-link">Alessandro De Vecchi</Link>
          {settings?.headerText && (
            <div className="mt-1">
              <RichText value={settings.headerText} />
            </div>
          )}
        </div>
        <nav>
          <NavLink />
        </nav>
      </header>
      {children}
      {/* Vercel Web Analytics: only on the public site, so /studio visits are not counted */}
      <Analytics />
    </>
  )
}
