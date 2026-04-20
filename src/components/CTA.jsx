export default function CTA() {
  return (
    <section className="py-20 bg-neutral-900 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-5xl font-bold mb-6">Ready to see more?</h2>
        
        <div className="flex gap-6 justify-center flex-wrap">
          <a 
            href="https://github.com/Sergey-Xursevich" 
            className="bg-primary hover:bg-primary/90 text-neutral-900 font-bold py-3 px-8 rounded-lg transition-colors"
          >
            View Github Repository
          </a>
          <a 
            href="https://www.linkedin.com/in/hursevich-sergey/" 
            className="border border-primary text-primary hover:bg-primary/10 font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Connect on LinkedIn
          </a>
        </div>

        <div className="mt-16 pt-8 border-t border-neutral-700 text-neutral-400 text-sm">
          <p>2025 • Senior Developer</p>
        </div>
      </div>
    </section>
  )
}
