import { ArrowRight, CheckCircle2 } from 'lucide-react'

export default function Feature() {
  return (
    <section className="feature-section section">
      <div className="container feature-grid">
        <div className="feature-visual">
          <div className="phone-card">
            <div className="phone-notch" />
            <div className="phone-logo">N</div>
            <div className="phone-title">Your community,<br /><b>all in one place.</b></div>
            <div className="phone-row"><span /><span /></div>
            <div className="phone-row"><span /><span /></div>
            <div className="phone-action" />
          </div>
          <div className="visual-orb" />
        </div>
        <div className="feature-copy">
          <h2>The unseen spending three years at Pixelgrade</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta.</p>
          <a className="button button-primary" href="#register">Learn More <ArrowRight size={17} /></a>
        </div>
      </div>
    </section>
  )
}
