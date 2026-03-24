'use client'

import { useI18n } from '@/lib/i18n-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts'

const revenueData = [
  { month: 'Jan', revenue: 125000, orders: 45 },
  { month: 'Feb', revenue: 148000, orders: 52 },
  { month: 'Mar', revenue: 132000, orders: 48 },
  { month: 'Apr', revenue: 167000, orders: 61 },
  { month: 'May', revenue: 155000, orders: 55 },
  { month: 'Jun', revenue: 189000, orders: 67 },
  { month: 'Jul', revenue: 210000, orders: 72 },
]

const categoryData = [
  { name: 'Classic', value: 35, sales: 245000 },
  { name: 'Sport', value: 28, sales: 196000 },
  { name: 'Luxury', value: 37, sales: 458000 },
]

const topProducts = [
  { name: 'Chronos Royal', sales: 45, revenue: 562500 },
  { name: 'Imperial Gold', sales: 18, revenue: 441000 },
  { name: 'Navigator Pro', sales: 32, revenue: 284800 },
  { name: 'Midnight Moon', sales: 15, revenue: 237000 },
  { name: 'Heritage Classic', sales: 28, revenue: 182000 },
]

const trafficData = [
  { day: 'Mon', visitors: 1200 },
  { day: 'Tue', visitors: 1400 },
  { day: 'Wed', visitors: 1100 },
  { day: 'Thu', visitors: 1600 },
  { day: 'Fri', visitors: 1800 },
  { day: 'Sat', visitors: 2200 },
  { day: 'Sun', visitors: 1900 },
]

const COLORS = ['hsl(var(--accent))', 'hsl(var(--muted-foreground))', 'hsl(var(--foreground))']

export default function AnalyticsPage() {
  const { locale } = useI18n()

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-light tracking-tight text-foreground">
          {locale === 'zh' ? '数据分析' : 'Analytics'}
        </h1>
        <p className="text-muted-foreground mt-1">
          {locale === 'zh' ? '深入了解您的业务表现' : 'Deep dive into your business performance'}
        </p>
      </div>

      {/* Revenue & Orders Chart */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg font-medium">
            {locale === 'zh' ? '收入与订单趋势' : 'Revenue & Orders Trend'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis yAxisId="left" className="text-xs" />
                <YAxis yAxisId="right" orientation="right" className="text-xs" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    borderColor: 'hsl(var(--border))',
                    borderRadius: '0.25rem',
                  }}
                />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(var(--accent))"
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                  name={locale === 'zh' ? '收入' : 'Revenue'}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="orders"
                  stroke="hsl(var(--foreground))"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(var(--foreground))' }}
                  name={locale === 'zh' ? '订单' : 'Orders'}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Category Distribution & Traffic */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">
              {locale === 'zh' ? '分类分布' : 'Category Distribution'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      borderColor: 'hsl(var(--border))',
                      borderRadius: '0.25rem',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-4">
              {categoryData.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-sm"
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  <span className="text-sm text-muted-foreground">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Website Traffic */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">
              {locale === 'zh' ? '网站流量' : 'Website Traffic'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="day" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      borderColor: 'hsl(var(--border))',
                      borderRadius: '0.25rem',
                    }}
                  />
                  <Bar
                    dataKey="visitors"
                    fill="hsl(var(--accent))"
                    radius={[4, 4, 0, 0]}
                    name={locale === 'zh' ? '访客' : 'Visitors'}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Products */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">
            {locale === 'zh' ? '畅销产品' : 'Top Products'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '排名' : 'Rank'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '产品' : 'Product'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '销量' : 'Sales'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '收入' : 'Revenue'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '占比' : 'Share'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, index) => {
                  const totalRevenue = topProducts.reduce((sum, p) => sum + p.revenue, 0)
                  const share = ((product.revenue / totalRevenue) * 100).toFixed(1)
                  return (
                    <tr key={product.name} className="border-b border-border last:border-0">
                      <td className="py-3 px-4">
                        <span className={`inline-flex w-6 h-6 items-center justify-center rounded-full text-xs font-medium ${
                          index === 0 ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
                        }`}>
                          {index + 1}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm font-medium text-foreground">
                        {product.name}
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">
                        {product.sales} {locale === 'zh' ? '件' : 'units'}
                      </td>
                      <td className="py-3 px-4 text-sm font-medium text-foreground">
                        ${product.revenue.toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-muted rounded-full h-2 max-w-[100px]">
                            <div
                              className="bg-accent h-2 rounded-full"
                              style={{ width: `${share}%` }}
                            />
                          </div>
                          <span className="text-sm text-muted-foreground">{share}%</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
