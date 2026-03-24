'use client'

import { useI18n } from '@/lib/i18n-context'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { X } from 'lucide-react'

interface ProductFiltersProps {
  category: string
  setCategory: (value: string) => void
  material: string
  setMaterial: (value: string) => void
  priceRange: [number, number]
  setPriceRange: (value: [number, number]) => void
  sortBy: string
  setSortBy: (value: string) => void
  onClear: () => void
}

export function ProductFilters({
  category,
  setCategory,
  material,
  setMaterial,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
  onClear,
}: ProductFiltersProps) {
  const { t, locale } = useI18n()

  const hasFilters = category !== 'all' || material !== 'all' || priceRange[0] > 0 || priceRange[1] < 30000

  return (
    <div className="space-y-6">
      {/* Desktop Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Category */}
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-[150px] bg-card">
              <SelectValue placeholder={t.products.style} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{locale === 'zh' ? '全部风格' : 'All Styles'}</SelectItem>
              <SelectItem value="classic">{t.collections.classic}</SelectItem>
              <SelectItem value="sport">{t.collections.sport}</SelectItem>
              <SelectItem value="luxury">{t.collections.luxury}</SelectItem>
            </SelectContent>
          </Select>

          {/* Material */}
          <Select value={material} onValueChange={setMaterial}>
            <SelectTrigger className="w-[150px] bg-card">
              <SelectValue placeholder={t.products.material} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{locale === 'zh' ? '全部材质' : 'All Materials'}</SelectItem>
              <SelectItem value="steel">{locale === 'zh' ? '不锈钢' : 'Steel'}</SelectItem>
              <SelectItem value="gold">{locale === 'zh' ? '黄金' : 'Gold'}</SelectItem>
              <SelectItem value="titanium">{locale === 'zh' ? '钛金属' : 'Titanium'}</SelectItem>
              <SelectItem value="platinum">{locale === 'zh' ? '铂金' : 'Platinum'}</SelectItem>
            </SelectContent>
          </Select>

          {/* Price Range */}
          <div className="flex items-center gap-3 min-w-[250px]">
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              {t.products.price}:
            </span>
            <Slider
              value={priceRange}
              onValueChange={(value) => setPriceRange(value as [number, number])}
              min={0}
              max={30000}
              step={500}
              className="flex-1"
            />
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}
            </span>
          </div>

          {/* Clear Filters */}
          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClear}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4 mr-1" />
              {locale === 'zh' ? '清除筛选' : 'Clear'}
            </Button>
          )}
        </div>

        {/* Sort */}
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[180px] bg-card">
            <SelectValue placeholder={t.products.sort} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">{locale === 'zh' ? '推荐' : 'Featured'}</SelectItem>
            <SelectItem value="price-asc">{locale === 'zh' ? '价格从低到高' : 'Price: Low to High'}</SelectItem>
            <SelectItem value="price-desc">{locale === 'zh' ? '价格从高到低' : 'Price: High to Low'}</SelectItem>
            <SelectItem value="rating">{locale === 'zh' ? '评分最高' : 'Highest Rated'}</SelectItem>
            <SelectItem value="newest">{locale === 'zh' ? '最新上架' : 'Newest'}</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
