import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <img
               src="/images/bies-logo.png"
               alt="Brilliance International Education System (BIES) logo"
            />
            <p>An AI Enabled School — igniting curiosity, illuminating potential.</p>
          </div>
          <div>
            <h4>Campus</h4>
            <p>H # 29, Street 17, PWD Block C, Islamabad, Pakistan</p>
            <a
              className="footer-map-link"
               href="https://www.google.com/maps/search/?api=1&query=33.57014376682579,73.1442551014338"
               target="_blank"
               rel="noopener noreferrer"
            >
              📍 View on Map
            </a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href="tel:+92516103338">051-6103338</a>
            <a href="tel:+923325637029">+92 332 5637029 (WhatsApp)</a>
            <a href="mailto:bies.com.pk@gmail.com">bies.com.pk@gmail.com</a>
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/admission">Admission</Link>
            <Link href="/pu-programs">University Programs (PU)</Link>
            <Link href="/faculty">Our Faculty</Link>
            <Link href="/standards-guidelines">Standards &amp; Guidelines</Link>
            <Link href="/training">Montessori Training</Link>
            <Link href="/inspection-framework">Inspection Framework</Link>
            <Link href="/activities">Activities</Link>
            <Link href="/about">About Us</Link>
            <a href="https://ecampus.bies.com.pk" target="_blank" rel="noreferrer">Student Portal</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Brilliance International Education System (BIES). All rights reserved.</p>
          <div className="footer-social">
            <a href="https://web.facebook.com/BISS.edu" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.youtube.com/@brillianceinternationaleducati" target="_blank" rel="noreferrer">YouTube</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
