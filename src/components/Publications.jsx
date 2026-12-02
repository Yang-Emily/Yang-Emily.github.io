import { Award, ExternalLink } from 'lucide-react'

const Publications = () => {
  const publications = [
    {
      title: 'SketchMind: Toward Executable Pen-Based Sketching for Constructing Sorting Algorithms',
      authors: ['Yang Wu', 'Clément Pit-Claudel', 'April Yi Wang'],
      venue: 'ACM Symposium on User Interface Software and Technology (UIST 2026)',
      venueLevel: 'CCF-A',
      year: '2026',
      tags: ['Pen-Based Interaction', 'Sketching', 'Executable Sketches', 'Education'],
      thumbnail: 'uist26_sketchmind.png',
      links: {
        paper: `${import.meta.env.BASE_URL}uist26_sketchmind.pdf`,
        doi: 'https://doi.org/10.1145/3830398.3830500',
        blog: '#/sketchmind',
        slides: 'https://yang-emily.github.io/interactive-talk/sketchmind/#0/0',
        talk: 'https://www.youtube.com/watch?v=ZLXPHtXDA5A',
      },
    },
    {
      title: 'StepMIND: A Visual Framework for Stepwise, Multimodal, and Bidirectional Explanations of AI-Generated Data Analysis Pipeline',
      authors: ['Yang Wu', 'Yao Wan', 'Mennatallah El-Assady', 'April Yi Wang'],
      venue: 'ACM International Conference on Intelligent User Interfaces (IUI 2026)',
      award: 'Best Paper Award',
      venueLevel: 'CCF-A',
      year: '2026',
      tags: ['LLM', 'Visualization', 'Multimodal', 'Explanations', 'Data Analysis Pipeline'],
      thumbnail: 'stepmind.jpg',
      links: {
        paper: 'https://doi.org/10.1145/3742413.3789070',
        doi: 'https://doi.org/10.1145/3742413.3789070',
        system: 'https://stage.peachlab-cntr1.inf.ethz.ch/',
      },
    },
    {
      title: 'Can Large Language Models Serve as Evaluators for Code Summarization?',
      authors: ['Yang Wu', 'Yao Wan', 'Zhaoyang Chu', 'Wenting Zhao', 'Ye Liu', 'Hongyu Zhang', 'Xuanhua Shi', 'Hai Jin', 'Philip S. Yu'],
      venue: 'IEEE Transactions on Software Engineering (TSE 2025)',
      venueLevel: 'CCF-A',
      year: '2025',
      tags: ['LLM', 'Code Summarization', 'Evaluation'],
      thumbnail: 'llm-eval.png',
      links: {
        paper: 'https://ieeexplore.ieee.org/abstract/document/11129179',
        doi: 'https://ieeexplore.ieee.org/abstract/document/11129179',
      },
    },
    {
      title: 'Sign2Vis: Automated Data Visualization from Sign Language',
      authors: ['Yao Wan', 'Yang Wu', 'Zhen Li', 'Guobiao Zhang', 'Hongyu Zhang', 'Zhou Zhao', 'Hai Jin', 'April Wang'],
      venue: 'Findings of the Association for Computational Linguistics (ACL Findings 2025)',
      venueLevel: 'CCF-A',
      year: '2025',
      tags: ['Sign Language', 'Accessibility', 'Data Visualization', 'HCI'],
      thumbnail: 'sign2vis.png',
      links: {
        paper: 'https://aclanthology.org/2025.findings-acl.918/',
        doi: 'https://aclanthology.org/2025.findings-acl.918/',
      },
    },
    {
      title: 'Automated Data Visualization from Natural Language via Large Language Models: An Exploratory Study',
      authors: ['Yang Wu', 'Yao Wan', 'Hongyu Zhang', 'Yulei Sui', 'Wucai Wei', 'Wei Zhao', 'Guandong Xu', 'Hai Jin'],
      venue: 'ACM SIGMOD International Conference on Management of Data (SIGMOD 2024)',
      venueLevel: 'CCF-A',
      year: '2024',
      tags: ['Data Visualization', 'NLP', 'LLM'],
      thumbnail: 'nl2vis.png',
      links: {
        paper: 'https://dl.acm.org/doi/abs/10.1145/3654992',
        doi: 'https://dl.acm.org/doi/abs/10.1145/3654992',
      },
    },
      {
      title: 'Graph Neural Networks for Vulnerability Detection: A Counterfactual Explanation',
      authors: ['Zhaoyang Chu', 'Yao Wan', 'Qian Li', 'Yang Wu', 'Hongyu Zhang', 'Yulei Sui', 'Guandong Xu', 'Hai Jin'],
      venue: 'ACM SIGSOFT International Symposium on Software Testing and Analysis (ISSTA 2024)',
      venueLevel: 'CCF-A',
      year: '2024',
      tags: ['Explainability', 'GNN', 'Security'],
      thumbnail: 'gnn-vuln.png',
      links: {
        paper: 'https://dl.acm.org/doi/abs/10.1145/3650212.3652136',
        doi: 'https://dl.acm.org/doi/abs/10.1145/3650212.3652136',
      },
    },
  ]

  // 渲染作者列表，突出 Yang Wu
  const renderAuthors = (authors) => {
    return authors.map((author, index) => {
      const isYangWu = author === 'Yang Wu'
      return (
        <span key={index}>
          <span className={isYangWu ? 'font-bold text-gray-900' : 'text-gray-600'}>
            {author}
          </span>
          {index < authors.length - 1 && ', '}
        </span>
      )
    })
  }

  return (
    <div>
      {/* Section header */}
      <div className="mb-4">
        <h2 className="text-2xl font-serif font-bold mb-3 text-gray-900">Publications</h2>
      </div>

        {/* Publications list */}
        <div className="space-y-8">
          {publications.map((pub, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row gap-4 md:gap-6 pb-8 border-b border-gray-200 last:border-0"
            >
              {/* Thumbnail */}
              <div className="flex-shrink-0 w-full md:w-64 h-48 md:h-32">
                <a
                  href={pub.links.blog}
                  className={`block w-full h-full bg-gray-100 rounded border border-gray-200 overflow-hidden ${pub.links.blog ? 'transition-shadow hover:shadow-md' : 'pointer-events-none'}`}
                >
                  <img 
                    src={`${import.meta.env.BASE_URL}${pub.thumbnail}`}
                    alt={pub.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-gray-400 text-xs">No preview</div>'
                    }}
                  />
                </a>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-tight">
                  {pub.links.blog ? (
                    <a href={pub.links.blog} className="hover:text-blue-700 transition-colors">{pub.title}</a>
                  ) : pub.title}
                </h3>

                {/* Authors */}
                <p className="text-sm text-gray-600 mb-2">
                  {renderAuthors(pub.authors)}
                </p>

                {/* Venue and Links */}
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="font-semibold text-gray-900">{pub.venue}</span>
                  {pub.award && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-700">
                      <Award size={12} />
                      {pub.award}
                    </span>
                  )}
                  {pub.links.blog && (
                    <a
                      href={pub.links.blog}
                      className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-200 hover:text-gray-800"
                    >
                      {/* a little pen doodle drawing a squiggle */}
                      <svg width="16" height="14" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M2 13.5c2.2-1.6 3.6-.2 5.2-1.4s1.9-2.6 3.9-2.2" />
                        <path d="M11.4 9.6l5.2-6.4 1.9 1.6-5.2 6.4-2.6.9z" />
                        <path d="M15.5 4.5l1.9 1.6" />
                      </svg>
                      Blog
                    </a>
                  )}
                  {pub.links.paper && (
                    <a
                      href={pub.links.paper}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-200 hover:text-gray-800"
                    >
                      Paper
                    </a>
                  )}
                  {pub.links.doi && pub.links.doi !== pub.links.paper && (
                    <a
                      href={pub.links.doi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-200 hover:text-gray-800"
                    >
                      DOI
                    </a>
                  )}
                  {['slides', 'talk'].map((type) => pub.links[type] && (
                    <a
                      key={type}
                      href={pub.links[type]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-200 hover:text-gray-800"
                    >
                      {type === 'slides' ? 'Slides' : 'Talk'}
                    </a>
                  ))}
                  {pub.links.system && (
                    <a
                      href={pub.links.system}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-200 hover:text-gray-800"
                    >
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      {/* Google Scholar link */}
      <div className="mt-6">
        <a
          href="https://scholar.google.com/citations?user=2RdXwUwAAAAJ"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          <ExternalLink size={16} />
          Google Scholar Profile
        </a>
      </div>
    </div>
  )
}

export default Publications
