import Link from "next/link";
import { Search, Briefcase, Globe2, BarChart3, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            Oil & Gas Job Intelligence • USA + Brazil
          </div>

          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            Find, classify and prioritize Oil & Gas opportunities faster.
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Ocean Talent Solutions helps professionals and recruiters map real
            Oil & Gas opportunities across the U.S. and Brazil, classify
            seniority, summarize requirements, evaluate fit and recommend the
            next best action.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/job-radar"
              className="inline-flex items-center justify-center rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Launch Job Radar
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>

            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-6 py-3 font-semibold text-white transition hover:bg-slate-900"
            >
              View Dashboard
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-4">
          <FeatureCard
            icon={<Search className="h-6 w-6" />}
            title="Job Mapping"
            description="Search opportunities from public job sources and company career pages."
          />
          <FeatureCard
            icon={<Briefcase className="h-6 w-6" />}
            title="O&G Categories"
            description="Separate finance, operations, technical and corporate roles."
          />
          <FeatureCard
            icon={<Globe2 className="h-6 w-6" />}
            title="USA + Brazil"
            description="Prioritize Houston, Rio, Macaé, São Paulo and other energy hubs."
          />
          <FeatureCard
            icon={<BarChart3 className="h-6 w-6" />}
            title="Fit Scoring"
            description="Rank opportunities by relevance, seniority, market and next action."
          />
        </div>
      </section>
    </main>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl">
      <div className="mb-4 text-cyan-300">{icon}</div>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-400">{description}</p>
    </div>
  );
}
