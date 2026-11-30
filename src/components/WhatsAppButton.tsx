import { waLink } from "../config/site";

/** Floating WhatsApp chat button, shown only when a number is set in .env. */
export function WhatsAppButton() {
  const href = waLink();
  if (!href) return null;

  return (
    <a className="wa-float" href={href} target="_blank" rel="noopener" aria-label="Chat with The Kadamb on WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3.2A12.8 12.8 0 0 0 5 22.5L3.3 28.7l6.4-1.7A12.8 12.8 0 1 0 16 3.2Zm0 23.3a10.5 10.5 0 0 1-5.4-1.5l-.4-.2-3.8 1 1-3.7-.2-.4A10.5 10.5 0 1 1 16 26.5Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.6 8.6 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.4Z" />
      </svg>
      <span className="wa-tip">Chat with us on WhatsApp</span>
    </a>
  );
}
