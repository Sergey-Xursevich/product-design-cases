import Hero from './components/Hero'
import CaseStudy from './components/CaseStudy'
import CTA from './components/CTA'
import { videos } from './assets/videos'

function App() {
  const cases = [
    {
      id: 1,
      title: 'Intelligent airport search',
      subtitle: 'Real-time service availability check',
      description: 'Reduced bounce rate by 28% through smart city-wide airport discovery and real-time availability checks',
      problem: [
        'Users got frustrated with "service unavailable" errors',
        'No feedback on whether FastTrack exists at chosen airport',
        'Long friction loop led to 28% abandonment rate',
        'Users weren\'t informed until after selecting airport'
      ],
      solution: [
        { title: 'Live search filtering', desc: 'Instant autocomplete with popular airports and city suggestions' },
        { title: 'Async availability check', desc: 'Real-time API validation shows pricing OR beautiful unavailable modal' },
        { title: 'Airline selection', desc: 'For airports where FastTrack is airline-specific' }
      ],
      video: videos.case1
    },
    {
      id: 2,
      title: 'Smart price calculator',
      subtitle: 'Multi-currency conversion & dynamic discounts',
      description: 'Complex pricing logic with real-time currency conversion, marketing discounts, and transparent fee breakdown',
      problem: [
        'Price inconsistency between booking and payment pages',
        'Hidden fees and taxes confused customers',
        'Users from different countries saw different prices',
        'Discount mechanics were unclear and applied inconsistently'
      ],
      solution: [
        { title: 'Multi-store sync', desc: 'Unified price calculation across booking, payment, and pass stores' },
        { title: 'Currency conversion', desc: 'Real-time rates with intelligent caching to avoid race conditions' },
        { title: 'Discount layers', desc: 'Marketing discount % + coupon discounts (flat or %) applied transparently' },
        { title: 'Locale-aware format', desc: 'Display prices in proper currency symbol and formatting per user region' }
      ],
      video: videos.case2
    },
    {
      id: 3,
      title: 'Automated RCA intelligence platform',
      subtitle: 'N8N-powered root cause analysis & monitoring',
      description: 'Built automated daily reports combining database queries, AI analysis (Mistral), and rich HTML emails detecting critical system failures in real-time',
      problem: [
        'No visibility into why automation engines fail or get stuck',
        'Manual log analysis took hours to identify root causes',
        'Stuck tasks weren\'t detected until team noticed them',
        'Success rates and error patterns invisible to stakeholders',
        'Had to write new reports weekly for different audiences'
      ],
      solution: [
        { title: 'Scheduled data pipeline', desc: 'N8N workflow runs daily at 9 AM, aggregating MySQL logs from 7+ time windows (1d, 7d, 30d)' },
        { title: 'Multi-layer SQL analytics', desc: 'Computes success rates, stuck reasons, hourly trends, error matrices, and top failing engines in one pass' },
        { title: 'AI-powered RCA', desc: 'Feeds structured data to Mistral (LLM) which generates ranked diagnostics: critical issues, patterns, hypotheses, and next steps (max 600 words)' },
        { title: 'Smart HTML reports', desc: 'Dynamically builds darkmode email with dashboard stats, color-coded health badges, and interactive charts' },
        { title: 'Multi-recipient delivery', desc: 'Sends rich HTML reports via SMTP to QA, DevOps, and leadership — no manual copying needed' }
      ],
      video: videos.case3
    },
    {
      id: 4,
      title: 'Pass activation wizard',
      subtitle: 'Multi-step flow with state machine',
      description: 'Smart step navigation system with form validation, conditional flows, and passenger management',
      problem: [
        'Users unsure how to activate purchased passes',
        'Complex process with unclear step sequence',
        'Strict validation caused frustration',
        'Couldn\'t go back to edit previous steps'
      ],
      solution: [
        { title: 'Step state machine', desc: 'Clear progression with NEVER_ACTIVATED → IN_PROGRESS → COMPLETED states' },
        { title: 'Back navigation', desc: 'Users can return to previous steps and edit data' },
        { title: 'Flexible validation', desc: 'Real-time inline validation with helpful error messages' },
        { title: 'Passenger counter', desc: 'Interactive +/- buttons for passenger selection' },
        { title: 'Conditional steps', desc: 'Skip steps based on booking type (airline vs. retail)' }
      ],
      video: videos.case4
    },
    {
      id: 5,
      title: 'Intelligent data import engine for mobile',
      subtitle: 'Capacitor-based multi-step workflow with offline queue & native file handling',
      description: 'Built a sophisticated multi-screen import flow that seamlessly syncs user travel history from legacy systems into the app using Capacitor plugins, local notifications, and optimistic UI updates. Handles network failures gracefully with background retry queue and real-time progress tracking.',
      
      problem: [
        'Users had no way to migrate existing booking history from other platforms',
        'Multi-step verification process was complex with no clear feedback at each stage',
        'Network failures during import left users confused — no recovery mechanism',
        'Couldn\'t track import progress or provide meaningful error messages',
        'Manual verification codes were error-prone and user frustration was high',
        'No way to resume failed imports without starting from scratch',
        'Import state was lost if user backgrounded the app mid-process'
      ],
      
      solution: [
        { 
          title: 'State machine with 6 progressive screens',
          desc: 'Implemented Pinia-powered FSM (Finite State Machine): START → METHOD_SELECT → CODE_SEND → IMPORTING → SUCCESS/ERROR. Each state has isolated UI logic, preventing invalid transitions and user confusion.'
        },
        { 
          title: 'Multi-channel verification (SMS + Email)',
          desc: 'Users choose preferred contact method using Capacitor. System sends OTP via backend API, validates response with retry logic. 59-second cooldown on resend button prevents API spam and user frustration.'
        },
        { 
          title: 'Background task queue with retry logic',
          desc: 'Failed imports stored in Capacitor Preferences (local storage). When app comes online again, automatic retry with exponential backoff. User sees clear status: "Retrying..." → "✓ Completed"'
        },
        { 
          title: 'Native progress tracking',
          desc: 'Integrates Capacitor\'s App state lifecycle. While importing, uses Local Notifications to keep user informed even if app is backgrounded. Also prevents CPU sleep during critical upload phases.'
        },
        { 
          title: 'Optimistic UI updates',
          desc: 'Drawer footer dynamically adapts to state — shows different buttons/spinners for each step. No frozen UI; user sees instant feedback even while API calls are in flight.'
        },
        { 
          title: 'Error recovery with analytics',
          desc: 'Every step tracked via AppFlyer events (imports attempted, methods selected, verification completed). Failed imports logged with error codes. Team can debug from analytics dashboard and proactively reach out to stuck users.'
        }
      ],     
      video: videos.case5
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Hero />
      
      <div className="bg-neutral-50">
        {cases.map((caseStudy) => (
          <CaseStudy key={caseStudy.id} caseStudy={caseStudy} />
        ))}
      </div>

      <CTA />
    </div>
  )
}

export default App
