import { lazy, Suspense } from 'react'
import {
  ArrowDownLeft,
  Bell,
  Boxes,
  ChevronRight,
  CircleHelp,
  Grid2X2,
  House,
  Info,
  Package,
  Plus,
  ScanLine,
  Settings,
  ShoppingCart,
  Tags,
  TriangleAlert,
  UserRound,
  Wallet,
} from 'lucide-react'
import {
  BrowserRouter,
  Link,
  NavLink,
  Outlet,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { firebaseConfigError } from './firebase/client'
import SplashScreen from './components/SplashScreen.jsx'

const DashboardCharts = lazy(() => import('./components/DashboardCharts.jsx'))

const bottomNavigation = [
  { label: 'Home', to: '/', icon: House, end: true },
  { label: 'Products', to: '/products', icon: Package },
  { label: 'Sales', to: '/sales', icon: ShoppingCart },
  { label: 'Inventory', to: '/inventory', icon: Boxes },
  { label: 'More', to: '/more', icon: Grid2X2 },
]

const quickActions = [
  { label: 'Scan', to: '/products', icon: ScanLine, tone: 'scan' },
  { label: 'Add Product', to: '/products', icon: Plus, tone: 'add' },
  { label: 'New Sale', to: '/sales', icon: ShoppingCart, tone: 'sale' },
  { label: 'Stock Count', to: '/inventory', icon: Boxes, tone: 'count' },
]

const moreItems = [
  { label: 'Reports', description: 'Sales and inventory insights', icon: Wallet },
  { label: 'Categories', description: 'Organize your products', icon: Tags },
  { label: 'Notifications', description: 'Stock alerts and updates', icon: Bell },
  { label: 'Settings', description: 'Shop preferences', icon: Settings },
  { label: 'Profile', description: 'Owner and shop details', icon: UserRound },
  { label: 'Help', description: 'Guides for your shop', icon: CircleHelp },
]

const statistics = [
  {
    label: 'Total Products',
    value: '1,248',
    detail: '↑ 8.2%',
    icon: Package,
    tone: 'mint',
  },
  {
    label: 'Stock Value',
    value: '₹8,45,600',
    detail: '↑ 4.6%',
    icon: Wallet,
    tone: 'lilac',
  },
  {
    label: "Today's Sales",
    value: '₹24,850',
    detail: '↑ 12.5%',
    icon: ShoppingCart,
    tone: 'blue',
  },
  {
    label: 'Low Stock Items',
    value: '18',
    detail: 'Needs attention',
    icon: TriangleAlert,
    tone: 'rose',
  },
]

const transactions = [
  {
    name: 'Fortune Refined Oil (1 L)',
    type: 'Sale',
    quantity: 'Qty: 2',
    amount: '₹380',
    icon: '🫗',
    tone: 'gold',
  },
  {
    name: 'Parle-G Original',
    type: 'Stock in',
    quantity: 'Qty: 24',
    amount: '₹240',
    icon: '🍪',
    tone: 'peach',
  },
  {
    name: 'Dove Nourishing Body Wash',
    type: 'Sale',
    quantity: 'Qty: 1',
    amount: '₹185',
    icon: '🧴',
    tone: 'lavender',
  },
]

function NavigationItem({ item }) {
  const location = useLocation()
  const Icon = item.icon
  const isMoreActive = item.to === '/more' && location.pathname.startsWith('/more')

  return (
    <NavLink
      aria-label={item.label}
      className={({ isActive }) =>
        `bottom-nav-item${isActive || isMoreActive ? ' bottom-nav-item-active' : ''}`
      }
      end={item.end}
      to={item.to}
    >
      <Icon aria-hidden="true" size={22} strokeWidth={2} />
      <span>{item.label}</span>
    </NavLink>
  )
}

function AppHeader() {
  const location = useLocation()
  const isDashboard = location.pathname === '/'
  const title =
    location.pathname.startsWith('/more/')
      ? location.pathname.split('/').at(-1).replaceAll('-', ' ')
      : bottomNavigation.find((item) => item.to === location.pathname)?.label ?? 'StockNest'

  return (
    <header className="app-header">
      <div className="header-topline">
        <Link aria-label="StockNest home" className="shop-brand" to="/">
          <span className="shop-brand-icon">
            <img
              alt=""
              className="shop-brand-logo"
              decoding="async"
              fetchPriority="high"
              height="48"
              src="/stocknest-logo.png"
              width="48"
            />
          </span>
          <span>
            <strong>StockNest</strong>
            <small>Local Stock Shop Management</small>
          </span>
        </Link>
        <div className="header-actions">
          <Link aria-label="Notifications" className="header-icon-button" to="/more/notifications">
            <Bell aria-hidden="true" size={20} />
            <i />
          </Link>
          <Link aria-label="Profile" className="profile-button" to="/more/profile">
            <UserRound aria-hidden="true" size={21} />
          </Link>
        </div>
      </div>

      {isDashboard ? (
        <div className="welcome-copy">
          <h1>Good morning, Amit <span aria-hidden="true">👋</span></h1>
          <p>Here’s your shop overview for today.</p>
        </div>
      ) : (
        <div className="welcome-copy page-welcome">
          <p className="page-kicker">YOUR SHOP</p>
          <h1>{title}</h1>
        </div>
      )}

      {isDashboard && (
        <nav aria-label="Quick actions" className="quick-action-grid">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Link className={`quick-action-tile ${action.tone}`} key={action.label} to={action.to}>
                <Icon aria-hidden="true" size={27} strokeWidth={1.9} />
                <span>{action.label}</span>
              </Link>
            )
          })}
        </nav>
      )}
    </header>
  )
}

