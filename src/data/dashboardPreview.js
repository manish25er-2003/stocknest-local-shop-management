import { Package, ShoppingCart, TriangleAlert, Wallet } from 'lucide-react'

export const dashboardStatistics = [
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

export const dashboardTransactions = [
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

export const weeklySales = [
  { day: 'Fri', sales: 12000 },
  { day: 'Sat', sales: 16800 },
  { day: 'Sun', sales: 13800 },
  { day: 'Mon', sales: 19000 },
  { day: 'Tue', sales: 23500 },
  { day: 'Wed', sales: 19500 },
  { day: 'Thu', sales: 24850 },
]

export const dashboardCategories = [
  { name: 'Grocery', percent: 42, products: 524, color: '#09b99c' },
  { name: 'Beverages', percent: 24, products: 299, color: '#a775f2' },
  { name: 'Personal Care', percent: 18, products: 224, color: '#ffb43d' },
  { name: 'Household', percent: 16, products: 201, color: '#42a9f5' },
]
