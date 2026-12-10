import { useState } from 'react';

// Contact details are placeholders. The form is front-end only for now —
// hook `onSubmit` up to a form service (e.g. Formspree) or a backend later.
export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
  };

  return (
    <section className="contact" id="contact">
      <h2 className="section-title">Contact</h2>
      <div className="contact__body">
        <div className="contact__info">
          <div>
            <h4>Studio</h4>
            <p>
              House 247, Road 18
              <br />
              Mohakhali DOHS, Dhaka Cantonment
              <br />
              Dhaka 1206
            </p>
          </div>
          <div>
            <h4>Email</h4>
            <p>
              <a href="mailto:hello@poached.studio">hello@poached.studio</a>
            </p>
          </div>
          <div>
            <h4>Phone</h4>
            <p>
              <a href="tel:+8801343668844">+880 1343 668844</a>
            </p>
          </div>
          <div>
            <h4>Follow</h4>
            <p className="contact__socials">
              <a href="https://www.instagram.com/poached.viz" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              {/* Replace with your Facebook page URL when ready */}
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a href="https://www.youtube.com/@poached.design" target="_blank" rel="noopener noreferrer">
                YouTube
              </a>
            </p>
          </div>
        </div>

        <form className="contact__form" onSubmit={onSubmit}>
          <label>
            Name
            <input name="name" type="text" required />
          </label>
          <label>
            Email
            <input name="email" type="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required />
          </label>
          <button type="submit">Send</button>
          {sent && <p className="contact__sent">Thank you — we'll be in touch soon.</p>}
        </form>
      </div>
    </section>
  );
}
