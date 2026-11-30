import { ArrowRight, Quote } from 'lucide-react'

export default function Testimonial() {
  return (
    <section className="testimonial section">
      <div className="container testimonial-grid">
        <div className="testimonial-mark"><Quote size={52} /></div>
        <div className="testimonial-copy">
          <p className="quote">“We have been using Nexcent to streamline our community. The experience is simple, thoughtful, and gives our team more time to focus on what matters.”</p>
          <h3>Tim Smith</h3>
          <span>British Dragon Boat Racing Association</span>
          <div className="testimonial-bottom">
            <div className="mini-logos"><b>N</b><b>◈</b><b>◉</b><b>∞</b><b>▧</b></div>
            <a href="#register">Meet all customers <ArrowRight size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
