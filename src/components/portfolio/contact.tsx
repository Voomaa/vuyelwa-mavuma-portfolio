import { useState, type FormEvent, type MouseEvent } from "react";
import { ArrowRight, ArrowUp, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const LINKEDIN_URL = "https://www.linkedin.com/in/vuyelwa-mavuma/";

function openLinkedIn(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  let opened: Window | null = null;
  try {
    opened = window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer");
  } catch {
    opened = null;
  }
  if (!opened) window.location.href = LINKEDIN_URL;
}

export function Contact() {
  const [draftOpened, setDraftOpened] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get("subject") || "Portfolio enquiry");
    const body = `Hi Vuyelwa,\n\n${String(data.get("message") || "")}\n\nFrom: ${String(data.get("name") || "")}\nEmail: ${String(data.get("email") || "")}`;
    window.location.href = `mailto:mavumavuyelwa@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraftOpened(true);
  }
  return (
    <section id="contact" className="contact-band">
      <div className="page-width">
        <div className="contact-layout reveal">
          <div className="contact-copy">
            <span className="section-label">let’s connect</span>
            <h2 className="section-title">
              Let’s create
              <br />
              something <em>amazing</em>
              <br />
              together<span className="period">.</span>
            </h2>
            <p>
              Looking for someone who can bring structure, creativity and thoughtful support to your
              business? I’d love to hear from you.
            </p>
            <a className="email-link" href="mailto:mavumavuyelwa@gmail.com">
              mavumavuyelwa@gmail.com <ArrowRight />
            </a>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <div className="form-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                placeholder="Name & surname"
                autoComplete="name"
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>
            <div className="form-field form-full">
              <label htmlFor="contact-subject">What’s on your mind?</label>
              <input
                id="contact-subject"
                name="subject"
                placeholder="An opportunity, a project, a hello…"
                required
              />
            </div>
            <div className="form-field form-full">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me a little about it."
                rows={3}
                required
              />
            </div>
            <Button variant="organic" type="submit" className="contact-submit form-full">
              LET’S CONNECT <ArrowRight />
            </Button>
            {draftOpened && (
              <p className="form-status form-full" role="status">
                Your email draft is ready. Send it from your email app, or email me directly at
                mavumavuyelwa@gmail.com.
              </p>
            )}
          </form>
        </div>
        <footer className="footer">
          <div className="footer-brand">
            <span>VUYELWA MAVUMA</span>
            <span>© 2026</span>
          </div>
          <div className="footer-socials">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={openLinkedIn}
              aria-label="Vuyelwa on LinkedIn"
            >
              <Linkedin />
            </a>
            <a href="mailto:mavumavuyelwa@gmail.com" aria-label="Email Vuyelwa">
              <Mail />
            </a>
            <a href="#top" className="back-to-top" aria-label="Back to top">
              <ArrowUp />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