function AppLayout() {
  return (
    <div className="app-shell">
      <AppHeader />
      <main className="app-content">
        <Outlet />
      </main>
      <nav aria-label="Main navigation" className="bottom-navigation">
        {bottomNavigation.map((item) => <NavigationItem item={item} key={item.label} />)}
      </nav>
    </div>
  )
}

function PreviewNotice() {
  return (
    <div className="preview-notice" role="status">
      <Info aria-hidden="true" size={14} />
      <span>Preview data · Not synced to Firebase</span>
      {firebaseConfigError && (
        <details>
          <summary>Setup</summary>
          <p>{firebaseConfigError}</p>
        </details>
      )}
    </div>
  )
}

function StatCard({ stat }) {
  const Icon = stat.icon

  return (
    <article className={`stat-card ${stat.tone}`}>
      <div className="stat-card-top">
        <span className="stat-icon"><Icon aria-hidden="true" size={22} strokeWidth={2} /></span>
        <span className="stat-card-label">{stat.label}</span>
      </div>
      <strong className="stat-card-value">{stat.value}</strong>
      <span className={`stat-card-detail${stat.tone === 'rose' ? ' needs-attention' : ''}`}>
        {stat.detail}
      </span>
      <Icon aria-hidden="true" className="stat-decoration" size={52} strokeWidth={1.6} />
    </article>
  )
}

function DashboardPage() {
  return (
    <div className="dashboard-content">
      <PreviewNotice />

      <section aria-label="Shop summary" className="statistics-grid">
        {statistics.map((stat) => <StatCard key={stat.label} stat={stat} />)}
      </section>

      <Suspense fallback={<div className="chart-loading">Preparing shop overview…</div>}>
        <DashboardCharts />
      </Suspense>

      <section className="mobile-card transactions-card">
        <div className="card-heading">
          <span className="section-icon teal"><ArrowDownLeft aria-hidden="true" size={20} /></span>
          <div className="card-title-copy">
            <h2>Recent Transactions</h2>
            <p>Latest activity in your shop</p>
          </div>
          <Link className="view-all-link" to="/sales">View All <ChevronRight aria-hidden="true" size={17} /></Link>
        </div>
        <div className="transaction-list">
          {transactions.map((transaction) => (
            <div className="transaction-row" key={transaction.name}>
              <span className={`transaction-image ${transaction.tone}`} aria-hidden="true">
                {transaction.icon}
              </span>
              <span className="transaction-copy">
                <strong>{transaction.name}</strong>
                <span>
                  <em className={transaction.type === 'Sale' ? 'sale-text' : 'stock-in-text'}>
                    {transaction.type}
                  </em>
                  <i />{transaction.quantity}
                </span>
              </span>
              <span className="transaction-amount">
                <strong>{transaction.amount}</strong>
                <small className={transaction.type === 'Sale' ? 'sale-badge' : 'stock-in-badge'}>
                  {transaction.type}
                </small>
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function PlaceholderPage({ title, description, phase }) {
  return (
    <section className="placeholder-page">
      <span className="placeholder-icon"><Package aria-hidden="true" size={28} /></span>
      <span className="phase-label">COMING IN PHASE {phase}</span>
      <h2>{title} tools are up next.</h2>
      <p>{description}</p>
    </section>
  )
}

function ProductsPage() {
  return (
    <PlaceholderPage
      description="Search, scan and manage the products on your shop shelves."
      phase="3"
      title="Product"
    />
  )
}

function SalesPage() {
  return (
    <PlaceholderPage
      description="Record in-store sales and keep quantities accurate."
      phase="4"
      title="Sales"
    />
  )
}

function InventoryPage() {
  return (
    <PlaceholderPage
      description="Count stock, record deliveries and make adjustments."
      phase="4"
      title="Inventory"
    />
  )
}

function MorePage() {
  return (
    <section className="more-page">
      <div className="more-list">
        {moreItems.map((item) => {
          const Icon = item.icon
          return (
            <Link className="more-list-item" key={item.label} to={`/more/${item.label.toLowerCase()}`}>
              <span className="more-item-icon"><Icon aria-hidden="true" size={20} /></span>
              <span className="more-item-copy">
                <strong>{item.label}</strong>
                <small>{item.description}</small>
              </span>
              <ChevronRight aria-hidden="true" size={18} />
            </Link>
          )
        })}
      </div>
    </section>
  )
}

function MoreSectionPage() {
  const section = useLocation().pathname.split('/').at(-1).replaceAll('-', ' ')
  const item = moreItems.find((entry) => entry.label.toLowerCase() === section)

  return (
    <PlaceholderPage
      description={item?.description ?? 'Shop tools and account preferences.'}
      phase={item?.label === 'Reports' ? '7' : '2'}
      title={item?.label ?? section}
    />
  )
}

function NotFoundPage() {
  return (
    <PlaceholderPage
      description="That page isn’t part of this shop workspace."
      phase="1"
      title="Page not found"
    />
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route element={<DashboardPage />} path="/" />
          <Route element={<ProductsPage />} path="/products" />
          <Route element={<SalesPage />} path="/sales" />
          <Route element={<InventoryPage />} path="/inventory" />
          <Route element={<MorePage />} path="/more" />
          <Route element={<MoreSectionPage />} path="/more/:section" />
          <Route element={<NotFoundPage />} path="*" />
        </Route>
      </Routes>
      <SplashScreen />
    </BrowserRouter>
  )
}

export default App
