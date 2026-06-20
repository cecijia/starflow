import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Star, Sparkles, Moon, TrendingUp } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Stars */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                opacity: Math.random() * 0.7 + 0.3,
              }}
            />
          ))}
        </div>

        <div className="relative max-w-4xl mx-auto px-4 pt-20 pb-16 text-center">
          {/* Logo */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-500/25">
              <Star className="w-10 h-10 text-white fill-white" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            StarFlow
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-2">
            AI 精力管理教练
          </p>
          <p className="text-slate-400 max-w-xl mx-auto mb-12">
            每一个好习惯，都将成为你宇宙中的一颗星星
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white px-8">
                开始你的旅程
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8">
                已有账号？登录
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
          打破晚睡的恶性循环
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard
            icon={<Moon className="w-6 h-6" />}
            title="回家挑战"
            description="到家后30分钟内完成洗澡，开启高质量晚间时光"
          />
          <FeatureCard
            icon={<Sparkles className="w-6 h-6" />}
            title="宇宙成长"
            description="每个完成的挑战都化作星星，点亮你的个人宇宙"
          />
          <FeatureCard
            icon={<TrendingUp className="w-6 h-6" />}
            title="睡眠模式"
            description="冥想引导和每日反思，帮你平静地进入梦乡"
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <p className="text-center text-slate-500 text-sm">
          © 2024 StarFlow. 让好习惯成为你的星辰
        </p>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 text-center hover:border-violet-500/50 transition-colors">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-violet-500/10 text-violet-400 mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-slate-400 text-sm">{description}</p>
    </div>
  )
}
