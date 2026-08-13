import { Construction, Database } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/common/PageHeader'
import { Button } from '../components/ui/Button'
import { preparedRoutes } from '../data/systemRoutes'
import { supabaseIntegrationStatus, supabaseTablesPlanned } from '../lib/supabase/schemaNotes'

type PreparedRoutePageProps = {
  routePath: string
}

export function PreparedRoutePage({ routePath }: PreparedRoutePageProps) {
  const route = preparedRoutes.find((item) => item.path === routePath) ?? preparedRoutes[0]

  return (
    <main>
      <PageHeader copy={route.description} eyebrow="Prepared Route" title={route.title} />
      <section className="px-4 py-16 md:px-6 md:py-24 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          <div className="rounded-md border border-black/8 bg-white p-6 shadow-[0_18px_44px_rgba(20,9,9,0.08)]">
            <Construction className="h-9 w-9 text-[var(--color-red)]" />
            <h2 className="mt-5 text-3xl font-black text-[var(--color-near-black)]">Not implemented yet</h2>
            <p className="mt-3 leading-7 text-black/64">
              This route exists so links, routing, and future ordering/admin architecture have a stable place to attach.
            </p>
            <Button asChild className="mt-6" variant="red">
              <Link to="/menu">Back to Menu</Link>
            </Button>
          </div>
          <div className="rounded-md border border-black/8 bg-[var(--color-off-white)] p-6">
            <Database className="h-9 w-9 text-[var(--color-red)]" />
            <h2 className="mt-5 text-3xl font-black text-[var(--color-near-black)]">Supabase-ready notes</h2>
            <p className="mt-3 leading-7 text-black/64">{supabaseIntegrationStatus}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {supabaseTablesPlanned.map((table) => (
                <span className="rounded-md bg-white px-3 py-2 text-xs font-black uppercase text-[var(--color-near-black)]" key={table}>
                  {table}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
