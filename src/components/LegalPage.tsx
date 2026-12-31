import { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

interface LegalPageProps {
  title: string;
  intro: string;
  lastUpdated: string;
  children: ReactNode;
}

export default function LegalPage({ title, intro, lastUpdated, children }: LegalPageProps) {
  return (
    <>
      <Navigation />
      <main style={{ backgroundColor: "#ffffff" }}>
        <style>{`
          .legal-content h2 { font-size: 22px; color: #0d4f4f; margin: 40px 0 12px; }
          .legal-content h2:first-child { margin-top: 0; }
          .legal-content p, .legal-content li { font-size: 16px; line-height: 1.75; color: #444444; }
          .legal-content p { margin-bottom: 14px; }
          .legal-content ul { list-style: disc; padding-left: 24px; margin-bottom: 14px; }
          .legal-content li { margin-bottom: 8px; }
          .legal-content a { color: #0d4f4f; text-decoration: underline; overflow-wrap: anywhere; }
        `}</style>
        <header style={{ background: "linear-gradient(135deg, #0d4f4f 0%, #1a6b6b 100%)", color: "#ffffff", padding: "128px 24px 56px" }}>
          <div style={{ maxWidth: "768px", margin: "0 auto" }}>
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, marginBottom: "16px" }}>{title}</h1>
            <p style={{ fontSize: "18px", lineHeight: 1.7, color: "rgba(255, 255, 255, 0.85)" }}>{intro}</p>
            <p style={{ fontSize: "14px", marginTop: "16px", color: "rgba(255, 255, 255, 0.7)" }}>Last updated: {lastUpdated}</p>
          </div>
        </header>
        <div className="legal-content" style={{ maxWidth: "816px", margin: "0 auto", padding: "56px 24px 80px" }}>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}

export function CompanyContact() {
  return (
    <ul>
      <li>Digital Wave Technologies CC, Ongwediva, Namibia</li>
      <li>Email: <a href="mailto:info@dwtplatforms.com">info@dwtplatforms.com</a></li>
      <li>Phone and WhatsApp: <a href="tel:+264813214813">+264 81 321 4813</a></li>
    </ul>
  );
}
