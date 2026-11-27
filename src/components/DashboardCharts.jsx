import { ChartNoAxesColumnIncreasing, Layers3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const weeklySales = [
  { day: 'Fri', sales: 12000 },
  { day: 'Sat', sales: 16800 },
  { day: 'Sun', sales: 13800 },
  { day: 'Mon', sales: 19000 },
  { day: 'Tue', sales: 23500 },
  { day: 'Wed', sales: 19500 },
  { day: 'Thu', sales: 24850 },
]

const categories = [
  { name: 'Grocery', percent: 42, products: 524, color: '#09b99c' },
  { name: 'Beverages', percent: 24, products: 299, color: '#a775f2' },
  { name: 'Personal Care', percent: 18, products: 224, color: '#ffb43d' },
  { name: 'Household', percent: 16, products: 201, color: '#42a9f5' },
]

function SalesTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className="chart-tooltip">
      <span>{label}</span>
      <strong>₹{Number(payload[0].value).toLocaleString('en-IN')}</strong>
    </div>
  )
}

export default function DashboardCharts() {
  return (
    <>
      <section aria-label="Sales overview" className="mobile-card sales-overview-card">
        <div className="card-heading chart-card-heading">
          <span className="section-icon aqua"><ChartNoAxesColumnIncreasing aria-hidden="true" size={20} /></span>
          <div className="card-title-copy">
            <h2>Sales Overview</h2>
            <p>Daily sales performance for this week.</p>
          </div>
          <span className="period-chip">This Week <span aria-hidden="true">⌄</span></span>
        </div>
        <div aria-label="Sales chart for this week" className="sales-chart" role="img">
          <ResponsiveContainer height="100%" width="100%">
            <AreaChart data={weeklySales} margin={{ top: 17, right: 6, bottom: 0, left: -12 }}>
              <defs>
                <linearGradient id="sales-area-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#15c6a7" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="#15c6a7" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#e9eef2" strokeDasharray="3 4" vertical={false} />
              <XAxis
                axisLine={{ stroke: '#cbd5dc' }}
                dataKey="day"
                tick={{ fill: '#3e4d5c', fontSize: 11 }}
                tickLine={false}
                tickMargin={8}
              />
              <YAxis
                axisLine={false}
                domain={[0, 30000]}
                tick={{ fill: '#647383', fontSize: 10 }}
                tickFormatter={(value) => value === 0 ? '₹0' : `₹${value / 1000}K`}
                tickLine={false}
                tickMargin={7}
                ticks={[0, 5000, 10000, 15000, 20000, 25000, 30000]}
                width={42}
              />
              <Tooltip content={<SalesTooltip />} cursor={{ stroke: '#cbd9d7', strokeDasharray: '3 3' }} />
              <Area
                activeDot={{ fill: '#fff', r: 4, stroke: '#04b799', strokeWidth: 3 }}
                dataKey="sales"
                fill="url(#sales-area-fill)"
                isAnimationActive={false}
                stroke="#08bc9d"
                strokeWidth={3}
                type="monotone"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section aria-label="Stock by category" className="mobile-card category-card">
        <div className="card-heading">
          <span className="section-icon violet"><Layers3 aria-hidden="true" size={20} /></span>
          <div className="card-title-copy">
            <h2>Stock by Category</h2>
            <p>Products across your shop</p>
          </div>
          <Link className="view-all-link" to="/products">View All <span aria-hidden="true">›</span></Link>
        </div>
        <div className="category-content">
          <div aria-label="Category stock chart" className="category-donut" role="img">
            <ResponsiveContainer height="100%" width="100%">
              <PieChart>
                <Pie
                  data={categories}
                  dataKey="products"
                  innerRadius="58%"
                  outerRadius="92%"
                  paddingAngle={2}
                  stroke="none"
                >
                  {categories.map((category) => <Cell fill={category.color} key={category.name} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="donut-center">
              <strong>1,248</strong>
              <span>Products</span>
            </div>
          </div>
          <div className="category-legend">
            {categories.map((category) => (
              <div className="category-legend-row" key={category.name}>
                <i style={{ backgroundColor: category.color }} />
                <span>{category.name}</span>
                <strong>{category.percent}%</strong>
                <small>({category.products})</small>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
