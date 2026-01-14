import Image from "next/image";
import Navbar from "./Components/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      {/* HERO SEC */}
      <section className="hero">
        <div className="hero-inner">

          {/* LEFT CONTENT */}
          <div className="hero-left">
            <h1>
              Do business in the world's busiest market,
              <br />the internet.
            </h1>

            <div className="hero-actions">
              <button className="btn-primary">Sign up - it's free</button>
              <button className="btn-outline">Schedule a free demo</button>
            </div>

            {/* TESTIMONIAL BOX */}
            <div className="hero-testimonial">
              <div className="testimonial-text">
                <p>
                  “NickName Commerce is an excellent ecommerce platform for our growth.
                  It's a world-class product at an affordable price.”
                </p>
                <strong>Ram Kumar Rajendran</strong>
                <span>Director, JFA</span>
              </div>

              <div className="testimonial-stats">
                <div><b>18,000</b><span>SKUs listed</span></div>
                <div><b>7000 /pm</b><span>Unique visits</span></div>
                <div><b>70%</b><span>Growth</span></div>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="hero-right">
            <img src="/images/nowner.jpg" alt="Customer" />
          </div>

        </div>
      </section>

      {/* HERO SEC END */}

      {/* TEMPLATES SEC */}

      <section className="nn-templates">
        <div className="nn-container">
          {/* Heading */}
          <div className="nn-templates-header">
            <span className="nn-eyebrow">Build</span>
            <h2>
              Build an online store that <br />
              <span className="highlight">never sleeps</span><span className="dot">.</span>
            </h2>

            <a href="#get-started" className="nn-outline-btn">
              Build an online store today →
            </a>
          </div>

          <>
            {/* Gallery */}
            <div className="nn-template-card">
              <div className="nn-template-grid">
                <div className="nn-template-item">
                  <img src="/images/set.png" alt="Template 1" />
                </div>
                <div className="nn-template-item">
                  <img src="/images/set2.png" alt="Template 2" />
                </div>
                <div className="nn-template-item">
                  <img src="/images/set3.png" alt="Template 3" />
                </div>
                <div className="nn-template-item">
                  <img src="/images/set2.png" alt="Template 4" />
                </div>
                <div className="nn-template-item">
                  <img src="/images/set.png" alt="Template 5" />
                </div>
                <div className="nn-template-item">
                  <img src="/images/set3.png" alt="Template 6" />
                </div>
                <div className="nn-template-item">
                  <img src="/images/set3.png" alt="Template 7" />
                </div>
                <div className="nn-template-item">
                  <img src="/images/set.png" alt="Template 8" />
                </div>
                <div className="nn-template-item">
                  <img src="/images/set2.png" alt="Template 9" />
                </div>
              </div>
            </div>
          </>

          {/* Features */}
          <div className="nn-template-features">
            <div>
              <h4>Show your brand in bold</h4>
              <p>
                Pick from customizable themes designed to attract your ideal
                customers.
              </p>
            </div>
            <div>
              <h4>Launch with zero code</h4>
              <p>
                Set up products, domain, and payments — start selling instantly.
              </p>
            </div>
            <div>
              <h4>Customize, start to finish</h4>
              <p>
                Control layouts, checkout flow, and customer experience end to end.
              </p>
            </div>
            <div>
              <h4>Curate pretty displays</h4>
              <p>
                Organize products beautifully and convert visitors faster.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TEMPLATES SEC END*/}

      <section className="nn-order-section">
        <span className="nn-tag">Manage</span>
        <h2>
          Your entire order cycle, <span>automated</span>
        </h2>

        <div className="nn-order-grid">
          <div className="nn-order-card">
            <div className="nn-icon">🛒</div>
            <h3>Order placed</h3>
            <p>Customers place orders seamlessly from your store.</p>
          </div>

          <div className="nn-order-card">
            <div className="nn-icon">💳</div>
            <h3>Payments received</h3>
            <p>Secure payments processed instantly.</p>
          </div>

          <div className="nn-order-card">
            <div className="nn-icon">📦</div>
            <h3>Order fulfilled</h3>
            <p>Inventory updates and shipping begin automatically.</p>
          </div>

          <div className="nn-order-card">
            <div className="nn-icon">🚚</div>
            <h3>Delivered</h3>
            <p>Products reach customers on time.</p>
          </div>

          <div className="nn-order-card highlight">
            <div className="nn-icon">❤️</div>
            <h3>Happy customers</h3>
            <p>Delight customers and grow your business.</p>
          </div>
        </div>
      </section>




      {/* FLOW SECTION END */}

      <section className="nn-feature-section">
        <div className="nn-feature-header">
          <span className="nn-feature-tag">Build, Manage, Market</span>
          <h2>A platform that grows with your needs</h2>
        </div>

        <div className="nn-feature-grid">
          {/* Card 1 */}
          <div className="nn-feature-card">
            <div className="nn-feature-icon code">{"</>"}</div>
            <h3>No coding, just creating</h3>
            <p>
              With our intuitive drag-and-drop builder and customizable templates,
              creating a professional online store has never been easier.
            </p>
          </div>

          {/* Card 2 */}
          <div className="nn-feature-card">
            <div className="nn-feature-icon gear">⚙️</div>
            <h3>Effortless management</h3>
            <p>
              Growth has never been easier. Manage products, orders, payments,
              shipping, and customer data seamlessly.
            </p>
          </div>

          {/* Card 3 */}
          <div className="nn-feature-card">
            <div className="nn-feature-icon sell">🧾</div>
            <h3>Sell everywhere</h3>
            <p>
              Reach customers on web, mobile, and social platforms—all from one
              powerful system.
            </p>
          </div>
        </div>
      </section>

      {/* ORDER FLOW SECTION END */}

      <section className="nn-sell">
        <div className="nn-sell-wrap">

          {/* LEFT */}
          <div className="nn-sell-cards">

            <div className="nn-sell-head">
              <h2>Sell smarter, not harder</h2>
              <p>Here's why NickName Commerce is the next big thing in the market.</p>
            </div>

            <div className="nn-card-row">
              <div className="nn-card analytics">
                <img src="/images/set2.png" alt="Template 9" />
                <h4>Smart analytics</h4>
                <p>Make data-driven choices with insights.</p>
              </div>

              <div className="nn-card payments active">
                <img src="/images/set.png" alt="Template 9" />
                <h4>Secure payments</h4>
                <p>Razorpay, Paytm & Stripe supported.</p>
              </div>

              <div className="nn-card marketing">
                <img src="/images/set3.png" alt="Template 9" />
                <h4>Effortless marketing</h4>
                <p>SEO & campaigns built-in.</p>
              </div>
            </div>

            <div className="nn-card wide operations">
              <img src="/images/set.png" alt="Template 9" />
              <h4>Streamlined operations</h4>
              <p>Orders, inventory & shipping in one place.</p>
            </div>

            <div className="nn-card wide mobile">
              <img src="/images/set2.png" alt="Template 9" />
              <h4>Mobile-ready sites</h4>
              <p>Perfect experience across all devices.</p>
            </div>

          </div>

          {/* RIGHT */}
          <div className="nn-sell-phone">
            <img src="/images/phone1.png" className="nn-phone" />
          </div>

        </div>
      </section>



      {/* ADMIN SECTION */}
      <section className="nn-admin-section" id="admin">
        <div className="nn-admin-container">

          <div className="nn-admin-header">
            <span className="nn-admin-tag">Admin Panel</span>
            <h2>Everything an admin needs, in one place</h2>
            <p>
              Manage your entire commerce operation with powerful tools designed
              for speed, clarity, and control.
            </p>
          </div>

          <div className="nn-admin-grid">

            <div className="nn-admin-card">
              <div className="nn-admin-icon">📊</div>
              <h4>Unified Dashboard</h4>
              <p>
                Track orders, revenue, customers, and performance from a single,
                easy-to-use dashboard.
              </p>
            </div>

            <div className="nn-admin-card highlight">
              <div className="nn-admin-icon">⚙️</div>
              <h4>Smart Automation</h4>
              <p>
                Automate order flow, inventory updates, notifications, and routine
                admin tasks effortlessly.
              </p>
            </div>

            <div className="nn-admin-card">
              <div className="nn-admin-icon">🔐</div>
              <h4>Role-based Access</h4>
              <p>
                Control who sees what. Assign roles for managers, staff, and
                operators securely.
              </p>
            </div>

            <div className="nn-admin-card highlight">
              <div className="nn-admin-icon">📦</div>
              <h4>Inventory Control</h4>
              <p>
                Monitor stock levels in real-time and prevent overselling with smart
                alerts.
              </p>
            </div>

            <div className="nn-admin-card">
              <div className="nn-admin-icon">📈</div>
              <h4>Reports & Insights</h4>
              <p>
                Make better decisions using sales analytics, growth metrics, and
                customer behavior insights.
              </p>
            </div>

            <div className="nn-admin-card highlight">
              <div className="nn-admin-icon">🚀</div>
              <h4>Scale with Confidence</h4>
              <p>
                Whether you manage 10 orders or 10,000, the admin panel scales
                smoothly with your business.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURES SECTION END */}


      {/* FAQ SECTION */}
      <section className="nn-faq-section" id="faq">
        <div className="nn-faq-container">
          <h2 className="nn-faq-title">Frequently Asked Questions</h2>

          <div className="nn-faq-list">

            <details className="nn-faq-item" open>
              <summary>
                <span>How easy is it to build an online store?</span>
                <i className="nn-faq-icon">−</i>
              </summary>
              <div className="nn-faq-content">
                NickName Commerce is designed to be beginner-friendly.
                Our drag-and-drop builder, ready templates, and automation
                tools help you launch your store quickly without coding.
              </div>
            </details>

            <details className="nn-faq-item">
              <summary>
                <span>Does NickName Commerce provide customer support?</span>
                <i className="nn-faq-icon">+</i>
              </summary>
              <div className="nn-faq-content">
                Yes. We provide email, chat, and priority support to help
                you resolve issues quickly and keep your business running.
              </div>
            </details>

            <details className="nn-faq-item">
              <summary>
                <span>How secure is NickName Commerce?</span>
                <i className="nn-faq-icon">+</i>
              </summary>
              <div className="nn-faq-content">
                We follow industry-grade security practices including
                SSL encryption, secure payments, role-based access, and
                regular audits.
              </div>
            </details>

          </div>
        </div>
      </section>

      {/* FAQ SECTION END */}




      {/* PRICING SECTION */}
      <section className="nn-pricing-section" id="pricing">
        <div className="nn-pricing-container">

          <div className="nn-pricing-header">
            <span className="nn-pricing-tag">Pricing</span>
            <h2>Simple, transparent pricing</h2>
            <p>No hidden charges. Choose a plan that fits your business.</p>
          </div>

          <div className="nn-pricing-grid">

            {/* BASIC */}
            <div className="nn-pricing-card">
              <h3>Starter</h3>
              <p className="nn-price">
                ₹999 <span>/ month</span>
              </p>
              <ul>
                <li>✔ 1 Store</li>
                <li>✔ 50 Products</li>
                <li>✔ Basic Analytics</li>
                <li>✔ Email Support</li>
              </ul>
              <button className="nn-pricing-btn">Get Started</button>
            </div>

            {/* POPULAR */}
            <div className="nn-pricing-card nn-popular">
              <div className="nn-badge">Most Popular</div>
              <h3>Professional</h3>
              <p className="nn-price">
                ₹2499 <span>/ month</span>
              </p>
              <ul>
                <li>✔ 3 Stores</li>
                <li>✔ Unlimited Products</li>
                <li>✔ Advanced Analytics</li>
                <li>✔ Payments & Automation</li>
                <li>✔ Priority Support</li>
              </ul>
              <button className="nn-pricing-btn nn-primary">
                Start Free Trial
              </button>
            </div>

            {/* ENTERPRISE */}
            <div className="nn-pricing-card">
              <h3>Enterprise</h3>
              <p className="nn-price">
                Custom
              </p>
              <ul>
                <li>✔ Unlimited Stores</li>
                <li>✔ Dedicated Manager</li>
                <li>✔ Custom Integrations</li>
                <li>✔ SLA Support</li>
              </ul>
              <button className="nn-pricing-btn">Contact Sales</button>
            </div>

          </div>
        </div>
      </section>

      {/* PRICING SECTION END */}



      {/* CTA SECTION */}
      <section className="nn-cta-section">
        <div className="nn-cta-card">

          {/* Decorative shapes */}
          <span className="nn-cta-shape shape-1"></span>
          <span className="nn-cta-shape shape-2"></span>

          <h2>
            What better day to start doing <br />
            business with the internet?
          </h2>

          <button className="nn-cta-btn">
            Create a store
          </button>

        </div>
      </section>

      {/* CTA SECTION END */}


      <footer className="nn-footer">
        <div className="nn-footer-container">

          {/* TOP GRID */}
          <div className="nn-footer-grid">

            {/* BRAND */}
            <div className="nn-footer-brand">
              <div className="nn-footer-logo">
                <img src="/images/logo.png" alt="NickName Logo" />
                <span>NickName</span>
              </div>
              <p>
                Build, manage, and grow your online business with a powerful,
                easy-to-use commerce platform.
              </p>
            </div>

            {/* LINKS */}
            <div className="nn-footer-links">
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#pricing">Pricing</a>
              <a href="#admin">Admin</a>
              <a href="#faq">FAQ</a>
            </div>

            <div className="nn-footer-links">
              <h4>Company</h4>
              <a href="#">About</a>
              <a href="#">Careers</a>
              <a href="#">Contact</a>
              <a href="#">Partners</a>
            </div>

            <div className="nn-footer-links">
              <h4>Support</h4>
              <a href="#">Help Center</a>
              <a href="#">Documentation</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>

          </div>

          {/* BOTTOM BAR */}
          <div className="nn-footer-bottom">
            <span>© {new Date().getFullYear()} NickName Infotech. All rights reserved.</span>

            <div className="nn-footer-social">
              <a href="#">in</a>
              <a href="#">𝕏</a>
              <a href="#">▶</a>
              <a href="#">📷</a>
            </div>
          </div>

        </div>
      </footer>












    </>
  );
}
