import { ArrowRight } from 'lucide-react'

const posts = [
  { title: 'Creating Streamlined Safeguarding Processes with OneRen', tone: 'lavender', tag: 'COMMUNITY' },
  { title: 'What are your safeguarding responsibilities and how can you manage them?', tone: 'peach', tag: 'INSIGHTS' },
  { title: 'Revamping the Membership Model with Triathlon Australia', tone: 'blue', tag: 'GROWTH' }
]

export default function Blog() {
  return (
    <section className="blog section" id="blog">
      <div className="container">
        <div className="section-heading">
          <h2>Caring is the new marketing</h2>
          <p>The Nexcent blog is the best place to read about the latest membership insights, trends and more.</p>
        </div>
        <div className="blog-grid">
          {posts.map(post => (
            <article className="blog-card" key={post.title}>
              <div className={`blog-art ${post.tone}`}><span>{post.tag}</span><div className="blog-art-shape" /></div>
              <div className="blog-card-content">
                <h3>{post.title}</h3>
                <a href="#blog">Read more <ArrowRight size={15} /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
