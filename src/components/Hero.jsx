export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-900 to-neutral-800 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="inline-block bg-primary/20 text-primary px-4 py-2 rounded-full mb-6 text-sm font-semibold">
          Product Design & Senior Development
        </div>
        
        <h1 className="text-6xl font-bold mb-6 leading-tight">
          Complex problems, elegant solutions
        </h1>
        
        <p className="text-2xl text-neutral-300 mb-8 leading-relaxed">
          Real-world case studies: from search and pricing optimization to AI-powered monitoring, state machine workflows, and mobile data synchronization. Technical depth meets user experience.
          <br />
        </p>

        <button className="bg-primary hover:bg-primary/90 text-neutral-900 font-bold py-3 px-8 rounded-lg transition-colors" onClick={() => window.location.href = '#case-studies'}>
          View Case Studies ↓
        </button>
      </div>
    </section>
  )
}
