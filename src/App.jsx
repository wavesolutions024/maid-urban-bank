import { useEffect, useMemo, useState } from "react";
import "./App.scss";
import logo from "./assets/Maid-urban-logo-C2C.png";
import hero_img from "./assets/hero-image.jpg";
import about_img from "./assets/about-image.jpg";
import instant_service1 from "./assets/instant-service1.jpg";
import instant_service2 from "./assets/flexible-emi-service2.jpg";
import instant_service3 from "./assets/gold-storage-service3.jpg";

const STICKY_NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Why Choose Us", href: "#why" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const FEATURE_CARDS = [
  {
    title: "Instant Approval",
    description: "Get your loan approved within minutes",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm1 14.59L7.7 12.3l1.4-1.4 3.9 3.88 7.3-7.3 1.4 1.42Z" />
      </svg>
    ),
  },
  {
    title: "Minimal Documentation",
    description: "Simple paperwork, fast processing",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Zm-7 2h5v2h-5Zm-4 0h2v2H8Zm0 4h10v2H8Zm0 4h10v2H8Zm0 4h10v2H8Z" />
      </svg>
    ),
  },
  {
    title: "Secure Gold Storage",
    description: "Bank-grade vault protection",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 1a7 7 0 0 0-7 7v3H4a1 1 0 0 0-1 1v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8a1 1 0 0 0-1-1h-1V8a7 7 0 0 0-7-7Zm-5 8a5 5 0 0 1 10 0v3H7Zm11 8H6v-6h12Z" />
      </svg>
    ),
  },
];

const SERVICE_CARDS = [
  {
    title: "Instant Gold Loan",
    description:
      "Get quick financial support by pledging your gold jewelry with minimal documentation.",
    image: instant_service1,
  },
  {
    title: "Flexible EMI Repayment",
    description:
      "Repay your loan comfortably through flexible EMI options designed to fit your financial needs.",
    image: instant_service2,
  },
  {
    title: "Safe Gold Storage",
    description:
      "Your gold jewelry is securely stored in high-security vaults with round-the-clock monitoring.",
    image: instant_service3,
  },
];

const STEPS = [
  {
    title: "Bring Your Gold Jewelry",
    description:
      "Visit any branch with your jewellery for an instant evaluation.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 6h14v2H5Zm0 6h14v2H5Zm0 6h10v2H5Z" />
      </svg>
    ),
  },
  {
    title: "Gold Valuation by Experts",
    description:
      "Our certified staff inspects and values your jewellery accurately.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2a7 7 0 0 1 5.9 10.4l3 6.1a1 1 0 0 1-1 1.4h-1v2a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-2H4a1 1 0 0 1-1-1 1 1 0 0 1 .1-.4l3-6.1A7 7 0 0 1 12 2Zm0 2a5 5 0 0 0-4.8 6.5l-.2.4-2.2 4.4h14.1l-2.2-4.4-.2-.4A5 5 0 0 0 12 4Z" />
      </svg>
    ),
  },
  {
    title: "Instant Loan Approval",
    description:
      "Receive approval quickly and get ready to receive funds via EMI.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10.011 10.011 0 0 0 12 2Zm5.7 9.3-6 6a1 1 0 0 1-1.4 0l-3-3a1 1 0 0 1 1.4-1.4l2.3 2.3 5.3-5.3a1 1 0 0 1 1.4 1.4Z" />
      </svg>
    ),
  },
  {
    title: "Receive Funds & Repay via EMI",
    description:
      "Collect your funds and repay conveniently with predictable EMIs.",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2a9 9 0 1 0 9 9 9.01 9.01 0 0 0-9-9Zm1 14h-2v-2h2Zm0-4h-2V6h2Z" />
      </svg>
    ),
  },
];

const STRENGTHS = [
  {
    title: "Fast Loan Approval",
    description: "Get access to funds quickly with near-immediate processing.",
  },
  {
    title: "Trusted Financial Institution",
    description:
      "A verified provider helping hundreds of customers each month.",
  },
  {
    title: "Safe Gold Storage",
    description:
      "Your jewellery is stored in secure vault facilities for peace of mind.",
  },
  {
    title: "Flexible EMI Options",
    description: "Choose a repayment plan that fits your budget and timeline.",
  },
  {
    title: "Transparent Loan Process",
    description: "No hidden charges — you always know what you’ll repay.",
  },
  {
    title: "Friendly Customer Support",
    description: "Our team is available to help you through every step.",
  },
];

