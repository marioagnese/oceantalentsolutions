const mockJobs = [
  {
    title: "Senior Tax Manager - Oil & Gas",
    company: "Halliburton",
    country: "USA",
    city: "Houston, TX",
    category: "Finance / Tax",
    seniority: "Senior Manager",
    fit: "High",
    source: "Rigzone",
    action: "Apply immediately and tailor resume to U.S. tax + O&G.",
  },
  {
    title: "Finance Professional - FP&A Operations",
    company: "Baker Hughes",
    country: "Brazil",
    city: "Rio de Janeiro",
    category: "Finance / FP&A",
    seniority: "Specialist",
    fit: "High",
    source: "Rigzone",
    action: "Validate status on company career page.",
  },
  {
    title: "Project Cost Control Lead",
    company: "Subsea7",
    country: "Brazil",
    city: "Rio de Janeiro",
    category: "Operations / Project Controls",
    seniority: "Lead",
    fit: "Medium",
    source: "LinkedIn",
    action: "Save and identify internal recruiter or project manager.",
  },
  {
    title: "AI Agent Architect - Industrial AI Systems",
    company: "Halliburton",
    country: "Brazil",
    city: "Remote Brazil",
    category: "Other / Digital Transformation",
    seniority: "Specialist",
    fit: "Medium",
    source: "Rigzone",
    action: "Monitor as benchmark for AI in O&G.",
  },
];

export default function JobRadarPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-sm font-medium text-cyan-300">
            Ocean Talent Solutions
          </p>
          <h1 className="mt-2 text-4xl font-bold">O&G Job Radar</h1>
          <p className="mt-3 max-w-3xl text-slate-300">
            Search, classify and prioritize Oil & Gas opportunities across the
            United States and Brazil.
          </p>
        </div>

        <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="mb-4 text-xl font-semibold">Search Criteria</h2>

          <div className="grid gap-4 md:grid-cols-5">
            <select className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-200">
              <option>USA + Brazil</option>
              <option>USA only</option>
              <option>Brazil only</option>
            </select>

            <select className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-200">
              <option>All categories</option>
              <option>Finance</option>
              <option>Operations</option>
              <option>Other</option>
            </select>

            <select className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-200">
              <option>All seniority levels</option>
              <option>Manager</option>
              <option>Senior Manager</option>
              <option>Director</option>
              <option>Executive</option>
            </select>

            <input
              placeholder="City or hub"
              className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-200 placeholder:text-slate-500"
            />

            <button className="rounded-xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 hover:bg-cyan-300">
              Run Scan
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-slate-900">
          <div className="border-b border-slate-800 p-6">
            <h2 className="text-xl font-semibold">Top Opportunities</h2>
            <p className="mt-1 text-sm text-slate-400">
              Mock data for MVP interface validation. Real search and AI scoring
              will be connected next.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-slate-950 text-slate-300">
                <tr>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Company</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Seniority</th>
                  <th className="px-6 py-4">Fit</th>
                  <th className="px-6 py-4">Next Action</th>
                </tr>
              </thead>

              <tbody>
                {mockJobs.map((job) => (
                  <tr
                    key={`${job.company}-${job.title}`}
                    className="border-t border-slate-800"
                  >
                    <td className="px-6 py-4 font-medium text-white">
                      {job.title}
                    </td>
                    <td className="px-6 py-4 text-slate-300">{job.company}</td>
                    <td className="px-6 py-4 text-slate-300">
                      {job.city}, {job.country}
                    </td>
                    <td className="px-6 py-4 text-slate-300">{job.category}</td>
                    <td className="px-6 py-4 text-slate-300">{job.seniority}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-cyan-300">
                        {job.fit}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{job.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
