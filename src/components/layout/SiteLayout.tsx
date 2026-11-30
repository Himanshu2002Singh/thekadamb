import { Outlet, ScrollRestoration } from "react-router";
import { EnquiryProvider } from "../../features/enquiry/EnquiryProvider";
import { WhatsAppButton } from "../WhatsAppButton";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** The shell around every page: header, footer, enquiry list and the WhatsApp button. */
export function SiteLayout() {
  return (
    <EnquiryProvider>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollRestoration />
    </EnquiryProvider>
  );
}
