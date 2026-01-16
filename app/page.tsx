import Image from "next/image";
import Navbar from "./Components/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      {/* HERO SEC */}
      <section className="nn-hero">
        {/* Background image */}
        <div className="nn-hero-bg" />
        <div className="nn-hero-inner">
          {/* LEFT CONTENT */}
          <div className="nn-hero-content">
            <span className="nn-badge">Build • Manage • Scale</span>
            <h1>
              Create &amp; manage your online store
              <br />
              <span>from one powerful admin platform</span>
            </h1>
            <p>
              Launch stores, manage products, track orders, accept payments, and grow
              your business — all from a single dashboard.
            </p>
            <div className="nn-hero-actions">
              <a href="#" className="nn-btn-primary">
                Create Your Store
              </a>
              <a href="#" className="nn-btn-secondary">
                View Admin Demo
              </a>
            </div>
            <div className="nn-hero-note">
              🚀 Store Live • Orders • Payments • Delivery
            </div>
          </div>
          {/* RIGHT VISUALS */}
          <div className="nn-hero-visuals">
            <img
              src="/images/hero-img.png"
              alt="Admin Dashboard"
              className="nn-dashboard"
            />
            <img src="/images/Gphone1.jpg" alt="Mobile App" className="nn-phone" />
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

      <section className="flow-section">
        <h2 className="flow-title">
          Your entire order cycle,
          <span>automated</span>
        </h2>
        <div className="flow-row">
          <div className="flow-card user">
            <div className="icon">👤</div>
            <h4>Customer</h4>
            <p>Places an order</p>
          </div>
          <span className="flow-arrow">➜</span>
          <div className="flow-card">
            <div className="icon">🛒</div>
            <h4>Order Placed</h4>
            <p>Order captured online</p>
          </div>
          <span className="flow-arrow">➜</span>
          <div className="flow-card admin">
            <div className="icon">🧑‍💻</div>
            <h4>Admin Dashboard</h4>
            <p>Manage orders &amp; users</p>
          </div>
          <span className="flow-arrow">➜</span>
          <div className="flow-card">
            <div className="icon">💳</div>
            <h4>Payments</h4>
            <p>Secure &amp; instant</p>
          </div>
          <span className="flow-arrow">➜</span>
          <div className="flow-card">
            <div className="icon">🚚</div>
            <h4>Fulfillment</h4>
            <p>Inventory &amp; shipping</p>
          </div>
          <span className="flow-arrow">➜</span>
          <div className="flow-card success">
            <div className="icon">❤️</div>
            <h4>Happy Customers</h4>
            <p>Fast delivery &amp; trust</p>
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


      <section className="sell-section">
        <div className="sell-header">
          <h2>Sell smarter, not harder</h2>
          <p>Here's why NickName Commerce is the next big thing in the market.</p>
        </div>
        <div className="sell-grid">
          {/* Card 1 */}
          <div className="sell-card">
            <img src="/images/set.png" alt="Smart analytics" />
            <h3>Smart analytics</h3>
            <p>Make data-driven decisions with insights into sales and customers.</p>
          </div>
          {/* Card 2 (Highlight) */}
          <div className="sell-card highlight">
            <img src="/images/set3.png" alt="Secure payments" />
            <h3>Secure payments</h3>
            <p>Accept Razorpay, Paytm &amp; Stripe with fast and secure checkout.</p>
          </div>
          {/* Card 3 */}
          <div className="sell-card">
            <img src="/images/set2.png" alt="Marketing" />
            <h3>Effortless marketing</h3>
            <p>Run promotions and SEO campaigns without extra tools.</p>
          </div>
          {/* Card 4 */}
          <div className="sell-card">
            <img src="/images/set3.png" alt="Operations" />
            <h3>Streamlined operations</h3>
            <p>Track orders, manage inventory and shipping from one dashboard.</p>
          </div>
          {/* Card 5 */}
          <div className="sell-card">
            <img src="/images/set.png" alt="Mobile ready" />
            <h3>Mobile-ready sites</h3>
            <p>Your store looks perfect on mobile, tablet and desktop.</p>
          </div>
        </div>
        <div className="sell-footer">
          <button>Create a store</button>
        </div>
      </section>



      {/* SELL SMARTER SECTION END */}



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
