import { Navigation } from '@/components/shared/Navigation'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      <main className="pb-20">
        {children}
      </main>
      <Navigation />
    </div>
  )
}