const TESTIMONIALS = [
  {
    name: "Ramesh Patil",
    note: "Very quick gold loan process and helpful staff. Highly recommended!",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80",
    title: "Satisfied Customer",
  },
  {
    name: "Sunita Deshpande",
    note: "I got the loan within an hour. The EMI plan is very convenient and affordable.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    title: "Happy Client",
  },
  {
    name: "Vikas Sharma",
    note: "Maid Urban Bank made the entire process transparent and easy. My gold is safe with them.",
    avatar:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=200&q=80",
    title: "Returning Customer",
  },
];

const FAQS = [
  {
    question: "How much loan can I get for my gold?",
    answer:
      "The loan amount depends on the purity and weight of your gold. Our experts will assess and give you the best possible offer.",
  },
  {
    question: "Is my gold safe in the bank?",
    answer:
      "Yes. We store your gold in secured vaults under strict surveillance and insurance coverage.",
  },
  {
    question: "What documents are required?",
    answer:
      "You need a valid ID, address proof, and ownership proof of the gold jewellery.",
  },
  {
    question: "Can I repay the loan through EMI?",
    answer:
      "Absolutely. We offer flexible EMI plans that let you repay the loan comfortably.",
  },
  {
    question: "How long does loan approval take?",
    answer:
      "Approval usually takes only a few minutes once the valuation is complete.",
  },
];

