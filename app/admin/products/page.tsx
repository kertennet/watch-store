'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useI18n } from '@/lib/i18n-context'
import { products as allProducts, type Product } from '@/lib/products'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus, Pencil, Trash2, Search } from 'lucide-react'

export default function ProductsManagement() {
  const { t, locale } = useI18n()
  const [products, setProducts] = useState(allProducts)
  const [searchQuery, setSearchQuery] = useState('')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.nameZh.includes(searchQuery)
  )

  const handleDelete = (id: string) => {
    if (confirm(locale === 'zh' ? '确定要删除这个产品吗？' : 'Are you sure you want to delete this product?')) {
      setProducts(products.filter((p) => p.id !== id))
    }
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-light tracking-tight text-foreground">
            {t.admin.products}
          </h1>
          <p className="text-muted-foreground mt-1">
            {locale === 'zh' ? '管理您的产品目录' : 'Manage your product catalog'}
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              {t.admin.addProduct}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{t.admin.addProduct}</DialogTitle>
            </DialogHeader>
            <ProductForm onClose={() => setIsAddDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={locale === 'zh' ? '搜索产品...' : 'Search products...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">
            {locale === 'zh' ? '产品列表' : 'Product List'}
            <span className="text-muted-foreground font-normal ml-2">
              ({filteredProducts.length})
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '产品' : 'Product'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '分类' : 'Category'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '材质' : 'Material'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '价格' : 'Price'}
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '评分' : 'Rating'}
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                    {locale === 'zh' ? '操作' : 'Actions'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="border-b border-border last:border-0">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 flex-shrink-0">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover rounded-sm"
                          />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">
                            {locale === 'zh' ? product.nameZh : product.name}
                          </p>
                          <p className="text-xs text-muted-foreground">ID: {product.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex px-2 py-1 text-xs font-medium rounded-sm bg-accent/20 text-accent-foreground capitalize">
                        {product.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground capitalize">
                      {product.material}
                    </td>
                    <td className="py-3 px-4 text-sm font-medium text-foreground">
                      ${product.price.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {product.rating} ({product.reviews})
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setEditingProduct(product)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>{t.admin.editProduct}</DialogTitle>
                            </DialogHeader>
                            <ProductForm product={editingProduct || undefined} onClose={() => setEditingProduct(null)} />
                          </DialogContent>
                        </Dialog>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleDelete(product.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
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

function ProductForm({ product, onClose }: { product?: Product; onClose: () => void }) {
  const { locale } = useI18n()
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would save to a database
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Name (English)</Label>
          <Input defaultValue={product?.name} required />
        </div>
        <div className="space-y-2">
          <Label>Name (Chinese)</Label>
          <Input defaultValue={product?.nameZh} required />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>{locale === 'zh' ? '分类' : 'Category'}</Label>
          <Select defaultValue={product?.category || 'classic'}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="classic">Classic</SelectItem>
              <SelectItem value="sport">Sport</SelectItem>
              <SelectItem value="luxury">Luxury</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>{locale === 'zh' ? '材质' : 'Material'}</Label>
          <Select defaultValue={product?.material || 'steel'}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="steel">Steel</SelectItem>
              <SelectItem value="gold">Gold</SelectItem>
              <SelectItem value="titanium">Titanium</SelectItem>
              <SelectItem value="platinum">Platinum</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label>{locale === 'zh' ? '价格' : 'Price'}</Label>
        <Input type="number" defaultValue={product?.price} required />
      </div>

      <div className="space-y-2">
        <Label>{locale === 'zh' ? '图片URL' : 'Image URL'}</Label>
        <Input defaultValue={product?.image} required />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onClose}>
          {locale === 'zh' ? '取消' : 'Cancel'}
        </Button>
        <Button type="submit">
          {locale === 'zh' ? '保存' : 'Save'}
        </Button>
      </div>
    </form>
  )
}
