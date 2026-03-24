'use client'

import { useState } from 'react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { useI18n } from '@/lib/i18n-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { MapPin, Phone, Mail, Clock, Check } from 'lucide-react'

export default function ContactPage() {
  const { t, locale } = useI18n()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: t.contact.address,
      content: locale === 'zh' 
        ? '上海市静安区南京西路1266号\n恒隆广场50层' 
        : '1266 Nanjing West Road\nJing\'an District, Shanghai',
    },
    {
      icon: Phone,
      title: t.contact.phone,
      content: '+86 21 6288 8888',
    },
    {
      icon: Mail,
      title: t.contact.email,
      content: 'concierge@chronos.com',
    },
    {
      icon: Clock,
      title: locale === 'zh' ? '营业时间' : 'Hours',
      content: locale === 'zh'
        ? '周一至周六: 10:00 - 20:00\n周日: 11:00 - 18:00'
        : 'Mon - Sat: 10:00 AM - 8:00 PM\nSun: 11:00 AM - 6:00 PM',
    },
  ]

  return (
    <main>
      <Header />

      <div className="pt-20 lg:pt-24">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent mb-4">
              {locale === 'zh' ? '联系我们' : 'Get in Touch'}
            </p>
            <h1 className="text-3xl font-light tracking-tight sm:text-4xl lg:text-5xl text-balance">
              {t.contact.title}
            </h1>
            <p className="mt-4 text-lg text-primary-foreground/70 max-w-2xl mx-auto text-pretty">
              {locale === 'zh'
                ? '我们的专业顾问随时为您提供个性化服务'
                : 'Our expert consultants are ready to provide personalized service'}
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 lg:py-24 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
              {/* Contact Form */}
              <div>
                <h2 className="text-2xl font-light tracking-tight text-foreground mb-8">
                  {locale === 'zh' ? '发送消息' : 'Send a Message'}
                </h2>

                {isSubmitted ? (
                  <div className="bg-accent/10 rounded-sm p-8 text-center">
                    <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="text-lg font-medium text-foreground mb-2">
                      {locale === 'zh' ? '消息已发送' : 'Message Sent'}
                    </h3>
                    <p className="text-muted-foreground">
                      {locale === 'zh'
                        ? '感谢您的留言，我们将尽快与您联系。'
                        : 'Thank you for your message. We will get back to you shortly.'}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">{t.contact.name}</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">{t.contact.email}</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">{locale === 'zh' ? '主题' : 'Subject'}</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">{t.contact.message}</Label>
                      <Textarea
                        id="message"
                        rows={6}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full py-6">
                      {t.contact.send}
                    </Button>
                  </form>
                )}
              </div>

              {/* Contact Info */}
              <div>
                <h2 className="text-2xl font-light tracking-tight text-foreground mb-8">
                  {locale === 'zh' ? '联系方式' : 'Contact Information'}
                </h2>

                <div className="space-y-8">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <info.icon className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground">{info.title}</h3>
                        <p className="text-muted-foreground whitespace-pre-line mt-1">
                          {info.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Map Placeholder */}
                <div className="mt-12 aspect-video bg-muted rounded-sm flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 text-muted-foreground/50 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      {locale === 'zh' ? '地图' : 'Map'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}