function App() {
  const [activeFaq, setActiveFaq] = useState(0);

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
      },
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const faqItems = useMemo(
    () =>
      FAQS.map((faq, index) => ({
        ...faq,
        open: activeFaq === index,
        id: `faq-${index}`,
      })),
    [activeFaq],
  );

  return (
    <div className="App" id="home">
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#home">
            <img src={logo} alt="Maid Urban Bank logo" />
          </a>
          <nav className="nav">
            {STICKY_NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="btn btn--primary" href="#contact">
            Apply for Gold Loan
          </a>
        </div>
      </header>

      <main>
        <section className="hero section" data-reveal="fade-up">
          <div className="container hero-inner">
            <div className="hero-text">
              <h1 className="hero-title">
                Get Instant <span className="highlight">Gold Loan</span> with
                Easy EMI
              </h1>
              <p className="hero-desc">
                Unlock the value of your gold jewelry and get immediate
                financial support with Maid Urban Bank. Safe, secure, and fast
                loan approvals with flexible EMI repayment options.
              </p>
              <div className="hero-actions">
                <a className="btn btn--primary" href="#contact">
                  Apply for Gold Loan
                </a>
                <a className="btn btn--secondary" href="tel:+919876543210">
                  Call Now
                </a>
              </div>
            </div>

            <div className="hero-image">
              <img src={hero_img} alt="Gold loan at counter" />
            </div>
          </div>
        </section>

        <section className="features section section--narrow" data-reveal="fade-up">
          <div className="container">
            <div className="grid grid--3 feature-grid">
              {FEATURE_CARDS.map((card) => (
                <div key={card.title} className="feature-card">
                  <div className="feature-icon">{card.icon}</div>
                  <div className="feature-body">
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="about section" data-reveal="fade-up">
          <div className="container about-inner">
            <div className="about-image">
              <img src={about_img} alt="Gold stored in vault" />
            </div>
            <div className="about-text">
              <div className="label">About Us</div>
              <h2>About Maid Urban Bank</h2>
              <p>
                Maid Urban Bank provides reliable gold loan services designed to
                help individuals meet urgent financial needs. Customers can
                pledge their gold jewelry and receive instant loans with easy
                EMI repayment options.
              </p>
              <p>
                Our process is transparent, secure, and designed for
                convenience. With professional staff and safe vault storage,
                your gold remains protected while you receive quick financial
                assistance.
              </p>
            </div>
          </div>
        </section>

        <section id="services" className="services section" data-reveal="fade-up">
          <div className="container">
            <div className="top_service">
              <div className="label">What We Offer</div>

              <div className="section__title">Our Gold Loan Services</div>
            </div>

            <div className="grid grid--3 services-grid">
              {SERVICE_CARDS.map((item) => (
                <div key={item.title} className="service-card">
                  <div className="service-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="service-body">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="steps section" data-reveal="fade-up">
          <div className="container">
            <div className="top_process">
              <div className="section__label">Simple Steps</div>
              <div className="section__title">How Gold Loan Works</div>
            </div>

            <div className="grid grid--4 steps-grid">
              {STEPS.map((item, index) => (
                <div key={item.title} className="step-card">
                  <div className="step-icon">{item.icon}</div>
                  <div className="step-body">
                    <div className="step-label">
                      STEP {String(index + 1).padStart(2, "0")}
                    </div>
                    <h4>{item.title}</h4>
                    {/* <p>{item.description}</p> */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="why" className="strengths section" data-reveal="fade-up">
          <div className="container">
            <div className="top_strength">
              <div className="section__label">Our Strengths</div>
              <div className="section__title">Why Choose Us</div>
            </div>

            <div className="grid grid--3 strengths-grid">
              {STRENGTHS.map((item) => (
                <div key={item.title} className="strength-card">
                  <div className="strength-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 1a9 9 0 0 0-9 9v7a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4v-7a9 9 0 0 0-9-9Zm0 2a7 7 0 0 1 7 7v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7a7 7 0 0 1 7-7Z" />
                    </svg>
                  </div>
                  <div className="strength-body">
                    <h4>{item.title}</h4>
                    {/* <p>{item.description}</p> */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="testimonials section" data-reveal="fade-up">
          <div className="container">
            <div className="top_testimonial">
              <div className="section__label">Testimonials</div>
              <div className="section__title">What Our Customers Say</div>
            </div>

            <div className="grid grid--3 testimonials-grid">
              {TESTIMONIALS.map((item) => (
                <div key={item.name} className="testimonial">
                  <div className="testimonial-header">
                    <div className="avatar">
                      <img src={item.avatar} alt={item.name} />
                    </div>
                    <div className="info">
                      <h4>{item.name}</h4>
                      <p>{item.title}</p>
                    </div>
                  </div>
                  <p className="quote">“{item.note}”</p>
                  <div className="stars">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <svg key={index} viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 17.3 5.3 20l1-6.1L1.8 9.9l6.2-.9L12 3l2 6 6.2.9-4.5 3.9L18.7 20Z" />
                      </svg>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="faq section section--narrow" data-reveal="fade-up">
          <div className="container">
            <div className="top_faq">
              <div className="section__label">FAQ</div>
              <div className="section__title">Frequently Asked Questions</div>
            </div>
            {/* <div className="section__subtitle">
              Answers to the most common questions about our gold loan process.
            </div> */}

            <div className="faq-list">
              {faqItems.map((item, index) => (
                <div key={item.id} className="faq-item">
                  <div
                    className="faq-header"
                    onClick={() =>
                      setActiveFaq(activeFaq === index ? -1 : index)
                    }
                  >
                    <h4>{item.question}</h4>
                    <svg
                      className={`chevron ${item.open ? "open" : ""}`}
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="m12 15 5-5H7Z" />
                    </svg>
                  </div>
                  <div className={`faq-body ${item.open ? "open" : ""}`}>
                    <p>{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact section" data-reveal="fade-up">
          <div className="container">
             
             <div className="top_contact">
               <div className="section__label">GET IN TOUCH</div>

            <div className="section__title">Contact Us</div>
             </div>
          

            <div className="contact-grid">
              <div className="branches">
                <div className="branch-card">
                  <div className="branch-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2 2 7v13h20V7Zm0 2.2 8 4.3V18H4V8.5Zm0 1.9-5.5 2.9 5.5 2.9 5.5-2.9Z" />
                    </svg>
                  </div>
                  <div className="branch-content">
                    <h4>Uttam Nagar Branch</h4>
                    <p>+91 98765 43210</p>
                  </div>
                </div>

                <div className="branch-card">
                  <div className="branch-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2 2 7v13h20V7Zm0 2.2 8 4.3V18H4V8.5Zm0 1.9-5.5 2.9 5.5 2.9 5.5-2.9Z" />
                    </svg>
                  </div>
                  <div className="branch-content">
                    <h4>Wazirpur Branch</h4>
                    <p>+91 72762 79819</p>
                  </div>
                </div>
              </div>

              <form
                className="contact-form"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="field">
                  <label htmlFor="name">Your Name</label>
                  <input id="name" type="text" placeholder="Enter your name" />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div className="field">
                  <label htmlFor="message">Your Message</label>
                  <textarea id="message" placeholder="How can we help?" />
                </div>
                <div className="form-actions">
                  <button className="btn btn--primary" type="submit">
                    Apply for Gold Loan
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-col">
            <h4>Trusted Gold Loan Services</h4>
            <p>
              Helping individuals meet their financial needs with safe and
              secure gold loan solutions.
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-col">
            <h4>Branches</h4>
            <a href="#">Uttam Nagar Branch</a>
            <a href="#">Wazirpur Branch</a>
          </div>
        </div>
        <div className="footer-bottom">
          © {new Date().getFullYear()} Maid Urban Bank. All rights reserved.
        </div>
      </footer>

      <div className="floating-actions">
        <a
          className="fab fab--whatsapp"
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.52 3.48a11.94 11.94 0 0 0-16.9 0 11.74 11.74 0 0 0-3.44 8.36c0 2.07.55 4.1 1.6 5.9L2 22l4.4-1.16a11.8 11.8 0 0 0 5.32 1.38h.02c3.17 0 6.15-1.24 8.39-3.48a11.92 11.92 0 0 0 0-16.9Zm-8.22 15.44h-.01a9.66 9.66 0 0 1-4.64-1.23l-.33-.19-2.6.69.7-2.53-.21-.35a9.7 9.7 0 0 1-1.47-5.14 9.72 9.72 0 0 1 9.72-9.72c2.6 0 5.04 1.02 6.88 2.86a9.72 9.72 0 0 1 2.86 6.88 9.68 9.68 0 0 1-9.7 9.74Zm5.64-6.78c-.31-.16-1.84-.9-2.12-1.0-.27-.1-.47-.16-.67.16-.18.3-.7 1.0-.86 1.24-.16.26-.32.29-.6.1-.28-.2-1.1-.4-2.0-1.24-.73-.65-1.22-1.46-1.36-1.74-.14-.28-.02-.43.12-.59.12-.12.27-.32.41-.48.14-.16.19-.27.28-.46.09-.18.05-.34-.02-.48-.07-.14-.67-1.6-.92-2.2-.24-.57-.48-.5-.67-.51-.18-.01-.4-.01-.62-.01-.2 0-.52.08-.79.38-.27.31-1.04 1.02-1.04 2.45 0 1.43 1.06 2.82 1.21 3.01.15.19 2.1 3.2 5.1 4.49.71.31 1.26.49 1.69.63.71.24 1.36.2 1.87.12.57-.09 1.84-.75 2.1-1.48.26-.73.26-1.35.18-1.48-.07-.14-.26-.23-.57-.39Z" />
          </svg>
        </a>

        <a
          className="fab fab--call"
          href="tel:+919876543210"
          aria-label="Call Us"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 16.5a3.5 3.5 0 0 0-3.5-3.5h-1.84a1 1 0 0 0-.95.68l-.75 2.2a1 1 0 0 1-1.1.68c-1.2-.18-2.34-.68-3.35-1.38a9.03 9.03 0 0 1-3.1-3.1c-.7-1.01-1.2-2.15-1.38-3.35a1 1 0 0 1 .68-1.1l2.2-.75a1 1 0 0 0 .68-.95V6.5A3.5 3.5 0 0 0 7.5 3h-3A3.5 3.5 0 0 0 1 6.5C1 16.3 7.7 23 17.5 23a3.5 3.5 0 0 0 3.5-3.5v-3Z" />
          </svg>
        </a>
      </div>
    </div>
  );
}

export default App;
