import Image from "next/image";
import { ExperienceExplorer } from "@/components/ExperienceExplorer";
import { FacilityExplorer } from "@/components/FacilityExplorer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { RoomSwitcher } from "@/components/RoomSwitcher";

const footerLinks = [
  ["Our story", "#about"],
  ["Retreats", "#retreats"],
  ["Stay", "#stay"],
  ["Wellness", "#wellness"],
  ["Experiences", "#experiences"],
  ["Gallery", "#gallery"],
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <Header />
      <main id="content">
        <Hero />

        <section id="about" className="frame story-section" aria-labelledby="story-title">
          <div className="story-layout section-shell">
            <div className="story-copy">
              <h2 id="story-title">A place to come home to yourself</h2>
              <p>Holistic Horizon is an intimate wellness venue surrounded by rice fields, where nature, community and holistic healing come together.</p>
              <p>Personal care and thoughtful spaces make room for rest, connection and renewal.</p>
              <a className="text-link" href="#retreats">Discover the retreat</a>
            </div>
            <div className="story-images">
              <div className="story-image story-image-main">
                <ResponsiveImage name="story-pavilion" alt="The serene indoor practice space at Holistic Horizon" sizes="(min-width: 1024px) 38vw, 100vw" />
              </div>
              <div className="story-image">
                <ResponsiveImage name="retreat-detail" alt="Open-air villa lounge with views of the tropical garden" sizes="(min-width: 1024px) 24vw, 50vw" />
              </div>
              <div className="story-image">
                <ResponsiveImage name="story-welcome" alt="Fresh colourful produce prepared by the retreat chefs" sizes="(min-width: 1024px) 24vw, 50vw" />
              </div>
            </div>
          </div>
        </section>

        <section id="retreats" className="frame retreat-section" aria-labelledby="retreat-title">
          <div className="retreat-layout section-shell">
            <div className="retreat-copy">
              <h2 id="retreat-title">Bring your retreat to life</h2>
              <p>A tailored home for yoga teacher trainings, wellness programmes, detox retreats and meaningful group gatherings.</p>
              <ul className="retreat-services">
                <li>Flexible stays and retreat planning</li>
                <li>Personalised plant-forward menus</li>
                <li>Dedicated wellness and movement spaces</li>
                <li>In-house healing and guided Bali experiences</li>
              </ul>
              <a className="button button-dark" href="#contact">Start planning together</a>
            </div>
            <div className="retreat-images">
              <div className="retreat-image-main">
                <ResponsiveImage name="retreat-group" alt="A beautifully set group dining table at Holistic Horizon" sizes="(min-width: 1024px) 52vw, 100vw" />
              </div>
              <div className="retreat-image-secondary">
                <ResponsiveImage name="story-garden" alt="Holistic Horizon villa illuminated at dusk" sizes="(min-width: 1024px) 24vw, 40vw" />
              </div>
            </div>
          </div>
        </section>

        <section id="stay" className="frame stay-section" aria-labelledby="stay-title">
          <div className="section-shell">
            <div className="section-topline">
              <h2 id="stay-title">Stay your way</h2>
              <p>Four distinct room styles, thoughtful Balinese details and flexible private or shared arrangements.</p>
            </div>
            <RoomSwitcher />
          </div>
        </section>

        <section id="wellness" className="frame wellness-section" aria-labelledby="wellness-title">
          <div className="section-shell">
            <div className="section-topline">
              <h2 id="wellness-title">Space for every practice</h2>
              <p>Purpose-built settings for movement, meditation, learning and sound.</p>
            </div>
            <FacilityExplorer />
          </div>
        </section>

        <section id="nutrition" className="frame nutrition-section" aria-labelledby="nutrition-title">
          <div className="nutrition-layout section-shell">
            <div className="nutrition-copy">
              <h2 id="nutrition-title">Food that restores</h2>
              <p>Organic, whole-food cooking celebrates colourful local produce through predominantly vegetarian and vegan menus.</p>
              <ul>
                <li>Personalised dietary requirements</li>
                <li>Buffet and à la carte dining</li>
                <li>Fresh local fruit, vegetables and seafood</li>
              </ul>
              <a className="text-link" href="#contact">Plan your retreat menu</a>
            </div>
            <div className="nutrition-images">
              <div className="nutrition-image nutrition-image-main">
                <ResponsiveImage name="food-main" alt="Nourishing breakfast bowl prepared at Holistic Horizon" sizes="(min-width: 1024px) 33vw, 100vw" />
              </div>
              <div className="nutrition-image">
                <ResponsiveImage name="food-table" alt="A colourful freshly prepared wellness dish" sizes="(min-width: 1024px) 24vw, 50vw" />
              </div>
              <div className="nutrition-image">
                <ResponsiveImage name="food-juice" alt="Fresh fruit and vegetable juices" sizes="(min-width: 1024px) 24vw, 50vw" />
              </div>
            </div>
          </div>
        </section>

        <section id="experiences" className="frame experiences-section" aria-labelledby="experiences-title">
          <div className="section-shell experience-shell">
            <ExperienceExplorer />
          </div>
        </section>

        <section id="gallery" className="frame gallery-section" aria-labelledby="gallery-title">
          <div className="section-shell">
            <Gallery />
          </div>
        </section>

        <section id="contact" className="contact-section" aria-labelledby="contact-title">
          <div className="contact-media">
            <ResponsiveImage name="story-garden" alt="Holistic Horizon villa and pool welcoming guests at dusk" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div className="contact-copy">
            <h2 id="contact-title">Plan your stay</h2>
            <p>Tell us what you are planning. Our team will help shape a stay or retreat around your needs.</p>
            <div className="contact-actions">
              <a className="button button-primary" href="https://wa.me/6281139414633" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              <a className="text-link" href="mailto:info@holistichorizonbali.com">Email the retreat</a>
            </div>
            <address>
              <a href="https://maps.app.goo.gl/mbiv9nq6Qs4yYoka9" target="_blank" rel="noopener noreferrer">
                Jl. Bucu No.33, Kerobokan, Kuta Utara, Badung, Bali 80361
              </a>
              <a href="tel:+6281139414633">+62 811 3941 4633</a>
            </address>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a href="#top" className="footer-brand" aria-label="Back to the top">
            <Image src="/images/lotus.png" alt="" width={480} height={323} />
            <span>Holistic Horizon</span>
          </a>
          <nav className="footer-nav" aria-label="Footer navigation">
            {footerLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="footer-contact">
            <a href="mailto:info@holistichorizonbali.com">info@holistichorizonbali.com</a>
            <div>
              <a href="https://www.instagram.com/holistichorizonbali?igsh=MXBvNHZ5d2RxeDExYQ==" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://www.facebook.com/share/1JzykX1x2N/" target="_blank" rel="noopener noreferrer">Facebook</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© Holistic Horizon Bali 2026</span>
          <span>Wellness for body, mind and soul</span>
        </div>
      </footer>
    </>
  );
}
