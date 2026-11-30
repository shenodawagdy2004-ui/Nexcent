import { UsersRound, Landmark, Network, ArrowUpRight } from 'lucide-react'

const groups = [
  { icon: UsersRound, title: 'Membership Organisations', desc: 'Our membership management software provides full automation of membership renewals and payments.' },
  { icon: Landmark, title: 'National Associations', desc: 'Organize your members, simplify administration, and bring your community closer together.' },
  { icon: Network, title: 'Clubs And Groups', desc: 'Give every group the tools to communicate, collaborate, and grow with confidence.' }
]

export default function Community() {
  return (
    <section className="community section" id="community">
      <div className="container">
        <div className="section-heading">
          <h2>Manage your entire community<br /> in a single system</h2>
          <p>Who is Nexcent suitable for?</p>
        </div>
        <div className="community-grid">
          {groups.map(({ icon: Icon, title, desc }) => (
            <article className="community-card" key={title}>
              <div className="icon-tile"><Icon size={29} /></div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <a href="#register" aria-label={`Learn more about ${title}`}>Learn more <ArrowUpRight size={15} /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
