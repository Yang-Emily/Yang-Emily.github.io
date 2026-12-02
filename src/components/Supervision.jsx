const theses = [
  {
    semester: 'Autumn 2026',
    student: 'Franco Fierro',
    title: 'Making Agent Ready',
    dates: 'Nov 2026 – Apr 2027',
  },
  {
    semester: 'Spring 2026',
    student: 'Zenne Reijmer',
    title: 'Improving the Usability and Expressiveness of SketchMind',
    dates: 'Jun – Sep 2026',
  },
  {
    semester: 'Spring 2026',
    student: 'Michelle Bärtschi',
    title: 'A Python Visualizer with Merlin',
    dates: 'Feb – Jul 2026',
  },
  {
    semester: 'Spring 2026',
    student: 'Siawash Gafari',
    title: 'Extending Merlin for Neural Network Diagram Archetypes',
    dates: 'Feb – Jul 2026',
  },
]

export default function Supervision() {
  return (
    <section id="supervision" aria-labelledby="supervision-heading">
      <h1 id="supervision-heading" className="text-3xl font-serif font-bold mb-3 text-gray-900">Supervision</h1>
      <p className="text-gray-600 leading-relaxed mb-6">
        Bachelor's and Master's theses I have had the pleasure of supervising at ETH Zurich.
      </p>
      <ul className="space-y-5">
        {theses.map((thesis) => (
          <li key={thesis.student} className="pb-5 border-b border-gray-200 last:border-0 last:pb-0">
            <div className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-2 lg:gap-6">
              <div className="flex items-baseline gap-3 min-w-0">
                <span className={`inline-flex shrink-0 rounded-full px-3 py-1 text-sm font-medium ${thesis.semester.startsWith('Autumn') ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>{thesis.semester}</span>
                <div className="min-w-0">
                  <h3 className="font-semibold text-gray-900 leading-snug">{thesis.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">Bachelor's thesis</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 lg:text-right shrink-0">{thesis.student} · {thesis.dates}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
