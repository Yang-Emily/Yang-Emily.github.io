import { ExternalLink, Trophy } from 'lucide-react'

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
        paper: 'https://dl.acm.org/doi/pdf/10.1145/3830398.3830500',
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
        paper: 'https://dl.acm.org/doi/pdf/10.1145/3742413.3789070',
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
        paper: 'https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=11129179',
        doi: 'https://doi.org/10.1109/TSE.2025.3595283',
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
        paper: 'https://aclanthology.org/2025.findings-acl.918.pdf',
        doi: 'https://doi.org/10.18653/v1/2025.findings-acl.918',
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
        paper: 'https://dl.acm.org/doi/pdf/10.1145/3654992',
        doi: 'https://doi.org/10.1145/3654992',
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
        paper: 'https://dl.acm.org/doi/pdf/10.1145/3650212.3652136',
        doi: 'https://doi.org/10.1145/3650212.3652136',
      },
    },
  ]

  // 渲染作者列表，突出 Yang Wu
  const renderAuthors = (authors) => {
    return authors.map((author, index) => {
      const isYangWu = author === 'Yang Wu'
      return (
        <span key={index}>
          <span className={isYangWu ? 'font-semibold text-gray-900' : 'text-gray-700'}>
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
        <h2 className="text-2xl font-semibold tracking-[-0.5px] mb-6 text-gray-900">Publications</h2>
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
                <h3 className="text-base font-semibold text-gray-900 mb-1 leading-normal">
                  {pub.links.blog ? (
                    <a href={pub.links.blog} className="hover:text-blue-700 transition-colors">{pub.title}</a>
                  ) : pub.title}
                </h3>
                <p className="text-sm text-gray-700 mb-0.5 leading-relaxed">
                  {renderAuthors(pub.authors)}
                </p>
                <p className="text-sm font-normal text-gray-500 leading-relaxed">
                  {pub.venue.replace(/ \([^()]+\)$/, '')}
                </p>
                <div className="flex flex-wrap items-center gap-x-[7px] gap-y-1 mt-1.5 text-[13px] font-medium">
                  <span className="text-xs font-medium text-gray-500">
                    {pub.venue.match(/\(([^()]+)\)$/)?.[1] || pub.year}
                  </span>
                  {pub.award && (
                    <span className="inline-flex items-center gap-[5px] rounded bg-amber-100 px-[7px] py-0.5 text-[11px] font-semibold text-amber-700">
                      <Trophy size={13} strokeWidth={1.8} aria-hidden="true" />
                      {pub.award}
                    </span>
                  )}
                  {Object.entries(pub.links)
                    .filter(([, url]) => url)
                    .map(([type, url], index) => (
                      <span key={type} className="inline-flex items-center gap-[7px]">
                        {index > 0 && <span className="text-gray-400" aria-hidden="true">·</span>}
                        <a
                          href={url}
                          target={url.startsWith('#') ? undefined : '_blank'}
                          rel={url.startsWith('#') ? undefined : 'noopener noreferrer'}
                          className="text-blue-600 hover:text-blue-700 hover:underline"
                        >
                          [{({ paper: 'Paper', doi: 'DOI', blog: 'Blog', slides: 'Slides', talk: 'Video', system: 'Demo' })[type] || type}]
                        </a>
                      </span>
                    ))}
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
