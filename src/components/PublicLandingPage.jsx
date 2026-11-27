import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Check,
  ChevronRight,
  ClipboardList,
  House,
  LayoutDashboard,
  Menu,
  Package,
  ReceiptText,
  ScanLine,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Wallet,
  X,
  Zap,
} from 'lucide-react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import {
  dashboardCategories,
  dashboardStatistics,
  dashboardTransactions,
  weeklySales,
} from '../data/dashboardPreview.js'
import './PublicLandingPage.css'

const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features#features' },
  { label: 'How It Works', to: '/features#how-it-works' },
  { label: 'About', to: '/about#about' },
  { label: 'Contact', to: '/contact#contact' },
]

const featureCards = [
  {
    title: 'Product Management',
    description: 'Plan a clear catalogue for items, categories, prices and stock details.',
    status: 'Planned',
    icon: Package,
    tone: 'mint',
  },
  {
    title: 'Inventory Management',
    description: 'Keep stock quantities and low-stock attention in one organized workflow.',
    status: 'Planned',
    icon: Boxes,
    tone: 'teal',
  },
  {
    title: 'Sales & Billing',
    description: 'Bring checkout totals and daily transaction records together.',
    status: 'Planned',
    icon: ReceiptText,
    tone: 'gold',
  },
  {
    title: 'Purchase Management',
    description: 'Track incoming stock, purchase costs and restocking activity.',
    status: 'Planned',
    icon: ClipboardList,
    tone: 'blue',
  },
  {
    title: 'Supplier Management',
    description: 'Keep supplier contacts and replenishment history easy to find.',
    status: 'Planned',
    icon: Truck,
    tone: 'violet',
  },
  {
    title: 'Business Analytics',
    description: 'See the dashboard layout for sales, stock value and shop activity.',
    status: 'Preview data',
    icon: BarChart3,
    tone: 'emerald',
  },
]

const workflowSteps = [
  {
    number: '01',
    title: 'Add your products',
    description: 'Build your catalogue with the details and quantities your shop needs.',
    icon: Package,
  },
  {
    number: '02',
    title: 'Manage daily operations',
    description: 'Record sales and purchases while keeping inventory up to date.',
    icon: ShoppingCart,
  },
  {
    number: '03',
    title: 'Track your performance',
    description: 'Review stock levels and business activity from your dashboard.',
    icon: BarChart3,
  },
]

const productLinks = [
  { label: 'Product Management', to: '/products' },
  { label: 'Inventory', to: '/inventory' },
  { label: 'Sales & Billing', to: '/sales' },
  { label: 'Purchases', to: '/purchases' },
  { label: 'Reports', to: '/reports' },
]

function PublicHeaderContent() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  return (
    <header className="public-header">
      <Link aria-label="StockNest home" className="public-brand" onClick={() => setMenuOpen(false)} to="/">
        <img alt="" height="42" src="/stocknest-logo.png" width="42" />
        <span>
          <strong>StockNest</strong>
          <small>Local Stock Shop Management</small>
        </span>
      </Link>

      <nav
        aria-label="Public navigation"
        className={`public-navigation${menuOpen ? ' public-navigation-open' : ''}`}
        id="public-navigation"
      >
        {navigationLinks.map((item) => (
          <Link key={item.label} onClick={() => setMenuOpen(false)} to={item.to}>
            {item.label}
          </Link>
        ))}
        <div className="public-mobile-actions">
          <Link className="public-button public-button-outline" onClick={() => setMenuOpen(false)} to="/login">
            Login
          </Link>
          <Link className="public-button public-button-primary" onClick={() => setMenuOpen(false)} to="/register">
            Get Started Free <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </nav>

      <div className="public-header-actions">
        <Link className="public-button public-button-outline" to="/login">Login</Link>
        <Link className="public-button public-button-primary" to="/register">
          Get Started Free <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>

      <button
        aria-controls="public-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        className="public-menu-toggle"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
        type="button"
      >
        {menuOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
      </button>
    </header>
  )
}

function PublicHeader() {
  const location = useLocation()
  return <PublicHeaderContent key={`${location.pathname}${location.hash}`} />
}

function PublicFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="public-footer">
      <div className="public-footer-inner">
        <div className="public-footer-brand">
          <Link aria-label="StockNest home" className="public-brand" to="/">
            <img alt="" height="48" src="/stocknest-logo.png" width="48" />
            <span>
              <strong>StockNest</strong>
              <small>Local Stock Shop Management</small>
            </span>
          </Link>
          <p>Simple, thoughtful tools for more organized local shop management.</p>
        </div>

        <div className="public-footer-column">
          <h2>Quick Links</h2>
          <Link to="/">Home</Link>
          <Link to="/features#features">Features</Link>
          <Link to="/features#how-it-works">How It Works</Link>
          <Link to="/about#about">About</Link>
          <Link to="/contact#contact">Contact</Link>
        </div>

        <div className="public-footer-column">
          <h2>Product</h2>
          {productLinks.map((item) => <Link key={item.label} to={item.to}>{item.label}</Link>)}
        </div>

        <div className="public-footer-column">
          <h2>Account</h2>
          <Link to="/login">Login</Link>
          <Link to="/register">Get Started</Link>
          <Link to="/contact#contact">Support</Link>
        </div>
      </div>

      <div className="public-footer-bottom">
        <span>© {year} StockNest. All rights reserved.</span>
        <span className="public-footer-credit">
          Developed with care by{' '}
          <a href="https://manishpro.in/" rel="noopener noreferrer" target="_blank">
            Manish Kumar
          </a>
        </span>
        <div>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  )
}

export function PublicSiteLayout() {
  return (
    <div className="public-site">
      <PublicHeader />
      <Outlet />
      <PublicFooter />
    </div>
  )
}

function TrustHighlight({ icon: Icon, children }) {
  return (
    <span className="hero-trust-item">
      <span><Icon aria-hidden="true" size={20} /></span>
      {children}
    </span>
  )
}

function MiniLineChart({ className = '' }) {
  const min = Math.min(...weeklySales.map((item) => item.sales))
  const max = Math.max(...weeklySales.map((item) => item.sales))
  const points = weeklySales
    .map((item, index) => {
      const x = (index / (weeklySales.length - 1)) * 220
      const y = 52 - ((item.sales - min) / (max - min)) * 37
      return `${x},${y}`
    })
    .join(' ')

  return (
    <svg
      aria-hidden="true"
      className={`preview-line-chart ${className}`}
      preserveAspectRatio="none"
      viewBox="0 0 220 64"
    >
      <path d="M0 56 H220" fill="none" stroke="#e5eeeb" strokeWidth="1" />
      <polyline
        fill="none"
        points={points}
        stroke="#08a98f"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      {points.split(' ').map((point) => {
        const [cx, cy] = point.split(',')
        return <circle cx={cx} cy={cy} fill="#fff" key={point} r="3" stroke="#08a98f" strokeWidth="2" />
      })}
    </svg>
  )
}

