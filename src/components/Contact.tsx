import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const socials = [
  { label: "GitHub",                href: "https://github.com/ABDULDANISH2907", external: true },
  { label: "LinkedIn",              href: "https://linkedin.com/in/danish2129",  external: true },
  { label: "@gmail.com", href: "mailto:danishabdul928@gmail.com", external: true },
  { label: "tel:+91 9284839747",       href: "tel:+91 9284839747",                  external: false },
];

const Contact = () => (
  <div className="contact-section section-container" id="contact">
    <div className="contact-container">
      <h3>Contact</h3>
      <div className="contact-flex">
        <div className="contact-box">
          <h4>Guild Hall</h4>
          <p><a href="https://linkedin.com/in/danish2129" target="_blank" rel="noreferrer" data-cursor="disable">LinkedIn — danish2129</a></p>
          <h4>Origin</h4>
          <p>B.E. Electronics &amp; Telecommunication Engineering</p>
          <p>P. R. Pote Patil, Amravati — Maharashtra, India</p>
        </div>

        <div className="contact-box">
          <h4>Summon Me</h4>
          {socials.map(({ label, href, external }) => (
            <a key={label} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} data-cursor="disable" className="contact-social">
              {label} <MdArrowOutward />
            </a>
          ))}
        </div>

        <div className="contact-box">
          <h2>Forged &amp; Conjured<br />by <span>Danish Abdul</span></h2>
          <h5><MdCopyright /> 2026 — All Rights Reserved</h5>
        </div>
      </div>
    </div>
  </div>
);

export default Contact;
