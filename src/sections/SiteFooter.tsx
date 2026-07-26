import { SOCIALS } from '../data'
import ContactForm from '../components/ContactForm'
import './SiteFooter.css'

const SiteFooter = () => (
  <footer id="contact" className="site-footer">
    <div className="sf-inner">
      <div className="sf-grid">
        {/* Left — thank you + details */}
        <div className="sf-left">
          <p className="sf-eyebrow">You made it to the end</p>
          <h2 className="sf-thanks">
            Thank you <span className="soft">for</span> visiting.
          </h2>

          <div className="sf-meta">
            <div>
              <span className="sf-k">Name</span>
              <span className="sf-v">Vansh Deep Srivastava</span>
            </div>
            <div>
              <span className="sf-k">Email</span>
              <a className="sf-v sf-link" href={`mailto:${SOCIALS.email}`}>
                {SOCIALS.email}
              </a>
            </div>
          </div>
        </div>

        {/* Right — AWS-connected contact form */}
        <div className="sf-right">
          <h3 className="sf-form-title">Send a message</h3>
          <ContactForm />
        </div>
      </div>
    </div>
  </footer>
)

export default SiteFooter
