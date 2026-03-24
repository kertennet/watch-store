'use client'

import { useState } from 'react'
import { useI18n } from '@/lib/i18n-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Search, Eye, Package, Truck, CheckCircle } from 'lucide-react'

const mockOrders = [
  {
    id: 'ORD-001',
    customer: 'James Chen',
    email: 'james@example.com',
    products: [{ name: 'Chronos Royal', quantity: 1, price: 12500 }],
    total: 12500,
    status: 'completed',
    date: '2024-03-15',
    address: '123 Main St, Shanghai',
  },
  {
    id: 'ORD-002',
    customer: 'Sarah Mitchell',
    email: 'sarah@example.com',
    products: [{ name: 'Midnight Moon', quantity: 1, price: 15800 }],
    total: 15800,
    status: 'processing',
    date: '2024-03-14',
    address: '456 Oak Ave, Beijing',
  },
  {
    id: 'ORD-003',
    customer: 'Michael Roberts',
    email: 'michael@example.com',
    products: [{ name: 'Navigator Pro', quantity: 1, price: 8900 }],
    total: 8900,
    status: 'shipped',
    date: '2024-03-13',
    address: '789 Pine Rd, Shenzhen',
  },
  {
    id: 'ORD-004',
    customer: 'Emily Wang',
    email: 'emily@example.com',
    products: [
      { name: 'Heritage Classic', quantity: 1, price: 6500 },
      { name: 'Dress Elite', quantity: 1, price: 5200 },
    ],
    total: 11700,
    status: 'pending',
    date: '2024-03-12',
    address: '321 Elm St, Guangzhou',
  },
  {
    id: 'ORD-005',
    customer: 'David Kim',
    email: 'david@example.com',
    products: [{ name: 'Imperial Gold', quantity: 1, price: 24500 }],
    total: 24500,
    status: 'completed',
    date: '2024-03-11',
    address: '654 Maple Dr, Hong Kong',
  },
]

export default function OrdersManagement() {
  const { locale } = useI18n()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredOrders = mockOrders.filter((order) => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Package className="h-4 w-4" />
      case 'processing':
        return <Package className="h-4 w-4" />
      case 'shipped':
        return <Truck className="h-4 w-4" />
      case 'completed':
        return <CheckCircle className="h-4 w-4" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'processing':
        return 'bg-blue-100 text-blue-800'
      case 'shipped':
        return 'bg-purple-100 text-purple-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    const statusTexts: Record<string, { en: string; zh: string }> = {
      pending: { en: 'Pending', zh: '待处理' },
      processing: { en: 'Processing', zh: '处理中' },
      shipped: { en: 'Shipped', zh: '已发货' },
      completed: { en: 'Completed', zh: '已完成' },
    }
    return locale === 'zh' ? statusTexts[status]?.zh : statusTexts[status]?.en
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-light tracking-tight text-foreground">
          {locale === 'zh' ? '订单管理' : 'Order Management'}
        </h1>
        <p className="text-muted-foreground mt-1">
          {locale === 'zh' ? '查看和管理所有订单' : 'View and manage all orders'}
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={locale === 'zh' ? '搜索订单或客户...' : 'Search orders or customers...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{locale === 'zh' ? '全部状态' : 'All Status'}</SelectItem>
                <SelectItem value="pending">{locale === 'zh' ? '待处理' : 'Pending'}</SelectItem>
                <SelectItem value="processing">{locale === 'zh' ? '处理中' : 'Processing'}</SelectItem>
                <SelectItem value="shipped">{locale === 'zh' ? '已发货' : 'Shipped'}</SelectItem>
                <SelectItem value="completed">{locale === 'zh' ? '已完成' : 'Completed'}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">
            {locale === 'zh' ? '订单列表' : 'Order List'}
            <span className="text-muted-foreground font-normal ml-2">
              ({filteredOrders.length})
            </span>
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
                    {locale === 'zh' ? '日期' : 'Date'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '金额' : 'Amount'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '状态' : 'Status'}
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '操作' : 'Actions'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b border-border last:border-0">
                    <td className="py-3 px-4 text-sm font-medium text-foreground">
                      {order.id}
                    </td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="text-sm font-medium text-foreground">{order.customer}</p>
                        <p className="text-xs text-muted-foreground">{order.email}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {order.date}
                    </td>
                    <td className="py-3 px-4 text-sm font-medium text-foreground">
                      ${order.total.toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium rounded-sm ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        {getStatusText(order.status)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>{locale === 'zh' ? '订单详情' : 'Order Details'}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <p className="text-muted-foreground">{locale === 'zh' ? '订单号' : 'Order ID'}</p>
                                  <p className="font-medium">{order.id}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">{locale === 'zh' ? '日期' : 'Date'}</p>
                                  <p className="font-medium">{order.date}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">{locale === 'zh' ? '客户' : 'Customer'}</p>
                                  <p className="font-medium">{order.customer}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">{locale === 'zh' ? '邮箱' : 'Email'}</p>
                                  <p className="font-medium">{order.email}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-muted-foreground text-sm mb-2">{locale === 'zh' ? '配送地址' : 'Shipping Address'}</p>
                                <p className="text-sm">{order.address}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground text-sm mb-2">{locale === 'zh' ? '产品' : 'Products'}</p>
                                {order.products.map((product, index) => (
                                  <div key={index} className="flex justify-between text-sm py-2 border-b border-border last:border-0">
                                    <span>{product.name} x {product.quantity}</span>
                                    <span className="font-medium">${product.price.toLocaleString()}</span>
                                  </div>
                                ))}
                              </div>
                              <div className="flex justify-between text-lg font-medium pt-2 border-t border-border">
                                <span>{locale === 'zh' ? '总计' : 'Total'}</span>
                                <span>${order.total.toLocaleString()}</span>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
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
