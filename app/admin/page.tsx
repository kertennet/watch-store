'use client'

import { useI18n } from '@/lib/i18n-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  DollarSign, 
  ShoppingCart, 
  Users, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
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
} from 'recharts'

const salesData = [
  { month: 'Jan', sales: 45000 },
  { month: 'Feb', sales: 52000 },
  { month: 'Mar', sales: 48000 },
  { month: 'Apr', sales: 61000 },
  { month: 'May', sales: 55000 },
  { month: 'Jun', sales: 67000 },
  { month: 'Jul', sales: 72000 },
]

const categoryData = [
  { name: 'Classic', sales: 35 },
  { name: 'Sport', sales: 28 },
  { name: 'Luxury', sales: 37 },
]

const recentOrders = [
  { id: 'ORD-001', customer: 'James Chen', product: 'Chronos Royal', amount: 12500, status: 'completed' },
  { id: 'ORD-002', customer: 'Sarah Mitchell', product: 'Midnight Moon', amount: 15800, status: 'processing' },
  { id: 'ORD-003', customer: 'Michael Roberts', product: 'Navigator Pro', amount: 8900, status: 'completed' },
  { id: 'ORD-004', customer: 'Emily Wang', product: 'Heritage Classic', amount: 6500, status: 'pending' },
  { id: 'ORD-005', customer: 'David Kim', product: 'Imperial Gold', amount: 24500, status: 'completed' },
]

export default function AdminDashboard() {
  const { t, locale } = useI18n()

  const stats = [
    {
      title: t.admin.totalSales,
      value: '$389,500',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
    },
    {
      title: t.admin.totalOrders,
      value: '156',
      change: '+8.2%',
      trend: 'up',
      icon: ShoppingCart,
    },
    {
      title: t.admin.totalUsers,
      value: '2,847',
      change: '+15.3%',
      trend: 'up',
      icon: Users,
    },
    {
      title: t.admin.revenue,
      value: '$67,200',
      change: '-2.4%',
      trend: 'down',
      icon: TrendingUp,
    },
  ]

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-light tracking-tight text-foreground">
          {t.admin.dashboard}
        </h1>
        <p className="text-muted-foreground mt-1">
          {locale === 'zh' ? '欢迎回来！这是您的业务概览。' : 'Welcome back! Here\'s your business overview.'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold text-foreground">{stat.value}</div>
              <div className={`flex items-center text-sm mt-1 ${
                stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.trend === 'up' ? (
                  <ArrowUpRight className="h-4 w-4 mr-1" />
                ) : (
                  <ArrowDownRight className="h-4 w-4 mr-1" />
                )}
                {stat.change}
                <span className="text-muted-foreground ml-1">
                  {locale === 'zh' ? '较上月' : 'from last month'}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Sales Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">
              {locale === 'zh' ? '销售趋势' : 'Sales Trend'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      borderColor: 'hsl(var(--border))',
                      borderRadius: '0.25rem',
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="sales" 
                    stroke="hsl(var(--accent))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--accent))' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Category Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-medium">
              {locale === 'zh' ? '分类销售' : 'Sales by Category'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))',
                      borderColor: 'hsl(var(--border))',
                      borderRadius: '0.25rem',
                    }}
                  />
                  <Bar dataKey="sales" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">
            {locale === 'zh' ? '最近订单' : 'Recent Orders'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '订单号' : 'Order ID'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '客户' : 'Customer'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '产品' : 'Product'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '金额' : 'Amount'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '状态' : 'Status'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-border last:border-0">
                    <td className="py-3 px-4 text-sm font-medium text-foreground">
                      {order.id}
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {order.customer}
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {order.product}
                    </td>
                    <td className="py-3 px-4 text-sm text-foreground">
                      ${order.amount.toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-sm ${
                        order.status === 'completed' 
                          ? 'bg-green-100 text-green-800' 
                          : order.status === 'processing'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {order.status === 'completed' 
                          ? (locale === 'zh' ? '已完成' : 'Completed')
                          : order.status === 'processing'
                          ? (locale === 'zh' ? '处理中' : 'Processing')
                          : (locale === 'zh' ? '待处理' : 'Pending')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