function PhonePreview({ className = '' }) {
  return (
    <div
      aria-label="StockNest mobile dashboard preview using the app's sample dashboard data"
      className={`preview-phone ${className}`}
      role="img"
    >
      <div className="phone-hardware">
        <div className="phone-top-cutout" />
        <div className="phone-screen">
          <div className="phone-app-header">
            <img alt="" height="25" src="/stocknest-icon-192.png" width="25" />
            <span>
              <strong>StockNest</strong>
              <small>Good morning, Amit</small>
            </span>
            <span className="phone-avatar">A</span>
          </div>
          <div className="phone-preview-label">SAMPLE DASHBOARD</div>
          <div className="phone-stat-grid">
            {dashboardStatistics.map((stat) => (
              <div className={`phone-stat ${stat.tone}`} key={stat.label}>
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
          <div className="phone-chart-card">
            <div className="phone-card-title">
              <span>Sales overview</span>
              <small>This week</small>
            </div>
            <MiniLineChart />
          </div>
          <div className="phone-transactions">
            <div className="phone-card-title">
              <span>Recent activity</span>
              <small>View all</small>
            </div>
            {dashboardTransactions.slice(0, 2).map((transaction) => (
              <div className="phone-transaction" key={transaction.name}>
                <span className={`phone-transaction-icon ${transaction.tone}`} aria-hidden="true">
                  {transaction.icon}
                </span>
                <span>
                  <strong>{transaction.name}</strong>
                  <small>{transaction.type} · {transaction.quantity}</small>
                </span>
                <b>{transaction.amount}</b>
              </div>
            ))}
          </div>
          <div className="phone-bottom-nav">
            {[House, Package, ShoppingCart, Boxes].map((Icon, index) => (
              <span className={index === 0 ? 'active' : ''} key={Icon.displayName ?? index}>
                <Icon aria-hidden="true" size={14} />
                <small>{['Home', 'Products', 'Sales', 'Stock'][index]}</small>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function FloatingMetric({ icon: Icon, label, value, className = '' }) {
  return (
    <div className={`hero-floating-metric ${className}`}>
      <span><Icon aria-hidden="true" size={22} /></span>
      <div>
        <small>{label}</small>
        <strong>{value}</strong>
      </div>
    </div>
  )
}

function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="public-hero">
      <div className="public-container hero-grid">
        <div className="hero-copy">
          <span className="hero-eyebrow"><ScanLine aria-hidden="true" size={14} /> Smart Retail Management</span>
          <h1 id="hero-title">
            Run Your Shop Smarter with <span>StockNest</span>
          </h1>
          <p className="hero-description">
            Manage your products, track inventory, process sales, monitor stock levels and grow your
            retail business — all from one simple platform.
          </p>
          <div className="hero-actions">
            <Link className="public-button public-button-primary public-button-large" to="/register">
              Get Started Free <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <Link className="public-button public-button-play" to="/features#features">
              <span><ChevronRight aria-hidden="true" size={15} /></span>
              Explore Features
            </Link>
          </div>
          <div aria-label="Designed for everyday retail" className="hero-trust-row">
            <TrustHighlight icon={Boxes}>Easy stock management</TrustHighlight>
            <TrustHighlight icon={Zap}>Faster daily workflow</TrustHighlight>
            <TrustHighlight icon={BarChart3}>Clear shop insights</TrustHighlight>
          </div>
        </div>

        <div className="hero-showcase">
          <div aria-hidden="true" className="hero-showcase-orbit" />
          <FloatingMetric
            className="metric-products"
            icon={Package}
            label="Products"
            value={dashboardStatistics[0].value}
          />
          <FloatingMetric
            className="metric-sales"
            icon={ShoppingCart}
            label="Today's sales"
            value={dashboardStatistics[2].value}
          />
          <FloatingMetric
            className="metric-low-stock"
            icon={ShieldCheck}
            label="Low stock items"
            value={dashboardStatistics[3].value}
          />
          <PhonePreview className="hero-phone" />
          <span className="showcase-caption">Sample dashboard · Preview data</span>
        </div>
      </div>
    </section>
  )
}

function FeaturesSection() {
  return (
    <section aria-labelledby="features-title" className="public-section features-section" id="features">
      <div className="public-container">
        <div className="section-heading">
          <span className="section-eyebrow">Built for local retail</span>
          <h2 id="features-title">Everything Your Shop Needs, All in One Place</h2>
          <p>Thoughtful tools for day-to-day shop management, introduced in clear stages.</p>
        </div>
        <div className="feature-grid">
          {featureCards.map((feature) => {
            const Icon = feature.icon
            return (
              <article className="feature-card" key={feature.title}>
                <div className={`feature-icon ${feature.tone}`}>
                  <Icon aria-hidden="true" size={26} />
                </div>
                <span className={`feature-status${feature.status === 'Preview data' ? ' status-preview' : ''}`}>
                  {feature.status}
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="feature-card-arrow"><ArrowRight aria-hidden="true" size={16} /></span>
              </article>
            )
          })}
        </div>

        <aside className="about-strip" id="about">
          <div className="about-strip-icon"><ShieldCheck aria-hidden="true" size={29} /></div>
          <div>
            <span className="section-eyebrow">About StockNest</span>
            <h3>Made for the rhythm of a local shop.</h3>
            <p>
              StockNest is a mobile-first workspace for independent retailers. The dashboard shown
              here uses sample data; operational tools are marked as planned until they are ready.
            </p>
          </div>
          <Link className="about-strip-link" to="/about#about">
            Our approach <ChevronRight aria-hidden="true" size={17} />
          </Link>
        </aside>
      </div>
    </section>
  )
}

function HowItWorksSection() {
  return (
    <section
      aria-labelledby="how-title"
      className="public-section how-section"
      id="how-it-works"
    >
      <div className="public-container">
        <div className="section-heading">
          <span className="section-eyebrow">A simple workflow</span>
          <h2 id="how-title">Manage Your Shop in Three Simple Steps</h2>
          <p>A clear workflow designed around the way local retail runs.</p>
        </div>
        <div className="workflow-grid">
          {workflowSteps.map((step, index) => {
            const Icon = step.icon
            return (
              <article className="workflow-card" key={step.number}>
                <span className="workflow-number">{step.number}</span>
                <span className="workflow-icon"><Icon aria-hidden="true" size={29} /></span>
                {index < workflowSteps.length - 1 && <span aria-hidden="true" className="workflow-connector" />}
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            )
          })}
        </div>
        <p className="workflow-preview-note">
          <InfoIcon /> The workflow tools are planned; the dashboard currently contains sample preview data.
        </p>
      </div>
    </section>
  )
}

function InfoIcon() {
  return <ShieldCheck aria-hidden="true" size={15} />
}

function DesktopPreview() {
  const maxSale = Math.max(...weeklySales.map((day) => day.sales))

  return (
    <div
      aria-label="StockNest desktop dashboard preview using the app's sample dashboard data"
      className="desktop-device"
      role="img"
    >
      <div className="desktop-monitor">
        <div className="desktop-browser-bar">
          <span className="browser-dots"><i /><i /><i /></span>
          <span className="browser-address"><ShieldCheck aria-hidden="true" size={10} /> app.stocknest.local / dashboard</span>
          <span className="browser-preview-label">PREVIEW</span>
        </div>
        <div className="desktop-app-layout">
          <aside className="desktop-sidebar">
            <div className="desktop-sidebar-brand">
              <img alt="" height="25" src="/stocknest-icon-192.png" width="25" />
              <strong>StockNest</strong>
            </div>
            {[
              { label: 'Dashboard', icon: LayoutDashboard, active: true },
              { label: 'Products', icon: Package },
              { label: 'Inventory', icon: Boxes },
              { label: 'Sales', icon: ShoppingCart },
              { label: 'Purchases', icon: ClipboardList },
              { label: 'Reports', icon: BarChart3 },
            ].map((item) => {
              const Icon = item.icon
              return (
                <span className={`desktop-sidebar-item${item.active ? ' active' : ''}`} key={item.label}>
                  <Icon aria-hidden="true" size={13} /> {item.label}
                </span>
              )
            })}
          </aside>
          <div className="desktop-dashboard">
            <div className="desktop-dashboard-header">
              <div>
                <small>YOUR SHOP</small>
                <strong>Good morning, Amit</strong>
              </div>
              <span className="desktop-demo-tag">Sample data</span>
            </div>
            <div className="desktop-stat-grid">
              {dashboardStatistics.map((stat) => (
                <div className="desktop-stat" key={stat.label}>
                  <span>{stat.label}</span>
                  <strong>{stat.value}</strong>
                  <small>{stat.detail}</small>
                </div>
              ))}
            </div>
            <div className="desktop-dashboard-columns">
              <section className="desktop-preview-panel desktop-sales-panel">
                <div className="desktop-panel-heading">
                  <strong>Sales overview</strong>
                  <small>This week</small>
                </div>
                <MiniLineChart className="desktop-line-chart" />
                <div className="desktop-chart-days">
                  {weeklySales.map((day) => <span key={day.day}>{day.day}</span>)}
                </div>
              </section>
              <section className="desktop-preview-panel desktop-category-panel">
                <div className="desktop-panel-heading">
                  <strong>Stock by category</strong>
                  <small>Preview</small>
                </div>
                {dashboardCategories.map((category) => (
                  <div className="desktop-category-row" key={category.name}>
                    <i style={{ backgroundColor: category.color }} />
                    <span>{category.name}</span>
                    <strong>{category.percent}%</strong>
                  </div>
                ))}
              </section>
            </div>
            <section className="desktop-preview-panel desktop-transactions">
              <div className="desktop-panel-heading">
                <strong>Recent transactions</strong>
                <small>Sample</small>
              </div>
              {dashboardTransactions.slice(0, 2).map((transaction) => (
                <div className="desktop-transaction-row" key={transaction.name}>
                  <span>{transaction.name}</span>
                  <small>{transaction.type} · {transaction.quantity}</small>
                  <strong>{transaction.amount}</strong>
                </div>
              ))}
            </section>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="desktop-monitor-neck" />
      <div aria-hidden="true" className="desktop-monitor-base" />
      <span className="desktop-preview-caption">
        {maxSale > 0 ? 'Sample dashboard · Preview data' : 'Dashboard preview'}
      </span>
    </div>
  )
}

function ShowcaseSection() {
  return (
    <section aria-labelledby="showcase-title" className="public-section showcase-section" id="showcase">
      <div className="public-container">
        <div className="section-heading">
          <span className="section-eyebrow">App showcase</span>
          <h2 id="showcase-title">Powerful Management. Beautiful Experience.</h2>
          <p>Explore a sample of the StockNest dashboard on mobile and desktop.</p>
        </div>
        <div className="showcase-grid">
          <article className="showcase-card showcase-mobile-card">
            <div className="showcase-card-copy">
              <span className="showcase-device-label"><span /> Mobile app</span>
              <h3>Your shop, in your pocket.</h3>
              <p>Quickly scan the dashboard overview on a phone-sized screen.</p>
              <ul>
                <li><Check aria-hidden="true" size={15} /> At-a-glance sample metrics</li>
                <li><Check aria-hidden="true" size={15} /> Recent activity preview</li>
                <li><Check aria-hidden="true" size={15} /> Compact mobile navigation</li>
              </ul>
            </div>
            <PhonePreview className="showcase-phone" />
          </article>

          <article className="showcase-card showcase-desktop-card">
            <div className="showcase-card-copy">
              <span className="showcase-device-label"><span /> Desktop app</span>
              <h3>A clearer view of your shop.</h3>
              <p>See how the same sample dashboard data fits on a larger workspace.</p>
            </div>
            <DesktopPreview />
          </article>
        </div>
      </div>
    </section>
  )
}

function FinalCallToAction() {
  return (
    <section aria-labelledby="contact-title" className="public-container final-cta" id="contact">
      <div className="final-cta-mark">
        <img alt="" height="62" src="/stocknest-icon-192.png" width="62" />
      </div>
      <div className="final-cta-copy">
        <span className="section-eyebrow">A simpler shop day starts here</span>
        <h2 id="contact-title">Ready to Manage Your Shop Smarter?</h2>
        <p>Bring your products, inventory and daily sales together with StockNest.</p>
        <small>Some operational tools are planned; dashboard values shown are sample data.</small>
      </div>
      <div className="final-cta-actions">
        <Link className="public-button public-button-light" to="/register">
          Get Started Free <ArrowRight aria-hidden="true" size={17} />
        </Link>
        <Link className="public-button public-button-ghost" to="/login">
          <ShieldCheck aria-hidden="true" size={16} /> Login to Your Account
        </Link>
      </div>
    </section>
  )
}

function LandingPage() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-revealed'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <main className="public-main">
      <HeroSection />
      <div data-reveal><FeaturesSection /></div>
      <div data-reveal><HowItWorksSection /></div>
      <div data-reveal><ShowcaseSection /></div>
      <div data-reveal><FinalCallToAction /></div>
    </main>
  )
}

export function LandingRoute() {
  const location = useLocation()

  useEffect(() => {
    const routeTargets = {
      '/features': 'features',
      '/about': 'about',
      '/contact': 'contact',
    }
    const targetId = location.hash.slice(1) || routeTargets[location.pathname]
    const frame = window.requestAnimationFrame(() => {
      if (targetId) {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    })

    return () => window.cancelAnimationFrame(frame)
  }, [location.hash, location.pathname])

  return <LandingPage />
}

export function PublicPolicyPage({ kind }) {
  const isPrivacy = kind === 'privacy'

  return (
    <main className="public-policy-page">
      <section className="public-policy-card">
        <span className="section-eyebrow">StockNest preview information</span>
        <h1>{isPrivacy ? 'Privacy information' : 'Terms of use'}</h1>
        {isPrivacy ? (
          <>
            <p>
              This StockNest preview uses Firebase Authentication for email/password sign-in and
              password reset, and Firebase Analytics on supported browsers. Your project
              administrator controls Firebase data access, security rules and retention.
            </p>
            <p>
              Dashboard numbers on the public landing page are sample data and are not connected to
              a shop account. Do not enter real shop or customer information until the operator has
              published a complete privacy policy for this service.
            </p>
          </>
        ) : (
          <>
            <p>
              StockNest is currently a preview application. Dashboard figures are illustrative,
              and features labelled Planned are not yet available for operational use.
            </p>
            <p>
              Confirm your shop administrator has configured authentication and data protections
              before relying on StockNest for real inventory, sales or purchasing decisions.
            </p>
          </>
        )}
        <Link className="public-button public-button-primary" to="/">
          Back to StockNest <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </section>
    </main>
  )
}

export default LandingPage
