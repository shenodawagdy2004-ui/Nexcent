import { Globe2, GraduationCap, BriefcaseBusiness, Component, CircleStack, Infinity } from 'lucide-react'

const logos = [Globe2, GraduationCap, BriefcaseBusiness, Component, CircleStack, Infinity, BriefcaseBusiness]

export default function Clients() {
  return (
    <section className="clients section" id="features">
      <div className="container">
        <div className="section-heading">
          <h2>Our Clients</h2>
          <p>We have been working with some Fortune 500+ clients</p>
        </div>
        <div className="client-logos">
          {logos.map((Logo, index) => <div className="client-logo" key={index}><Logo size={29} strokeWidth={2.1} /></div>)}
        </div>
      </div>
    </section>
  )
}
