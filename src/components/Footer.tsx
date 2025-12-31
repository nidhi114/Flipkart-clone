import React from "react";
import "./Footer.css";

const Footer: React.FC = () => {
  const footerLinks = {
    "ABOUT": [
      { label: "Contact Us", url: "#" },
      { label: "About Us", url: "#" },
      { label: "Careers", url: "#" },
      { label: "Flipkart Stories", url: "#" },
      { label: "Press", url: "#" },
      { label: "Corporate Information", url: "#" },
    ],
    "GROUP COMPANIES": [
      { label: "Myntra", url: "#" },
      { label: "Cleartrip", url: "#" },
      { label: "Shopsy", url: "#" }
    ],
    "HELP": [
      { label: "Payments", url: "#" },
      { label: "Shipping", url: "#" },
      { label: "Cancellation & Returns", url: "#" },
      { label: "FAQ", url: "#" }
    ],
    "CONSUMOR POLICY": [
      { label: "Return Policy", url: "#" },
      { label: "Terms of Use", url: "#" },
      { label: "Security", url: "#" },
      { label: "Privacy", url: "#" },
      { label: "Sitemap", url: "#" },
      { label: "Grivence redressal", url: "#" },
      { label: "EPR complience", url: "#" },
      { label: "FASSAI food safety connect app", url: "#" }
    ]
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        {Object.entries(footerLinks).map(([title, links], idx) => (
          <div className="footer-column" key={idx}>
            <h4>{title}</h4>
            {links.map((link, i) => (
              <a href={link.url} className="footer-link" key={i}>
                {link.label}
              </a>
            ))}
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <p>© 2025 Flipkart.com</p>
      </div>
    </footer>
  );
};

export default Footer;
