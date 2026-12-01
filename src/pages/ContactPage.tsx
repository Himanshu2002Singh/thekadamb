import { useState, type FormEvent, type ReactNode } from "react";
import { useLocation, useSearchParams } from "react-router";
import { PageHero } from "../components/PageHero";
import { SITE, telLink, waLink } from "../config/site";
import { useEnquiry } from "../features/enquiry/context";
import { listText } from "../features/enquiry/message";
import { usePageMeta } from "../hooks/usePageMeta";

const VISITOR_TYPES = ["Homeowner", "Interior designer / Architect", "Retailer", "Importer / Distributor", "Hotel / Project"];

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function ContactPage() {
  usePageMeta("Contact · The Kadamb");
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { lines } = useEnquiry();
  const [sent, setSent] = useState(false);

  const whatsapp = waLink();
  // /contact?list=1 (from the enquiry drawer) starts the message with the visitor's list
  const message = searchParams.has("list") && lines.length > 0 ? `I'd like to enquire about:\n${listText(lines)}` : "";

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title={
          <>
            Let's make something <em>that lasts.</em>
          </>
        }
        text="Ask for the catalogue, a quote or a custom piece. We reply within one working day."
      />

      <div className="container contact">
        <aside className="contact-card wood">
          <h3>The Kadamb</h3>
          <dl>
            {SITE.email && (
              <Detail label="Email">
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </Detail>
            )}
            {SITE.phones.length > 0 && (
              <Detail label="Phone">
                {SITE.phones.map((phone) => (
                  <a key={phone} href={telLink(phone)}>
                    {phone}
                  </a>
                ))}
              </Detail>
            )}
            {whatsapp && (
              <Detail label="WhatsApp">
                <a href={whatsapp} target="_blank" rel="noopener">
                  Chat with us
                </a>
              </Detail>
            )}
            {SITE.address && <Detail label="Address">{SITE.address}</Detail>}
          </dl>
        </aside>

        <div>
          {sent ? (
            <div className="form-done">
              <h3>Thank you.</h3>
              <p className="muted">Your enquiry has been noted. Our team will get back to you within one working day.</p>
            </div>
          ) : (
            // A new visit to this page (say from the enquiry drawer) starts a fresh form
            <form key={location.key} noValidate onSubmit={submit}>
              <label>
                Name
                <input name="name" required autoComplete="name" />
              </label>
              <label>
                Email
                <input name="email" type="email" required autoComplete="email" />
              </label>
              <label>
                Phone
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
              <label>
                I am a
                <select name="type">
                  {VISITOR_TYPES.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </label>
              <label className="wide">
                Message
                <textarea
                  name="message"
                  required
                  defaultValue={message}
                  placeholder="Tell us which pieces you're interested in, sizes, quantities or finishes."
                />
              </label>
              <div className="wide">
                <button className="btn btn-dark" type="submit">
                  Send enquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
