import { ArrowRight, Code2, Layers3, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={15} /> BUILDING STRONGER COMMUNITIES</span>
          <h1>Lessons and insights <span>from 8 years</span></h1>
          <p>Where to grow your business as a photographer: site or social media?</p>
          <a className="button button-primary" href="#register">Register <ArrowRight size={17} /></a>
          <div className="hero-dots"><b /><i /><i /></div>
        </div>
        <div className="hero-art" aria-label="Abstract digital workspace illustration">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-window">
            <div className="window-top"><span /><span /><span /></div>
            <div className="window-body">
              <div className="art-sidebar"><i /><i /><i /><i /></div>
              <div className="art-content">
                <div className="art-line long" /><div className="art-line medium" />
                <div className="art-cards"><b /><b /><b /></div>
                <div className="art-code"><Code2 size={32} /></div>
              </div>
            </div>
          </div>
          <div className="art-note"><Layers3 size={25} /></div>
          <div className="art-spark">✦</div>
        </div>
      </div>
    </section>
  )
}
