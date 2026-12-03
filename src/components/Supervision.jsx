const teaching = [
  {
    semester: 'Autumn 2026',
    courses: [
      { title: 'Seminar on User-Centered Programming Interfaces', url: 'https://peachlab.inf.ethz.ch/teaching/ucpi2026' },
      { title: 'Empirical Research Methods for Computer Science', url: 'https://peachlab.inf.ethz.ch/teaching/erm2026' },
    ],
  },
  {
    semester: 'Spring 2026',
    courses: [
      { title: 'Design in Educational Technology', url: 'https://peachlab.inf.ethz.ch/teaching/diet2026' },
    ],
  },
]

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
    <section id="supervision" aria-label="Teaching & Mentoring">
      <section aria-labelledby="teaching-heading" className="mb-12">
        <h2 id="teaching-heading" className="text-2xl font-serif font-bold mb-3 text-gray-900">Teaching</h2>
        <p className="text-gray-600 leading-relaxed mb-6">Courses I have supported as a teaching assistant at ETH Zurich.</p>
        <ul className="space-y-5">
          {teaching.flatMap(({ semester, courses }) => courses.map((course) => (
            <li key={course.url} className="pb-5 border-b border-gray-200 last:border-0 last:pb-0">
              <div className="flex items-baseline gap-3 min-w-0">
                <span className={`inline-flex w-32 shrink-0 justify-center whitespace-nowrap rounded-full px-3 py-1 text-sm font-medium ${semester.startsWith('Autumn') ? 'bg-sky-100 text-sky-800' : 'bg-violet-100 text-violet-800'}`}>{semester}</span>
                <div className="min-w-0">
                  <h3 className="font-semibold text-gray-900 leading-snug">
                    <a href={course.url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-700 hover:underline">{course.title}</a>
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">Teaching Assistant</p>
                </div>
              </div>
            </li>
          )))}
        </ul>
      </section>
      <section aria-labelledby="mentoring-heading">
      <h2 id="mentoring-heading" className="text-2xl font-serif font-bold mb-3 text-gray-900">Mentoring</h2>
      <p className="text-gray-600 leading-relaxed mb-6">
        Bachelor's and Master's theses I have had the pleasure of supervising at ETH Zurich.
      </p>
      <ul className="space-y-5">
        {theses.map((thesis) => (
          <li key={thesis.student} className="pb-5 border-b border-gray-200 last:border-0 last:pb-0">
            <div className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between gap-2 lg:gap-6">
              <div className="flex items-baseline gap-3 min-w-0">
                <span className={`inline-flex w-32 shrink-0 justify-center whitespace-nowrap rounded-full px-3 py-1 text-sm font-medium ${thesis.semester.startsWith('Autumn') ? 'bg-sky-100 text-sky-800' : 'bg-violet-100 text-violet-800'}`}>{thesis.semester}</span>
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
    </section>
  )
}
