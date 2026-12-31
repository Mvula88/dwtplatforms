import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { CompanyContact } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | DWT Websites & Software",
  description: "How Digital Wave Technologies CC collects, uses and protects your personal information.",
};

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="What personal information we receive when you use this website or work with us, and what we do with it."
      lastUpdated="31 December 2026"
    >
      <h2>1. Who we are</h2>
      <p>
        This website, www.dwtplatforms.com, is run by Digital Wave Technologies CC (&ldquo;DWT&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), a web design and software business based in Ongwediva, Namibia. We are responsible for the personal information described in this policy.
      </p>

      <h2>2. Information we receive</h2>
      <ul>
        <li><strong>Enquiries.</strong> Our contact form asks for your name, email address, the service you are interested in and a message. The form does not save these details on our website. It opens WhatsApp with your message filled in, and we receive it only if you choose to send it. We then also see your WhatsApp number and profile details.</li>
        <li><strong>Direct contact.</strong> If you email, call or message us, including on social media, we receive your contact details and whatever you tell us.</li>
        <li><strong>Client information.</strong> If you become a client, we also keep what we need to do the work and manage your account, such as billing details, project content and access details you give us.</li>
        <li><strong>Technical information.</strong> Our hosting provider may automatically process basic data, such as your IP address, browser type and the pages requested, to deliver the website and keep it secure.</li>
      </ul>

      <h2>3. Cookies and tracking</h2>
      <p>We do not use advertising or analytics cookies on this website. If that changes, we will update this policy.</p>

      <h2>4. How we use your information</h2>
      <ul>
        <li>To answer your enquiry and prepare a quotation.</li>
        <li>To deliver, host, maintain and support the services you ask for.</li>
        <li>To send invoices, collect payment and keep business records.</li>
        <li>To protect our website and services, and to meet our legal obligations.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>5. Who we share it with</h2>
      <p>We share information only where it is needed:</p>
      <ul>
        <li>With companies that provide the services we rely on, such as website hosting, email, domain registration and WhatsApp. They handle information under their own terms and privacy policies.</li>
        <li>With professional advisers, such as accountants, where they need it to do their work.</li>
        <li>With authorities, where the law requires it.</li>
      </ul>
      <p>Some of these companies store information outside Namibia.</p>

      <h2>6. How long we keep it</h2>
      <p>We keep information for as long as we need it to deal with your enquiry, provide our services and meet our legal, tax and accounting obligations. After that we delete it.</p>

      <h2>7. Security</h2>
      <p>We take reasonable steps to protect your information from loss, misuse and unauthorised access. No website or messaging service is completely secure, so please do not put passwords or bank details in the contact form.</p>

      <h2>8. Your choices</h2>
      <p>You can ask us for a copy of the personal information we hold about you, or ask us to correct or delete it. We may need to confirm who you are first, and we may have to keep some records where the law requires it.</p>

      <h2>9. Websites we build for clients</h2>
      <p>Our clients are responsible for the personal information collected through their own websites and systems. If you have a question about one of those, please contact that business directly.</p>

      <h2>10. Other websites</h2>
      <p>This website links to other services, including WhatsApp, Facebook and Instagram. Their own privacy policies apply when you use them.</p>

      <h2>11. Changes to this policy</h2>
      <p>We may update this policy. The latest version will always be on this page, with the date it was last updated. Our <Link href="/terms">Terms of Service</Link> also apply to your use of this website.</p>

      <h2>12. Contact us</h2>
      <p>For questions or requests about your personal information:</p>
      <CompanyContact />
    </LegalPage>
  );
}
