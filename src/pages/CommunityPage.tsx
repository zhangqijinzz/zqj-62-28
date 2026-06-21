import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Users } from 'lucide-react'
import PageWrapper from '@/components/PageWrapper'
import StickerCard from '@/components/StickerCard'
import { useAppStore } from '@/store/useAppStore'
import { identityFragments } from '@/data/identityFragments'

export default function CommunityPage() {
  const identityCards = useAppStore((state) => state.identityCards)

  const fragmentCounts: Record<string, number> = {}
  for (const card of identityCards) {
    for (const id of card.selectedFragments) {
      fragmentCounts[id] = (fragmentCounts[id] || 0) + 1
    }
  }

  const topFragments = Object.entries(fragmentCounts)
    .map(([id, count]) => {
      const fragment = identityFragments.find((f) => f.id === id)
      return { fragment, count }
    })
    .filter((x) => x.fragment)
    .sort((a, b) => b.count - a.count)
    .slice(0, 10)

  return (
    <PageWrapper>
      <div className="flex items-center justify-between mb-8">
        <Link
          to="/identity"
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border-3 border-ink-black font-bold text-ink-black"
          style={{ boxShadow: '3px 3px 0 #1A1A1A' }}
        >
          <ArrowLeft size={18} />
          返回拼图
        </Link>
        <h1 className="handwritten text-3xl md:text-4xl text-ink-black">
          👥 群体共鸣
        </h1>
        <div className="w-[140px]" />
      </div>

      {identityCards.length === 0 ? (
        <StickerCard
          className="text-center py-20"
          animationType="scale"
          hoverEffect={false}
          tapes={[]}
        >
          <div className="text-6xl mb-4">🤝</div>
          <h3 className="handwritten text-2xl text-ink-black mb-2">还没有身份卡</h3>
          <p className="text-ink-black/60 mb-6">先去生成你的第一张身份卡，然后看看你和多少人有共鸣！</p>
          <Link to="/identity" className="sticker-btn bg-neon-orange text-white inline-flex items-center">
            🧩 去生成身份卡
          </Link>
        </StickerCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <StickerCard
            className="p-6"
            rotateMode="none"
            animationType="none"
            hoverEffect={false}
            tapes={[{ color: 'pink', rotate: -4, width: 70, className: 'top-0 left-6' }]}
          >
            <h3 className="handwritten text-2xl text-ink-black mb-4 flex items-center gap-2">
              <Users size={22} />
              最普遍的经历 TOP 10
            </h3>
            <p className="text-sm text-ink-black/50 mb-4">
              共有 {identityCards.length} 位少年参与了拼图
            </p>
            <div className="space-y-3">
              {topFragments.map((item, index) => {
                if (!item.fragment) return null
                const maxCount = topFragments[0]?.count || 1
                const percent = Math.round((item.count / maxCount) * 100)
                return (
                  <motion.div
                    key={item.fragment.id}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className="w-8 h-8 flex items-center justify-center font-bold text-sm bg-neon-orange text-white border-2 border-ink-black shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-bold flex items-center gap-1.5">
                          <span>{item.fragment.emoji}</span>
                          {item.fragment.content}
                        </span>
                        <span className="text-xs text-ink-black/50">
                          {item.count} 人
                        </span>
                      </div>
                      <div className="h-3 bg-ink-black/10 border border-ink-black/30">
                        <motion.div
                          className="h-full bg-gradient-to-r from-neon-orange to-neon-pink"
                          initial={{ width: 0 }}
                          animate={{ width: `${percent}%` }}
                          transition={{ delay: 0.3 + index * 0.05, duration: 0.6 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </StickerCard>

          <div className="space-y-5">
            <StickerCard
              className="p-6"
              bgColor="bg-electric-teal/10"
              rotateMode="none"
              animationType="none"
              hoverEffect={false}
              tapes={[{ color: 'teal', rotate: 3, width: 65, className: 'top-0 right-6' }]}
            >
              <h3 className="handwritten text-2xl text-ink-black mb-4">
                💡 你并不孤单
              </h3>
              <div className="space-y-3 text-ink-black/80 text-sm leading-relaxed">
                <p>
                  数据显示，<b className="text-neon-orange">很多孩子和你一样</b>，
                  转过好几次学、搬过好几次家。
                </p>
                <p>
                  有超过 <b className="text-alley-green">70%</b> 的少年选择了
                  "学会了自己照顾自己"这条经历。
                </p>
                <p>
                  每一个看似平凡的日常，都是你<b>独特成长轨迹</b>的一部分。
                </p>
                <p className="handwritten text-lg text-ink-black pt-2">
                  "流动"不是遗憾，而是你的超能力。✨
                </p>
              </div>
            </StickerCard>

            <div>
              <h3 className="handwritten text-xl text-ink-black mb-3">
                📇 已生成的身份卡 ({identityCards.length})
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {identityCards.map((card, index) => (
                  <StickerCard
                    key={card.id}
                    className="p-3"
                    bgColor="bg-wall-cream"
                    index={index}
                    rotateRange={2}
                    initialY={20}
                    delay={index * 0.05}
                    hoverY={-2}
                    tapes={[]}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-neon-pink border-2 border-ink-black flex items-center justify-center text-lg">
                        🧑
                      </div>
                      <div>
                        <p className="text-xs text-ink-black/50">昵称</p>
                        <p className="handwritten text-sm text-ink-black">{card.nickname}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-0.5">
                      {card.selectedFragments.slice(0, 6).map((id) => {
                        const frag = identityFragments.find((f) => f.id === id)
                        return frag ? (
                          <span key={id} className="text-sm">{frag.emoji}</span>
                        ) : null
                      })}
                    </div>
                    <p className="text-[10px] text-ink-black/40 mt-2">
                      {new Date(card.createdAt).toLocaleDateString('zh-CN')}
                    </p>
                  </StickerCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </PageWrapper>
  )
}
