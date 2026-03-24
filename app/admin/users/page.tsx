'use client'

import { useState } from 'react'
import { useI18n } from '@/lib/i18n-context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, MoreHorizontal, Mail, UserCheck, UserX } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const mockUsers = [
  {
    id: 'USR-001',
    name: 'James Chen',
    email: 'james@example.com',
    role: 'customer',
    orders: 5,
    totalSpent: 45000,
    status: 'active',
    joinDate: '2023-06-15',
  },
  {
    id: 'USR-002',
    name: 'Sarah Mitchell',
    email: 'sarah@example.com',
    role: 'vip',
    orders: 12,
    totalSpent: 128500,
    status: 'active',
    joinDate: '2022-11-20',
  },
  {
    id: 'USR-003',
    name: 'Michael Roberts',
    email: 'michael@example.com',
    role: 'customer',
    orders: 3,
    totalSpent: 22800,
    status: 'active',
    joinDate: '2024-01-10',
  },
  {
    id: 'USR-004',
    name: 'Emily Wang',
    email: 'emily@example.com',
    role: 'customer',
    orders: 8,
    totalSpent: 67200,
    status: 'inactive',
    joinDate: '2023-03-25',
  },
  {
    id: 'USR-005',
    name: 'David Kim',
    email: 'david@example.com',
    role: 'vip',
    orders: 15,
    totalSpent: 185000,
    status: 'active',
    joinDate: '2022-08-12',
  },
  {
    id: 'USR-006',
    name: 'Lisa Zhang',
    email: 'lisa@example.com',
    role: 'customer',
    orders: 2,
    totalSpent: 12500,
    status: 'active',
    joinDate: '2024-02-28',
  },
]

export default function UsersManagement() {
  const { locale } = useI18n()
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredUsers = mockUsers.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter
    return matchesSearch && matchesRole && matchesStatus
  })

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-light tracking-tight text-foreground">
          {locale === 'zh' ? '用户管理' : 'User Management'}
        </h1>
        <p className="text-muted-foreground mt-1">
          {locale === 'zh' ? '管理您的客户和会员' : 'Manage your customers and members'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">{locale === 'zh' ? '总用户' : 'Total Users'}</p>
            <p className="text-2xl font-semibold text-foreground mt-1">{mockUsers.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">{locale === 'zh' ? 'VIP会员' : 'VIP Members'}</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {mockUsers.filter(u => u.role === 'vip').length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">{locale === 'zh' ? '活跃用户' : 'Active Users'}</p>
            <p className="text-2xl font-semibold text-foreground mt-1">
              {mockUsers.filter(u => u.status === 'active').length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={locale === 'zh' ? '搜索用户...' : 'Search users...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{locale === 'zh' ? '全部角色' : 'All Roles'}</SelectItem>
                <SelectItem value="customer">{locale === 'zh' ? '普通用户' : 'Customer'}</SelectItem>
                <SelectItem value="vip">VIP</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{locale === 'zh' ? '全部状态' : 'All Status'}</SelectItem>
                <SelectItem value="active">{locale === 'zh' ? '活跃' : 'Active'}</SelectItem>
                <SelectItem value="inactive">{locale === 'zh' ? '不活跃' : 'Inactive'}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">
            {locale === 'zh' ? '用户列表' : 'User List'}
            <span className="text-muted-foreground font-normal ml-2">
              ({filteredUsers.length})
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '用户' : 'User'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '角色' : 'Role'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '订单数' : 'Orders'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '消费总额' : 'Total Spent'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '状态' : 'Status'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '加入日期' : 'Join Date'}
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '操作' : 'Actions'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="border-b border-border last:border-0">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-accent/20 text-accent-foreground">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-foreground">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-sm uppercase ${
                        user.role === 'vip' 
                          ? 'bg-accent/20 text-accent-foreground' 
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {user.orders}
                    </td>
                    <td className="py-3 px-4 text-sm font-medium text-foreground">
                      ${user.totalSpent.toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium rounded-sm ${
                        user.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {user.status === 'active' ? (
                          <UserCheck className="h-3 w-3" />
                        ) : (
                          <UserX className="h-3 w-3" />
                        )}
                        {user.status === 'active' 
                          ? (locale === 'zh' ? '活跃' : 'Active')
                          : (locale === 'zh' ? '不活跃' : 'Inactive')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {user.joinDate}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Mail className="h-4 w-4 mr-2" />
                              {locale === 'zh' ? '发送邮件' : 'Send Email'}
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <UserCheck className="h-4 w-4 mr-2" />
                              {locale === 'zh' ? '升级为VIP' : 'Upgrade to VIP'}
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <UserX className="h-4 w-4 mr-2" />
                              {locale === 'zh' ? '停用账户' : 'Deactivate'}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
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
