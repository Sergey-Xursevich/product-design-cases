export default function CaseStudy({ caseStudy }) {
  const isEven = caseStudy.id % 2 === 0

  return (
    <section className="case-section border-b border-neutral-200">
      {/* Header */}
      <div className="mb-16">
        <div id="case-studies" className="inline-block bg-accent/20 text-accent px-4 py-2 rounded-full mb-4 text-sm font-semibold">
          CASE #{caseStudy.id}
        </div>
        <h2 className="case-title">{caseStudy.title}</h2>
        <p className="text-xl text-accent font-semibold mb-4">{caseStudy.subtitle}</p>
        <p className="case-subtitle">{caseStudy.description}</p>
      </div>

      {/* Content Grid */}
      <div className={`case-grid mb-20 ${isEven ? 'flex-row-reverse' : ''}`}>
        <div>
          {/* Problem Section */}
          <div className="mb-16">
            <h3 className="section-heading text-secondary mb-8">The Problem</h3>
            <ul className="space-y-4">
              {caseStudy.problem.map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <span className="text-primary font-bold text-xl mt-1">✕</span>
                  <p className="text-lg text-neutral-700">{item}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Solution Section */}
          <div>
            <h3 className="section-heading text-secondary mb-8">The Solution</h3>
            <div className="space-y-6">
              {caseStudy.solution.map((point, idx) => (
                <div key={idx}>
                  <h4 className="font-bold text-lg text-neutral-900 mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 bg-accent text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {idx + 1}
                    </span>
                    {point.title}
                  </h4>
                  <p className="text-neutral-700 ml-8">{point.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Video */}
        <div className="bg-neutral-200 h-96 rounded-lg flex items-center justify-center overflow-hidden sticky top-20">
          {caseStudy.video ? (
            <video 
              src={caseStudy.video} 
              controls 
              autoPlay 
              muted 
              loop
              className="w-full h-full"
            />
          ) : (
            <div className="text-center">
              <div className="text-6xl mb-4">📹</div>
              <p className="text-neutral-600">Demo video</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
