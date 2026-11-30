import { UsersRound, Handshake, MousePointerClick, Wallet } from 'lucide-react'

const stats = [
  { icon: UsersRound, number: '2,245,341', label: 'Members' },
  { icon: Handshake, number: '46,328', label: 'Clubs' },
  { icon: MousePointerClick, number: '828,867', label: 'Event Bookings' },
  { icon: Wallet, number: '1,926,436', label: 'Payments' }
]

export default function Stats() {
  return (
    <section className="stats-section section">
      <div className="container stats-grid">
        <div className="stats-intro">
          <h2>Helping a local<br /><span>business reinvent itself</span></h2>
          <p>We reached here with our hard work and dedication</p>
        </div>
        <div className="stats-list">
          {stats.map(({ icon: Icon, number, label }) => (
            <div className="stat-item" key={label}>
              <div className="stat-icon"><Icon size={24} /></div>
              <div><strong>{number}</strong><span>{label}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
