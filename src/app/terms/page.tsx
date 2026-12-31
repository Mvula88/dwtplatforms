import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { CompanyContact } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service | DWT Websites & Software",
  description: "The terms that apply to this website and to services provided by Digital Wave Technologies CC.",
};

export default function TermsOfService() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="The terms that apply when you use this website or hire us for web design, software, hosting or support."
      lastUpdated="31 December 2026"
    >
      <h2>1. About these terms</h2>
      <p>
        These terms are between you and Digital Wave Technologies CC (&ldquo;DWT&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), based in Ongwediva, Namibia. By using this website or accepting a quotation from us, you agree to them. If a written quotation or agreement between us says something different, that document applies.
      </p>

      <h2>2. Quotations and prices</h2>
      <ul>
        <li>Prices on this website are in Namibian dollars and are a guide to our standard packages. They may change, but a change does not affect a quotation you have already accepted.</li>
        <li>Your quotation sets out what is included, the price and the expected timeline. Work starts once you accept it in writing, which includes email and WhatsApp, and make any upfront payment it asks for.</li>
        <li>Costs from other companies, such as domain names, paid plugins or payment gateway fees, are included only if your quotation says so. We will tell you about them before you have to pay.</li>
      </ul>

      <h2>3. Changes to the work</h2>
      <p>If you ask for something outside your quotation, we will tell you the extra cost and time, and get your approval before we start on it.</p>

      <h2>4. What we need from you</h2>
      <ul>
        <li>Content, images, feedback and access details, on time. Delays in receiving these may move the delivery date.</li>
        <li>Permission to use everything you give us. You confirm that you own it or have the right to use it.</li>
      </ul>

      <h2>5. Payment</h2>
      <p>Payment is due on the dates shown in your quotation or invoice. If a payment is late, we may pause work or suspend services until it is paid, after giving you notice.</p>

      <h2>6. Cancellation and refunds</h2>
      <p>You may cancel a project at any time by telling us in writing. You will need to pay for the work done and any costs we have committed to on your behalf up to that date. If you have paid more than that, we will refund the difference.</p>

      <h2>7. Ownership</h2>
      <ul>
        <li>You keep ownership of the content you give us.</li>
        <li>Once you have paid in full, you own the final website design and content we created specifically for you.</li>
        <li>We keep ownership of our own products, such as NamClass, and of tools and code we reuse across projects. You may use any of that reusable code included in your project for as long as you use the project.</li>
        <li>Open-source and other third-party software stays under its own licence.</li>
      </ul>
      <p>Ownership of custom software is set out in the quotation or agreement for that project.</p>

      <h2>8. Hosting and domains</h2>
      <ul>
        <li>Hosting is billed monthly unless we agree otherwise. You can cancel by giving us written notice before your next billing date.</li>
        <li>We work to keep hosted websites online, but we rely on other providers and cannot promise uninterrupted service.</li>
        <li>You may not use our hosting for anything unlawful, or to send spam or spread malware. We may suspend a website that does this.</li>
        <li>If you leave, ask us for a copy of your website files before your hosting ends.</li>
      </ul>

      <h2>9. Support</h2>
      <p>Our packages include free support for the period shown with the package, starting when your website goes live. It covers fixing faults in our work and helping you use the website. New pages, new features, redesigns, and faults caused by changes made by someone else are quoted separately.</p>

      <h2>10. Search results</h2>
      <p>Our search engine optimisation work helps people find your website, but search engines decide their own rankings. We cannot guarantee a particular position, number of visitors or level of sales.</p>

      <h2>11. Our responsibility to you</h2>
      <p>We will do our work with reasonable skill and care. As far as the law allows, we are not responsible for indirect losses such as lost profit or lost data, or for failures of services run by other companies. Our total responsibility for a claim is limited to the amount you paid us for the service it relates to. Nothing in these terms removes rights or responsibilities that cannot be excluded by law.</p>

      <h2>12. Using this website</h2>
      <p>The information on this website is general and may change. Please do not copy its content or branding without our permission, or try to disrupt it or gain unauthorised access to it.</p>

      <h2>13. Privacy</h2>
      <p>Our <Link href="/privacy">Privacy Policy</Link> explains how we handle personal information.</p>

      <h2>14. Law and disputes</h2>
      <p>These terms are governed by the laws of Namibia. If something goes wrong, please contact us first so we can try to resolve it. If we cannot, the courts of Namibia will decide the matter.</p>

      <h2>15. Changes to these terms</h2>
      <p>We may update these terms. The latest version will be on this page. The version in place when you accepted your quotation continues to apply to that project.</p>

      <h2>16. Contact us</h2>
      <CompanyContact />
    </LegalPage>
  );
}
