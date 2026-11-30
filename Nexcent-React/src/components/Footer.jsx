import { ArrowRight, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer" id="register">
      <div className="container footer-top">
        <div className="footer-brand">
          <a className="brand brand-light" href="#home"><span className="brand-mark"><i /><i /><i /></span><span>Nexcent</span></a>
          <p>Copyright © 2026 Nexcent.<br />All rights reserved.</p>
          <div className="socials"><a href="#footer"><Instagram size={17} /></a><a href="#footer"><Twitter size={17} /></a><a href="#footer"><Youtube size={17} /></a><a href="#footer"><Linkedin size={17} /></a></div>
        </div>
        <div className="footer-column"><h3>Company</h3><a href="#home">About us</a><a href="#blog">Blog</a><a href="#features">Contact us</a><a href="#features">Pricing</a></div>
        <div className="footer-column"><h3>Support</h3><a href="#footer">Help center</a><a href="#footer">Terms of service</a><a href="#footer">Legal</a><a href="#footer">Privacy policy</a></div>
        <div className="footer-column newsletter"><h3>Stay up to date</h3><form onSubmit={e => e.preventDefault()}><input type="email" placeholder="Your email address" aria-label="Your email address" /><button aria-label="Subscribe"><ArrowRight size={18} /></button></form></div>
      </div>
    </footer>
  )
}
