import { lazy, Suspense, useEffect, useState } from 'react'
import {
  ArrowDownLeft,
  Bell,
  Boxes,
  Check,
  ChevronRight,
  CircleHelp,
  Download,
  Grid2X2,
  House,
  Info,
  LogOut,
  LoaderCircle,
  Package,
  Plus,
  ScanLine,
  Settings,
  ShoppingCart,
  ShieldCheck,
  Tags,
  Search,
  Pencil,
  Trash2,
  TriangleAlert,
  X,
  UserRound,
  Wallet,
} from 'lucide-react'
import {
  BrowserRouter,
  Link,
  Navigate,
  NavLink,
  Outlet,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'
import { firebaseConfigError, getFirebaseAnalytics, getFirebaseAuth } from './firebase/client.js'
import { deleteProduct, saveProduct } from './firebase/products.js'
import InstallAppCard from './components/InstallAppCard.jsx'
import ForgotPasswordPage from './components/ForgotPasswordPage.jsx'
import LoginPage from './components/LoginPage.jsx'
import { LandingRoute, PublicPolicyPage, PublicSiteLayout } from './components/PublicLandingPage.jsx'
import RegisterPage from './components/RegisterPage.jsx'
import SplashScreen from './components/SplashScreen.jsx'
import useAuthSession from './hooks/useAuthSession.js'
import useAdminRole from './hooks/useAdminRole.js'
import usePWAInstall from './hooks/usePWAInstall.js'
import useProducts from './hooks/useProducts.js'
import { dashboardStatistics as statistics, dashboardTransactions as transactions } from './data/dashboardPreview.js'

const DashboardCharts = lazy(() => import('./components/DashboardCharts.jsx'))
const currencyFormatter = new Intl.NumberFormat('en-IN', {
  currency: 'INR',
  maximumFractionDigits: 2,
  style: 'currency',
})

const bottomNavigation = [
  { label: 'Home', to: '/dashboard', icon: House, end: true },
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

function AppHeader({ user }) {
  const location = useLocation()
  const isDashboard = location.pathname === '/dashboard'
  const section = location.pathname.split('/').at(-1).replaceAll('-', ' ')
  const sectionItem = moreItems.find((item) => item.label.toLowerCase() === section)
  const title =
    location.pathname.startsWith('/more/')
      ? sectionItem?.label ?? section
      : bottomNavigation.find((item) => item.to === location.pathname)?.label ?? 'StockNest'

  return (
    <header className="app-header">
      <div className="header-topline">
        <Link aria-label="StockNest home" className="shop-brand" to="/dashboard">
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
          <h1>Good morning, {user?.displayName?.trim().split(/\s+/)[0] || 'there'} <span aria-hidden="true">👋</span></h1>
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

function AppLayout({ user }) {
  return (
    <div className="app-shell">
      <AppHeader user={user} />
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

function productErrorMessage(error, action) {
  if (error?.code === 'permission-denied') {
    return 'Firestore denied access. Deploy the provided firestore.rules for this project, then retry.'
  }
  if (error?.code === 'unavailable' || error?.code === 'network-request-failed') {
    return 'Could not reach Firebase. Check your internet connection and try again.'
  }
  return `Could not ${action} product. ${error?.message || 'Check Firebase and try again.'}`
}

const emptyProduct = {
  category: 'General',
  cost: '',
  lowStockThreshold: '5',
  name: '',
  price: '',
  quantity: '0',
  sku: '',
}

function ProductsPage({ user }) {
  const { isAdmin, status: roleStatus, error: roleError } = useAdminRole(user)
  const { products, status, error: loadError } = useProducts(user.uid, isAdmin)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState(emptyProduct)
  const [editingId, setEditingId] = useState(null)
  const [editingOwnerId, setEditingOwnerId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [actionError, setActionError] = useState('')
  const lowStockCount = products.filter(
    (product) => product.quantity <= product.lowStockThreshold,
  ).length
  const filteredProducts = products.filter((product) => {
    const searchText = `${product.name} ${product.sku} ${product.category}`.toLowerCase()
    return searchText.includes(search.trim().toLowerCase())
  })

  function startNewProduct() {
    setForm({ ...emptyProduct })
    setEditingId(null)
    setEditingOwnerId(null)
    setActionError('')
    setIsFormOpen(true)
  }

  function startEditingProduct(product) {
    setForm({
      category: product.category,
      cost: String(product.cost),
      lowStockThreshold: String(product.lowStockThreshold),
      name: product.name,
      price: String(product.price),
      quantity: String(product.quantity),
      sku: product.sku,
    })
    setEditingId(product.id)
    setEditingOwnerId(product.shopOwnerId || user.uid)
    setActionError('')
    setIsFormOpen(true)
  }

  async function handleSaveProduct(event) {
    event.preventDefault()
    setActionError('')

    if (!form.name.trim() || !form.category.trim()) {
      setActionError('Enter a product name and category.')
      return
    }

    const price = Number(form.price)
    const cost = Number(form.cost)
    const quantity = Number(form.quantity)
    const lowStockThreshold = Number(form.lowStockThreshold)
    if (![price, cost].every((value) => Number.isFinite(value) && value >= 0)) {
      setActionError('Enter valid non-negative selling and cost prices.')
      return
    }
    if (![quantity, lowStockThreshold].every(
      (value) => Number.isInteger(value) && value >= 0,
    )) {
      setActionError('Stock quantity and low-stock threshold must be whole numbers of 0 or more.')
      return
    }

    setIsSaving(true)
    try {
      await saveProduct(editingOwnerId || user.uid, {
        category: form.category.trim(),
        cost,
        lowStockThreshold,
        name: form.name.trim(),
        price,
        quantity,
        sku: form.sku.trim(),
      }, editingId)
      setIsFormOpen(false)
    } catch (error) {
      console.error('Could not save StockNest product.', error)
      setActionError(productErrorMessage(error, 'save'))
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDeleteProduct(product) {
    if (!window.confirm(`Delete "${product.name}" from your products?`)) return

    setActionError('')
    try {
      await deleteProduct(product.shopOwnerId || user.uid, product.id)
    } catch (error) {
      console.error('Could not delete StockNest product.', error)
      setActionError(productErrorMessage(error, 'delete'))
    }
  }

  return (
    <section aria-labelledby="products-title" className="products-page">
      <div className="products-heading">
        <div>
          <p className="products-eyebrow">{isAdmin ? 'ADMIN · ALL SHOPS' : 'YOUR CATALOG'}</p>
          <h2 id="products-title">Products</h2>
          <p>
            {isAdmin
              ? 'Review and manage products across user shops.'
              : 'Keep your prices and shelf stock up to date.'}
          </p>
        </div>
        <button className="products-add-button" onClick={startNewProduct} type="button">
          <Plus aria-hidden="true" size={18} />
          Add product
        </button>
      </div>

      <div className="products-summary">
        <div>
          <span>Total products</span>
          <strong>{products.length}</strong>
        </div>
        <div className={lowStockCount ? 'products-summary-alert' : ''}>
          <span>Low stock</span>
          <strong>{lowStockCount}</strong>
        </div>
      </div>

      {isAdmin && (
        <div className="admin-products-notice" role="status">
          <ShieldCheck aria-hidden="true" size={17} />
          <span>Admin access · viewing product catalogs for all shops</span>
        </div>
      )}
      {roleStatus === 'error' && (
        <p className="product-feedback" role="status">
          Could not verify your account role. Showing only your own shop.
          {roleError?.message ? ` ${roleError.message}` : ''}
        </p>
      )}

      {isFormOpen && (
        <form className="product-form" onSubmit={handleSaveProduct}>
          <div className="product-form-heading">
            <div>
              <h3>{editingId ? 'Edit product' : 'Add a product'}</h3>
              <p>
                {isAdmin && !editingId
                  ? 'New products are added to your shop. Existing products can be managed across shops.'
                  : 'Product information is saved to the selected shop catalog.'}
              </p>
            </div>
            <button
              aria-label="Close product form"
              className="product-icon-button"
              disabled={isSaving}
              onClick={() => setIsFormOpen(false)}
              type="button"
            >
              <X aria-hidden="true" size={19} />
            </button>
          </div>

          <div className="product-form-grid">
            <label className="product-field product-field-wide">
              <span>Product name</span>
              <input
                autoFocus
                maxLength={100}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                required
                value={form.name}
              />
            </label>
            <label className="product-field">
              <span>SKU <small>Optional</small></span>
              <input
                maxLength={50}
                onChange={(event) => setForm({ ...form, sku: event.target.value })}
                value={form.sku}
              />
            </label>
            <label className="product-field">
              <span>Category</span>
              <input
                maxLength={50}
                onChange={(event) => setForm({ ...form, category: event.target.value })}
                required
                value={form.category}
              />
            </label>
            <label className="product-field">
              <span>Selling price (₹)</span>
              <input
                min="0"
                onChange={(event) => setForm({ ...form, price: event.target.value })}
                required
                step="0.01"
                type="number"
                value={form.price}
              />
            </label>
            <label className="product-field">
              <span>Cost price (₹)</span>
              <input
                min="0"
                onChange={(event) => setForm({ ...form, cost: event.target.value })}
                required
                step="0.01"
                type="number"
                value={form.cost}
              />
            </label>
            <label className="product-field">
              <span>Stock quantity</span>
              <input
                min="0"
                onChange={(event) => setForm({ ...form, quantity: event.target.value })}
                required
                step="1"
                type="number"
                value={form.quantity}
              />
            </label>
            <label className="product-field">
              <span>Low-stock alert at</span>
              <input
                min="0"
                onChange={(event) => setForm({ ...form, lowStockThreshold: event.target.value })}
                required
                step="1"
                type="number"
                value={form.lowStockThreshold}
              />
            </label>
          </div>

          {actionError && <p className="product-feedback" role="alert">{actionError}</p>}
          <div className="product-form-actions">
            <button
              className="product-cancel-button"
              disabled={isSaving}
              onClick={() => setIsFormOpen(false)}
              type="button"
            >
              Cancel
            </button>
            <button className="products-add-button" disabled={isSaving} type="submit">
              {isSaving
                ? <LoaderCircle aria-hidden="true" className="login-spinner" size={17} />
                : <Check aria-hidden="true" size={17} />}
              {isSaving ? 'Saving…' : editingId ? 'Save changes' : 'Save product'}
            </button>
          </div>
        </form>
      )}

      <label className="products-search">
        <Search aria-hidden="true" size={18} />
        <span className="visually-hidden">Search products</span>
        <input
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search name, SKU or category"
          type="search"
          value={search}
        />
      </label>

      {actionError && !isFormOpen && (
        <p className="product-feedback" role="alert">{actionError}</p>
      )}

      {status === 'loading' ? (
        <div aria-live="polite" className="products-state">
          <LoaderCircle aria-hidden="true" className="login-spinner" size={23} />
          <span>Loading your products…</span>
        </div>
      ) : status === 'error' ? (
        <div className="products-state products-state-error" role="alert">
          <Info aria-hidden="true" size={22} />
          <strong>Products could not be loaded</strong>
          <span>{productErrorMessage(loadError, 'load')}</span>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="products-state products-empty">
          <span className="products-empty-icon"><Package aria-hidden="true" size={26} /></span>
          <strong>{search ? 'No matching products' : 'Your catalog is ready'}</strong>
          <span>
            {search
              ? 'Try another name, SKU or category.'
              : 'Add your first product to start tracking shop stock.'}
          </span>
          {!search && (
            <button className="products-add-button" onClick={startNewProduct} type="button">
              <Plus aria-hidden="true" size={18} />
              Add your first product
            </button>
          )}
        </div>
      ) : (
        <div aria-live="polite" className="product-list">
          {filteredProducts.map((product) => {
            const isLowStock = product.quantity <= product.lowStockThreshold
            return (
              <article className="product-card" key={product.id}>
                <div className="product-card-main">
                  <span className="product-card-icon"><Package aria-hidden="true" size={21} /></span>
                  <div className="product-card-copy">
                    <h3>{product.name}</h3>
                    <p>
                      {product.category}
                      {product.sku ? ` · SKU ${product.sku}` : ''}
                      {isAdmin ? ` · Owner ${product.shopOwnerId}` : ''}
                    </p>
                  </div>
                  <div className="product-card-actions">
                    <button
                      aria-label={`Edit ${product.name}`}
                      className="product-icon-button"
                      onClick={() => startEditingProduct(product)}
                      type="button"
                    >
                      <Pencil aria-hidden="true" size={17} />
                    </button>
                    <button
                      aria-label={`Delete ${product.name}`}
                      className="product-icon-button product-delete-button"
                      onClick={() => handleDeleteProduct(product)}
                      type="button"
                    >
                      <Trash2 aria-hidden="true" size={17} />
                    </button>
                  </div>
                </div>
                <div className="product-card-details">
                  <div>
                    <span>Selling price</span>
                    <strong>{currencyFormatter.format(product.price)}</strong>
                  </div>
                  <div>
                    <span>In stock</span>
                    <strong>{product.quantity}</strong>
                  </div>
                  <span className={`product-stock-status${isLowStock ? ' is-low' : ''}`}>
                    {isLowStock && <TriangleAlert aria-hidden="true" size={14} />}
                    {isLowStock ? 'Low stock' : 'In stock'}
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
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

function ProfilePage({ user }) {
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [error, setError] = useState('')

  async function handleSignOut() {
    setError('')
    setIsSigningOut(true)

    try {
      const { auth } = await getFirebaseAuth()
      const { signOut } = await import('firebase/auth')

      await signOut(auth)
    } catch (signOutError) {
      console.error('StockNest sign-out failed.', signOutError)
      setError('Could not sign out. Check your connection and try again.')
    } finally {
      setIsSigningOut(false)
    }
  }

  return (
    <section className="settings-page">
      <article className="settings-install-panel">
        <div className="settings-install-heading">
          <img alt="" height="48" src="/stocknest-logo.png" width="48" />
          <div>
            <h2>Your account</h2>
            <p className="profile-account-copy">{user.email}</p>
          </div>
        </div>
        {error && <p className="profile-signout-error" role="alert">{error}</p>}
        <button
          className="settings-install-button profile-signout-button"
          disabled={isSigningOut}
          onClick={handleSignOut}
          type="button"
        >
          {isSigningOut
            ? <LoaderCircle aria-hidden="true" className="login-spinner" size={16} />
            : <LogOut aria-hidden="true" size={16} />}
          {isSigningOut ? 'Signing out…' : 'Sign out'}
        </button>
      </article>
    </section>
  )
}

function AuthLoadingPage() {
  return (
    <main aria-live="polite" className="auth-loading-page" role="status">
      <div className="auth-loading-content">
        <img alt="" height="64" src="/stocknest-logo.png" width="64" />
        <LoaderCircle aria-hidden="true" size={20} />
        <span>Checking your shop session…</span>
      </div>
    </main>
  )
}

function SettingsPage({ installState }) {
  const statusText = installState.isInstalled
    ? 'StockNest is installed on this device.'
    : installState.isIOS
      ? 'Add StockNest to your Home Screen using Safari’s Share menu.'
      : installState.canPrompt
        ? 'Install StockNest for quick, full-screen access to your shop.'
        : installState.isMobile
          ? 'If one-tap install is unavailable, use your browser menu to add StockNest.'
          : 'Open StockNest on your phone or tablet to install it.'

  return (
    <section className="settings-page">
      <article className="settings-install-panel">
        <div className="settings-install-heading">
          <img alt="" height="48" src="/stocknest-logo.png" width="48" />
          <div>
            <h2>StockNest app</h2>
            <p>Your shop, always at your fingertips.</p>
          </div>
        </div>
        {installState.isInstalled ? (
          <p className="settings-install-status settings-installed-status" role="status">
            <Check aria-hidden="true" size={16} />
            {statusText}
          </p>
        ) : (
          <p className="settings-install-status">{statusText}</p>
        )}
        {installState.isMobile && !installState.isInstalled && (
          <button
            className="settings-install-button"
            disabled={installState.isPrompting}
            onClick={installState.install}
            type="button"
          >
            <Download aria-hidden="true" size={16} />
            {installState.canPrompt ? 'Install App' : 'View install steps'}
          </button>
        )}
        {installState.installError && (
          <p className="pwa-install-error" role="alert">{installState.installError}</p>
        )}
      </article>
    </section>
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

function GuestOnlyRoute({ children, session }) {
  const location = useLocation()

  if (session.status === 'loading') return <AuthLoadingPage />
  if (session.user) {
    const destination = location.state?.from?.pathname || '/dashboard'
    return <Navigate replace to={destination} />
  }

  return children
}

function ProtectedAppLayout({ installState, session }) {
  const location = useLocation()

  if (session.status === 'loading') return <AuthLoadingPage />
  if (!session.user) {
    return <Navigate replace state={{ from: location }} to="/login" />
  }

  return (
    <>
      <AppLayout user={session.user} />
      <InstallAppCard installState={installState} />
    </>
  )
}

const publicRoutes = new Set(['/', '/features', '/about', '/contact', '/privacy', '/terms'])

function AppRoutes({ installState }) {
  const location = useLocation()
  const session = useAuthSession(!publicRoutes.has(location.pathname))

  return (
    <Routes>
      <Route element={<PublicSiteLayout />}>
        <Route element={<LandingRoute />} path="/" />
        <Route element={<LandingRoute />} path="/features" />
        <Route element={<LandingRoute />} path="/about" />
        <Route element={<LandingRoute />} path="/contact" />
        <Route element={<PublicPolicyPage kind="privacy" />} path="/privacy" />
        <Route element={<PublicPolicyPage kind="terms" />} path="/terms" />
      </Route>
      <Route
        element={(
          <GuestOnlyRoute session={session}>
            <LoginPage
              authError={session.error}
              firebaseSetupError={Boolean(firebaseConfigError)}
            />
          </GuestOnlyRoute>
        )}
        path="/login"
      />
      <Route
        element={(
          <GuestOnlyRoute session={session}>
            <RegisterPage
              authError={session.error}
              firebaseSetupError={Boolean(firebaseConfigError)}
            />
          </GuestOnlyRoute>
        )}
        path="/register"
      />
      <Route
        element={(
          <GuestOnlyRoute session={session}>
            <ForgotPasswordPage
              authError={session.error}
              firebaseSetupError={Boolean(firebaseConfigError)}
            />
          </GuestOnlyRoute>
        )}
        path="/forgot-password"
      />
      <Route element={<ProtectedAppLayout installState={installState} session={session} />}>
        <Route element={<DashboardPage />} path="/dashboard" />
        <Route element={<ProductsPage user={session.user} />} path="/products" />
        <Route element={<SalesPage />} path="/sales" />
        <Route element={<InventoryPage />} path="/inventory" />
        <Route element={<PlaceholderPage description="Record and review supplier purchases." phase="4" title="Purchases" />} path="/purchases" />
        <Route element={<PlaceholderPage description="Keep supplier details and purchasing relationships organized." phase="5" title="Suppliers" />} path="/suppliers" />
        <Route element={<PlaceholderPage description="Explore shop performance and inventory summaries." phase="6" title="Reports" />} path="/reports" />
        <Route element={<MorePage />} path="/more" />
        <Route element={<SettingsPage installState={installState} />} path="/more/settings" />
        <Route element={<SettingsPage installState={installState} />} path="/settings" />
        <Route element={<ProfilePage user={session.user} />} path="/more/profile" />
        <Route element={<MoreSectionPage />} path="/more/:section" />
        <Route element={<NotFoundPage />} path="*" />
      </Route>
    </Routes>
  )
}

function App() {
  const installState = usePWAInstall()

  useEffect(() => {
    if (firebaseConfigError) return undefined

    getFirebaseAnalytics().catch((error) => {
      console.error('Could not initialize StockNest Analytics.', error)
    })
    return undefined
  }, [])

  return (
    <BrowserRouter>
      <SplashScreen />
      <div className="app-route-content">
        <AppRoutes installState={installState} />
      </div>
    </BrowserRouter>
  )
}

export default App
