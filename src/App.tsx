import { useState } from 'react'
import Admin from './Admin'

// ─── 导航配置 ────────────────────────────────────────
const NAV_ITEMS = [
  { id: 'home', label: '首页' },
  { id: 'mall', label: '绣花商城' },
  { id: 'design', label: '绣花制版' },
  { id: 'machine', label: '绣花机' },
  { id: 'pattern', label: '图案设计' },
  { id: 'heritage', label: '民族非遗' },
  { id: 'jobs', label: '求职招聘' },
  { id: 'live', label: '直播中心' },
]

// ─── 主应用 ────────────────────────────────────────
function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [isAdmin, setIsAdmin] = useState(false)
  const [cart, setCart] = useState<Array<{ product: typeof PRODUCTS[0]; quantity: number }>>([])

  if (isAdmin) return <Admin onBack={() => setIsAdmin(false)} />

  const renderPage = () => {
    switch (currentPage) {
      case 'home':    return <HomePage onNav={setCurrentPage} />
      case 'mall':    return <MallPage cart={cart} setCart={setCart} onNav={setCurrentPage} />
      case 'cart':    return <CartPage cart={cart} setCart={setCart} onNav={setCurrentPage} />
      case 'checkout':return <CheckoutPage cart={cart} setCart={setCart} onNav={setCurrentPage} />
      case 'design':  return <DesignPage />
      case 'machine': return <MachinePage />
      case 'pattern': return <PatternPage />
      case 'heritage':return <HeritagePage />
      case 'jobs':    return <JobsPage />
      case 'live':    return <LivePage />
      default:        return <HomePage onNav={setCurrentPage} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50">
      {/* 顶部导航 */}
      <nav className="bg-white/90 backdrop-blur-md shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex justify-between items-center h-18 py-3">
            {/* Logo */}
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="w-11 h-11 bg-gradient-to-br from-rose-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl">🧵</span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">绣花发烧友</h1>
                <p className="text-xs text-gray-400">传承匠心 · 绣出精彩</p>
              </div>
            </div>
            {/* 导航 */}
            <div className="hidden lg:flex items-center space-x-1">
              {NAV_ITEMS.map(item => (
                <button key={item.id} onClick={() => setCurrentPage(item.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    currentPage === item.id
                      ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow'
                      : 'text-gray-600 hover:text-rose-600 hover:bg-rose-50'
                  }`}>
                  {item.label}
                </button>
              ))}
            </div>
            {/* 右侧按钮 */}
            <div className="flex items-center gap-2">
              <button onClick={() => setCurrentPage('cart')} className="relative bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm font-medium hover:border-rose-300 hover:bg-rose-50 transition-all">
                🛒 购物车
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {cart.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                )}
              </button>
              <button onClick={() => setIsAdmin(true)}
                className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium shadow hover:shadow-lg hover:scale-105 transition-all">
                管理后台
              </button>
              <button className="bg-gradient-to-r from-rose-500 to-amber-500 text-white px-4 py-2 rounded-lg text-sm font-medium shadow hover:shadow-lg hover:scale-105 transition-all">
                登录 / 注册
              </button>
            </div>
          </div>
        </div>
      </nav>

      {renderPage()}

      {/* 通用页脚 */}
      <Footer onNav={setCurrentPage} />
    </div>
  )
}

// ─── 页脚 ────────────────────────────────────────
function Footer({ onNav }: { onNav: (p: string) => void }) {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-amber-500 rounded-xl flex items-center justify-center">
                <span className="text-xl">🧵</span>
              </div>
              <span className="text-xl font-bold">绣花发烧友</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">专业的绣花艺术平台，传承千年文化，连接每一位热爱刺绣的灵魂。</p>
          </div>
          <div>
            <h5 className="font-bold mb-4 text-gray-200">快速导航</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              {NAV_ITEMS.slice(1).map(item => (
                <li key={item.id}>
                  <button onClick={() => onNav(item.id)} className="hover:text-rose-400 transition-colors">{item.label}</button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-4 text-gray-200">帮助支持</h5>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-rose-400 transition-colors">关于我们</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">帮助中心</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">用户协议</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">隐私政策</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">联系客服</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-4 text-gray-200">联系我们</h5>
            <p className="text-gray-400 text-sm leading-relaxed">
              邮箱：support@xhfsr.com<br />
              电话：400-888-8888<br />
              地址：北京市朝阳区望京SOHO<br />
            </p>
            <div className="flex gap-3 mt-4">
              {['微信', '微博', '抖音'].map(s => (
                <span key={s} className="px-3 py-1 bg-gray-800 text-gray-400 rounded-lg text-xs hover:bg-gray-700 cursor-pointer transition-colors">{s}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
          © 2026 绣花发烧友 版权所有 | 京ICP备12345678号
        </div>
      </div>
    </footer>
  )
}

// ════════════════════════════════════════════════
// 首页
// ════════════════════════════════════════════════
function HomePage({ onNav }: { onNav: (p: string) => void }) {
  const sections = [
    { id: 'mall',    icon: '🛍️', title: '绣花商城',  desc: '精选优质绣花材料、专业工具和精美成品，一站式购物体验', cta: '立即选购', color: 'from-rose-400 to-pink-500',    hover: 'group-hover:text-rose-600' },
    { id: 'design',  icon: '✏️', title: '绣花制版',  desc: '专业制版教程、工具推荐和技巧分享，带你从入门到精通', cta: '开始学习', color: 'from-purple-400 to-indigo-500', hover: 'group-hover:text-purple-600' },
    { id: 'pattern', icon: '🎨', title: '图案设计',  desc: '海量原创图案库、配色方案和设计灵感，激发无限创意', cta: '浏览图案', color: 'from-amber-400 to-orange-500',  hover: 'group-hover:text-amber-600' },
    { id: 'machine', icon: '⚙️', title: '绣花机',    desc: '家用到工业各类设备评测、使用指南和维修保养攻略', cta: '了解设备', color: 'from-blue-400 to-cyan-500',    hover: 'group-hover:text-blue-600' },
    { id: 'heritage',icon: '🏮', title: '民族非遗',  desc: '传承苏绣蜀绣湘绣粤绣等传统工艺，守护民族文化瑰宝', cta: '探索非遗', color: 'from-teal-400 to-emerald-500', hover: 'group-hover:text-teal-600' },
    { id: 'jobs',    icon: '💼', title: '求职招聘',  desc: '连接绣花行业人才与机会，助力职业成长和技能提升', cta: '查看职位', color: 'from-violet-400 to-purple-500', hover: 'group-hover:text-violet-600' },
  ]

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden min-h-[520px] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-100 via-pink-50 to-amber-100"></div>
        <div className="absolute top-10 left-10 w-72 h-72 bg-rose-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-amber-300 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-20 text-center w-full">
          <div className="inline-block bg-rose-100 text-rose-600 px-5 py-2 rounded-full text-sm font-medium mb-6">
            🎉 中国最大的绣花艺术社区平台
          </div>
          <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-rose-600 via-pink-500 to-amber-500 bg-clip-text text-transparent">
            绣花发烧友
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            探索千年刺绣艺术的魅力，传承中华民族文化瑰宝<br />
            连接每一位热爱刺绣的灵魂，共创美好未来
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button onClick={() => onNav('mall')} className="bg-gradient-to-r from-rose-500 to-amber-500 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:scale-105 transition-all">
              立即探索 →
            </button>
            <button onClick={() => onNav('live')} className="bg-white text-gray-700 px-10 py-4 rounded-2xl font-bold text-lg shadow-lg border-2 border-rose-200 hover:border-rose-400 hover:scale-105 transition-all">
              📺 进入直播
            </button>
          </div>
          {/* 数据统计 */}
          <div className="flex flex-wrap justify-center gap-12 mt-14">
            {[['50,000+','注册用户'],['100,000+','图案资源'],['5,000+','直播课程'],['2,000+','入驻企业']].map(([v,l]) => (
              <div key={l} className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-amber-500 bg-clip-text text-transparent">{v}</div>
                <div className="text-sm text-gray-500 mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 六大核心板块 */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h3 className="text-4xl font-bold text-gray-900 mb-3">核心功能板块</h3>
          <p className="text-gray-500 text-lg">一站式刺绣艺术平台，满足您的所有需求</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map(s => (
            <div key={s.id} onClick={() => onNav(s.id)}
              className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-400 hover:-translate-y-2 cursor-pointer overflow-hidden">
              <div className="p-8">
                <div className={`w-16 h-16 bg-gradient-to-br ${s.color} rounded-2xl flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform`}>
                  <span className="text-3xl">{s.icon}</span>
                </div>
                <h4 className={`text-2xl font-bold text-gray-900 mb-3 transition-colors ${s.hover}`}>{s.title}</h4>
                <p className="text-gray-500 leading-relaxed mb-5">{s.desc}</p>
                <div className={`flex items-center font-semibold text-sm transition-colors ${s.hover}`}>
                  {s.cta} <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 直播中心横幅 */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600"></div>
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="text-white">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></span>
                <span className="text-sm font-medium opacity-90">正在直播 · 1,234人在线</span>
              </div>
              <h3 className="text-4xl md:text-5xl font-bold mb-4">📺 直播中心</h3>
              <p className="text-white/80 text-lg max-w-xl">实时互动学习，专业名师教学，与千位刺绣爱好者同频交流。每天8档精品直播课，随时随地提升技艺。</p>
              <div className="flex gap-4 mt-6">
                <button onClick={() => onNav('live')} className="bg-white text-purple-700 px-8 py-3 rounded-xl font-bold hover:scale-105 transition-all shadow-lg">观看直播</button>
                <button onClick={() => onNav('live')} className="bg-white/20 text-white px-8 py-3 rounded-xl font-bold hover:bg-white/30 transition-all">查看回放</button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 w-full lg:w-auto">
              {[
                { title: '苏绣入门基础', teacher: '李绣娘', viewers: '1.2k' },
                { title: '十字绣进阶', teacher: '王老师', viewers: '892' },
                { title: '苗族刺绣历史', teacher: '非遗传承人', viewers: '2.3k' },
              ].map((l, i) => (
                <div key={i} onClick={() => onNav('live')} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 cursor-pointer hover:bg-white/20 transition-all">
                  <div className="aspect-video bg-white/10 rounded-xl mb-3 flex items-center justify-center relative">
                    <span className="text-3xl">📺</span>
                    <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>LIVE
                    </span>
                  </div>
                  <p className="text-white text-sm font-medium">{l.title}</p>
                  <p className="text-white/60 text-xs mt-1">{l.teacher} · {l.viewers}人</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 热门推荐 */}
      <section className="max-w-7xl mx-auto px-4 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold text-gray-900 mb-3">热门推荐</h3>
          <p className="text-gray-500">精选本周最受欢迎的内容</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon:'🌺', title:'牡丹刺绣图案', sub:'花卉系列 · 下载12,543次', tag:'图案', nav:'pattern' },
            { icon:'🧵', title:'高级绣花线套装', sub:'100色专业款 · ¥299', tag:'商城', nav:'mall' },
            { icon:'✏️', title:'制版入门教程', sub:'15集系列视频课程', tag:'制版', nav:'design' },
            { icon:'⚙️', title:'百格7针绣花机', sub:'家用热销机型评测', tag:'绣花机', nav:'machine' },
          ].map((item, i) => (
            <div key={i} onClick={() => onNav(item.nav)}
              className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer overflow-hidden">
              <div className="h-40 bg-gradient-to-br from-rose-100 to-amber-100 flex items-center justify-center">
                <span className="text-6xl group-hover:scale-110 transition-transform">{item.icon}</span>
              </div>
              <div className="p-5">
                <span className="text-xs bg-rose-100 text-rose-600 px-2 py-1 rounded-full">{item.tag}</span>
                <h4 className="font-bold text-gray-800 mt-2 mb-1 group-hover:text-rose-600 transition-colors">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

// ════════════════════════════════════════════════
// 绣花商城
// ════════════════════════════════════════════════
const PRODUCTS = [
  { id:1, name:'高级绣花线套装(100色)', desc:'优质棉线，色彩鲜艳持久不褪色', price:299, tag:'热销', icon:'🧵', category:'绣花线', sales:1234 },
  { id:2, name:'苏绣纯棉绣花布', desc:'100%纯棉细布，丝滑柔软，适合精细绣作', price:189, tag:'新品', icon:'🎀', category:'绣花布', sales:876 },
  { id:3, name:'德工精密绣花剪刀', desc:'德国钢材，精密锻造，锋利耐用', price:159, tag:'推荐', icon:'✂️', category:'工具', sales:652 },
  { id:4, name:'手工苏绣牡丹作品', desc:'大师亲绣，真丝材质，附收藏证书', price:899, tag:'限量', icon:'🌺', category:'成品', sales:88 },
  { id:5, name:'专业绣花针套装(50根)', desc:'各型号齐全，镀金针尖，不易断', price:99, tag:'特价', icon:'📍', category:'工具', sales:2341 },
  { id:6, name:'榉木实木绣绷(30cm)', desc:'实木雕刻，稳固耐用，不变形', price:129, tag:'热销', icon:'⭕', category:'工具', sales:987 },
  { id:7, name:'绣花图案大全(精装)', desc:'1000+精美图案，高清印刷，含使用说明', price:259, tag:'精选', icon:'📚', category:'书籍', sales:543 },
  { id:8, name:'家用多针绣花机', desc:'6针，最高800针速，含100种内置花样', price:12999, tag:'新品', icon:'⚙️', category:'绣花机', sales:234 },
  { id:9, name:'苗族手工绣包', desc:'纯手工，苗族传统图案，独一无二', price:450, tag:'非遗', icon:'👜', category:'成品', sales:176 },
  { id:10, name:'绣花绷架专业款', desc:'可调节角度，铝合金材质，轻便稳固', price:349, tag:'推荐', icon:'🔧', category:'工具', sales:321 },
  { id:11, name:'金银绣花线套装', desc:'真金银丝线，高档礼品首选', price:599, tag:'精选', icon:'✨', category:'绣花线', sales:143 },
  { id:12, name:'绣花颜料组合', desc:'纺织专用颜料，水洗不脱色，16色', price:179, tag:'新品', icon:'🎨', category:'材料', sales:456 },
]

function MallPage({ cart, setCart, onNav }: { cart: Array<{ product: typeof PRODUCTS[0]; quantity: number }>; setCart: React.Dispatch<React.SetStateAction<Array<{ product: typeof PRODUCTS[0]; quantity: number }>>>; onNav: (p: string) => void }) {
  const [activeCategory, setActiveCategory] = useState('全部')
  const [searchText, setSearchText] = useState('')
  const [showToast, setShowToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  const categories = ['全部', '绣花线', '绣花布', '工具', '成品', '书籍', '绣花机', '材料']

  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCategory === '全部' || p.category === activeCategory
    const matchSearch = p.name.includes(searchText) || p.desc.includes(searchText)
    return matchCat && matchSearch
  })

  const addToCart = (product: typeof PRODUCTS[0]) => {
    const existing = cart.find(item => item.product.id === product.id)
    if (existing) {
      setCart(cart.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
      setShowToast({ message: `${product.name} 数量 +1`, type: 'success' })
    } else {
      setCart([...cart, { product, quantity: 1 }])
      setShowToast({ message: `${product.name} 已加入购物车`, type: 'success' })
    }
    setTimeout(() => setShowToast(null), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      {/* 提示弹窗 */}
      {showToast && (
        <div className={`fixed top-24 right-6 z-[100] px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-bounce ${showToast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
          {showToast.type === 'success' ? '✓' : '✗'}
          <span className="font-medium">{showToast.message}</span>
        </div>
      )}

      {/* 页头 */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent mb-3">🛍️ 绣花商城</h2>
        <p className="text-gray-500">精选优质绣花材料、工具和成品，正品保障 · 顺丰包邮</p>
      </div>

      {/* 搜索+分类 */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text" placeholder="搜索商品…" value={searchText} onChange={e => setSearchText(e.target.value)}
          className="flex-1 border border-gray-200 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-rose-400"
        />
        <div className="flex flex-wrap gap-2">
          {categories.map(c => (
            <button key={c} onClick={() => setActiveCategory(c)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeCategory === c ? 'bg-rose-500 text-white shadow' : 'bg-white text-gray-600 border border-gray-200 hover:border-rose-300'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* 商品网格 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map(p => (
          <div key={p.id} className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden">
            <div className="h-44 bg-gradient-to-br from-rose-50 to-amber-50 flex items-center justify-center relative">
              <span className="text-6xl group-hover:scale-110 transition-transform">{p.icon}</span>
              <span className="absolute top-3 left-3 bg-rose-500 text-white text-xs px-2 py-1 rounded-full">{p.tag}</span>
            </div>
            <div className="p-5">
              <h4 className="font-bold text-gray-800 mb-1 group-hover:text-rose-600 transition-colors text-sm">{p.name}</h4>
              <p className="text-gray-400 text-xs mb-3 line-clamp-2">{p.desc}</p>
              <p className="text-xs text-gray-400 mb-3">已售 {p.sales}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-rose-600">¥{p.price}</span>
                <button onClick={() => addToCart(p)} className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:shadow-lg transition-all">
                  加购物车
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════
// 绣花制版
// ════════════════════════════════════════════════
const TUTORIALS = [
  { title:'绣花制版零基础入门', desc:'从认识工具开始，手把手教你完成第一个作品', duration:'15:30', views:'12,345', level:'入门', date:'2026-03-15' },
  { title:'绣花软件 Wilcom 全解析', desc:'最主流绣花制版软件完整教程，工作流程详解', duration:'42:20', views:'8,765', level:'中级', date:'2026-03-12' },
  { title:'数字化图案制版技巧', desc:'如何把任意图片转化为高质量绣花文件', duration:'28:45', views:'6,543', level:'中级', date:'2026-03-10' },
  { title:'复杂花样填充密度设置', desc:'针密度、角度、方向参数的实战调参方法', duration:'22:10', views:'4,321', level:'高级', date:'2026-03-08' },
  { title:'丝带绣 & 立体刺绣制版', desc:'让绣花作品更有立体感的高级制版技法', duration:'35:00', views:'3,210', level:'高级', date:'2026-03-05' },
]

const SOFT_TOOLS = [
  { icon:'🖥️', name:'Wilcom EmbroideryStudio', desc:'行业标准制版软件，功能最为强大' },
  { icon:'🎨', name:'Embrilliance Essentials', desc:'Mac/Win 双平台，适合个人用户' },
  { icon:'💡', name:'Hatch Embroidery', desc:'入门友好，自动图案转换功能出色' },
  { icon:'📐', name:'PE-Design 11', desc:'百可牌官方软件，机型兼容最佳' },
  { icon:'🔄', name:'SewArt', desc:'免费入门级，支持多格式转换' },
  { icon:'📏', name:'Ink/Stitch (Inkscape插件)', desc:'开源免费，适合设计师自学' },
]

function DesignPage() {
  const [activeLevel, setActiveLevel] = useState('全部')
  const levels = ['全部', '入门', '中级', '高级']
  const filtered = TUTORIALS.filter(t => activeLevel === '全部' || t.level === activeLevel)

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-3">✏️ 绣花制版</h2>
        <p className="text-gray-500">专业制版教程 · 工具评测 · 技巧分享，从零到精通</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 主内容 */}
        <div className="lg:col-span-2 space-y-8">
          {/* 视频教程 */}
          <div className="bg-white rounded-2xl shadow-md p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">视频教程</h3>
              <div className="flex gap-2">
                {levels.map(l => (
                  <button key={l} onClick={() => setActiveLevel(l)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${activeLevel === l ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-purple-50'}`}>{l}</button>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              {filtered.map((t, i) => (
                <div key={i} className="flex gap-4 p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition-all cursor-pointer group">
                  <div className="w-32 h-24 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-3xl text-white">▶</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${t.level==='入门'?'bg-green-100 text-green-600':t.level==='中级'?'bg-amber-100 text-amber-600':'bg-red-100 text-red-600'}`}>{t.level}</span>
                    </div>
                    <h4 className="font-bold text-gray-800 group-hover:text-purple-600 transition-colors mb-1">{t.title}</h4>
                    <p className="text-sm text-gray-500 mb-2 line-clamp-1">{t.desc}</p>
                    <div className="flex gap-4 text-xs text-gray-400">
                      <span>⏱ {t.duration}</span>
                      <span>👁 {t.views}次</span>
                      <span>📅 {t.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 推荐软件 */}
          <div className="bg-white rounded-2xl shadow-md p-8">
            <h3 className="text-2xl font-bold mb-6">制版软件推荐</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SOFT_TOOLS.map((t, i) => (
                <div key={i} className="flex gap-4 p-4 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-all cursor-pointer">
                  <span className="text-3xl">{t.icon}</span>
                  <div>
                    <h4 className="font-bold text-sm text-gray-800 mb-1">{t.name}</h4>
                    <p className="text-xs text-gray-500">{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 侧边栏 */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="font-bold text-xl mb-4">技术标签</h3>
            <div className="flex flex-wrap gap-2">
              {['基础针法','花样填充','渐变色处理','色彩搭配','机型适配','格式转换','立体绣','丝带绣','金属线','毛巾绣'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium cursor-pointer hover:bg-purple-200 transition-colors">{tag}</span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="font-bold text-xl mb-4">常见格式说明</h3>
            <div className="space-y-3">
              {[
                { fmt:'.DST', desc:'田島/百可通用格式' },
                { fmt:'.PES', desc:'百可家用机专用' },
                { fmt:'.EXP', desc:'美格利 Melco 格式' },
                { fmt:'.JEF', desc:'车乐美 Janome 格式' },
                { fmt:'.HUS', desc:'维星 Viking 格式' },
              ].map(f => (
                <div key={f.fmt} className="flex items-center gap-3">
                  <span className="w-14 text-xs font-bold bg-purple-100 text-purple-700 px-2 py-1 rounded text-center">{f.fmt}</span>
                  <span className="text-sm text-gray-500">{f.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-6 text-white">
            <h3 className="font-bold text-xl mb-2">🎓 加入学习群</h3>
            <p className="text-white/80 text-sm mb-4">扫码加入制版交流群，与1000+学员共同进步</p>
            <div className="w-24 h-24 bg-white/20 rounded-xl mx-auto flex items-center justify-center text-3xl">📱</div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════
// 绣花机
// ════════════════════════════════════════════════
const MACHINES = [
  { id:1, name:'百可 PE800', type:'家用', needles:5, speed:'800针/分', price:4999, rating:4.8, icon:'⚙️', tag:'热销', features:['内置138种花样','USB传输','8色线架','液晶触摸屏'] },
  { id:2, name:'兄弟 SE700', type:'家用', needles:1, speed:'400针/分', price:2999, rating:4.6, icon:'🔧', tag:'入门推荐', features:['内置80种花样','内置摄像头','无线连接','自动剪线'] },
  { id:3, name:'车乐美 MC500E', type:'家用', needles:1, speed:'400针/分', price:3499, rating:4.7, icon:'⚙️', tag:'性价比', features:['内置70种花样','AcuFeed系统','自动穿线','USB接口'] },
  { id:4, name:'百可 PR1055X', type:'商用', needles:10, speed:'1000针/分', price:29999, rating:4.9, icon:'🏭', tag:'商用首选', features:['10针商用型','大绣绷400×300mm','液晶显示','网络共享'] },
  { id:5, name:'田島 TMFX-C', type:'工业', needles:15, speed:'1200针/分', price:158000, rating:5.0, icon:'🏗️', tag:'工业级', features:['15针超宽型','实时监控','自动换梭','云端管理'] },
  { id:6, name:'百格龙 BM8820', type:'商用', needles:8, speed:'1000针/分', price:45000, rating:4.8, icon:'🏭', tag:'国产优选', features:['8头商用型','触控大屏','自动检测断线','快速返绣'] },
]

function MachinePage() {
  const [activeType, setActiveType] = useState('全部')
  const types = ['全部', '家用', '商用', '工业']
  const filtered = MACHINES.filter(m => activeType === '全部' || m.type === activeType)

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-3">⚙️ 绣花机</h2>
        <p className="text-gray-500">家用 · 商用 · 工业，各类绣花机专业评测与选购指南</p>
      </div>

      {/* 类型筛选 */}
      <div className="flex gap-3 mb-8">
        {types.map(t => (
          <button key={t} onClick={() => setActiveType(t)}
            className={`px-5 py-2 rounded-xl font-medium transition-all ${activeType === t ? 'bg-blue-500 text-white shadow' : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'}`}>{t}</button>
        ))}
      </div>

      {/* 机器列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {filtered.map(m => (
          <div key={m.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden group">
            <div className="h-48 bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center relative">
              <span className="text-7xl group-hover:scale-110 transition-transform">{m.icon}</span>
              <span className="absolute top-3 left-3 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">{m.tag}</span>
              <span className="absolute top-3 right-3 bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">{m.type}</span>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-bold text-lg text-gray-800 group-hover:text-blue-600 transition-colors">{m.name}</h4>
                <div className="text-sm text-amber-500">{'★'.repeat(Math.floor(m.rating))} {m.rating}</div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm text-gray-500 mb-4">
                <span>🪡 {m.needles}针</span>
                <span>⚡ {m.speed}</span>
              </div>
              <ul className="space-y-1 mb-5">
                {m.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-4 h-4 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs">✓</span>{f}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-blue-600">¥{m.price.toLocaleString()}</span>
                <button className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:shadow-lg transition-all">查看详情</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 选购指南 */}
      <div className="bg-white rounded-2xl shadow-md p-8">
        <h3 className="text-2xl font-bold mb-6">📋 选购指南</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title:'家庭用户推荐', icon:'🏠', tips:['预算5000元以内','针数1-6针即可','选有中文界面的型号','售后服务要覆盖本地'] },
            { title:'小型工作室', icon:'🏪', tips:['预算1-5万元','6-10针商用型','需要多头型号','注重速度和稳定性'] },
            { title:'规模化生产', icon:'🏭', tips:['预算10万以上','15针以上工业机','配套管理软件','选择知名品牌'] },
          ].map((g, i) => (
            <div key={i} className="bg-blue-50 rounded-xl p-6">
              <div className="text-3xl mb-3">{g.icon}</div>
              <h4 className="font-bold text-lg mb-3">{g.title}</h4>
              <ul className="space-y-2">
                {g.tips.map(tip => (
                  <li key={tip} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-blue-500">•</span>{tip}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════
// 图案设计
// ════════════════════════════════════════════════
const PATTERNS = [
  { id:1, name:'牡丹盛开', category:'花卉', style:'写实', downloads:12543, likes:3421, icon:'🌺', tag:'热门' },
  { id:2, name:'凤凰展翅', category:'鸟类', style:'传统', downloads:9876, likes:2891, icon:'🦚', tag:'精品' },
  { id:3, name:'山水意境', category:'风景', style:'水墨', downloads:7654, likes:2103, icon:'🏔️', tag:'新上' },
  { id:4, name:'祥云如意', category:'传统', style:'吉祥', downloads:11234, likes:3105, icon:'☁️', tag:'热门' },
  { id:5, name:'锦鲤戏水', category:'动物', style:'写实', downloads:8901, likes:2543, icon:'🐟', tag:'精品' },
  { id:6, name:'梅花傲雪', category:'花卉', style:'写意', downloads:6789, likes:1987, icon:'🌸', tag:'热门' },
  { id:7, name:'百蝶图', category:'昆虫', style:'工笔', downloads:5432, likes:1654, icon:'🦋', tag:'精品' },
  { id:8, name:'龙凤呈祥', category:'传统', style:'吉祥', downloads:15678, likes:4321, icon:'🐉', tag:'热门' },
  { id:9, name:'荷花出水', category:'花卉', style:'写实', downloads:7123, likes:2001, icon:'🪷', tag:'新上' },
  { id:10, name:'熊猫竹林', category:'动物', style:'萌系', downloads:9234, likes:2789, icon:'🐼', tag:'热门' },
  { id:11, name:'格子抽象', category:'几何', style:'现代', downloads:4567, likes:1234, icon:'🔷', tag:'新上' },
  { id:12, name:'玫瑰花园', category:'花卉', style:'欧式', downloads:8765, likes:2432, icon:'🌹', tag:'精品' },
]

function PatternPage() {
  const [activeCategory, setActiveCategory] = useState('全部')
  const cats = ['全部', '花卉', '鸟类', '动物', '传统', '风景', '几何', '昆虫']
  const filtered = PATTERNS.filter(p => activeCategory === '全部' || p.category === activeCategory)

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-3">🎨 图案设计</h2>
        <p className="text-gray-500">海量原创绣花图案，免费下载 · 商业授权 · 持续更新</p>
      </div>

      {/* 分类 */}
      <div className="flex flex-wrap gap-2 mb-8">
        {cats.map(c => (
          <button key={c} onClick={() => setActiveCategory(c)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeCategory === c ? 'bg-amber-500 text-white shadow' : 'bg-white border border-gray-200 text-gray-600 hover:border-amber-300'}`}>{c}</button>
        ))}
      </div>

      {/* 图案网格 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-16">
        {filtered.map(p => (
          <div key={p.id} className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden cursor-pointer">
            <div className="h-32 bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center relative">
              <span className="text-5xl group-hover:scale-110 transition-transform">{p.icon}</span>
              <span className="absolute top-2 left-2 bg-amber-500 text-white text-xs px-1.5 py-0.5 rounded-full">{p.tag}</span>
            </div>
            <div className="p-3">
              <h4 className="font-bold text-xs text-gray-800 mb-1 group-hover:text-amber-600 transition-colors">{p.name}</h4>
              <p className="text-xs text-gray-400 mb-2">{p.category} · {p.style}</p>
              <div className="flex justify-between text-xs text-gray-400">
                <span>⬇ {(p.downloads/1000).toFixed(1)}k</span>
                <span>❤ {p.likes}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 配色方案 */}
      <div className="bg-white rounded-2xl shadow-md p-8 mb-8">
        <h3 className="text-2xl font-bold mb-6">🎨 热门配色方案</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { name:'春日樱花', colors:['#FFB7C5','#FF8FAB','#FFC1CC','#E8F4F8','#FFFFFF'] },
            { name:'国风朱红', colors:['#C0392B','#E74C3C','#F39C12','#F8C471','#FDFEFE'] },
            { name:'青花瓷蓝', colors:['#1A5276','#2471A3','#5499C9','#AED6F1','#EBF5FB'] },
            { name:'墨绿山水', colors:['#145A32','#1E8449','#27AE60','#82E0AA','#F9FBE7'] },
          ].map(scheme => (
            <div key={scheme.name} className="p-4 border border-gray-100 rounded-xl hover:border-amber-200 transition-colors cursor-pointer">
              <div className="flex gap-1 mb-3">
                {scheme.colors.map(c => (
                  <div key={c} className="h-8 rounded flex-1" style={{backgroundColor:c, border:'1px solid #eee'}}></div>
                ))}
              </div>
              <p className="text-sm font-medium text-gray-700">{scheme.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 设计投稿 */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-8 text-white text-center">
        <h3 className="text-2xl font-bold mb-2">✏️ 投稿您的原创图案</h3>
        <p className="text-white/80 mb-5">上传您的设计，每次下载获得收益分成，最高可达70%</p>
        <button className="bg-white text-amber-600 font-bold px-8 py-3 rounded-xl hover:scale-105 transition-all shadow-lg">立即投稿</button>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════
// 民族非遗
// ════════════════════════════════════════════════
const HERITAGE_LIST = [
  { id:1, name:'苏绣', origin:'江苏苏州', level:'国家级', history:'2500年历史', icon:'🌸', desc:'以针代笔，以线晕色，图案秀丽，针法活泼，精细雅洁，与湘绣、蜀绣、粤绣并称"四大名绣"', tag:'四大名绣' },
  { id:2, name:'蜀绣', origin:'四川成都', level:'国家级', history:'2000年历史', icon:'🌊', desc:'针法严谨，片线光亮，以软缎为主要面料，尤以动物、花鸟为题材见长，色彩明艳', tag:'四大名绣' },
  { id:3, name:'湘绣', origin:'湖南长沙', level:'国家级', history:'2000年历史', icon:'🦁', desc:'以丝绒线绣花，质感厚实，形象逼真，尤以狮虎题材著名，充满湖湘文化特色', tag:'四大名绣' },
  { id:4, name:'粤绣', origin:'广东广州', level:'国家级', history:'1000年历史', icon:'🦚', desc:'构图饱满，色彩浓郁热烈，常以凤凰、牡丹为题材，金银线运用最为广泛', tag:'四大名绣' },
  { id:5, name:'苗绣', origin:'贵州黔东南', level:'国家级', history:'3000年历史', icon:'🎨', desc:'色彩艳丽，图案抽象神秘，充满原始生命力，每一针都记录着苗族的历史与信仰', tag:'民族刺绣' },
  { id:6, name:'侗绣', origin:'贵州黎平', level:'省级', history:'800年历史', icon:'🦋', desc:'以蓝靛布为底，白线为绣，对比强烈，图案多为几何纹样，简洁大方', tag:'民族刺绣' },
  { id:7, name:'彝绣', origin:'云南大理', level:'省级', history:'1000年历史', icon:'🌈', desc:'配色大胆，多以火焰、太阳为主题，几何与具象图案相结合，充满彝族文化底蕴', tag:'民族刺绣' },
  { id:8, name:'壮锦', origin:'广西南宁', level:'国家级', history:'1000年历史', icon:'🌺', desc:'经纬交织，以棉线为经，以丝绒线为纬，形成独特的织绣风格，图案丰富饱满', tag:'民族织绣' },
]

function HeritagePage() {
  const [activeTag, setActiveTag] = useState('全部')
  const tags = ['全部', '四大名绣', '民族刺绣', '民族织绣']
  const filtered = HERITAGE_LIST.filter(h => activeTag === '全部' || h.tag === activeTag)

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent mb-3">🏮 民族非遗</h2>
        <p className="text-gray-500">传承中华刺绣千年技艺，守护民族文化瑰宝</p>
      </div>

      {/* 顶部横幅 */}
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 rounded-2xl p-8 text-white mb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[['国家级非遗','43项'],['省级非遗','200+项'],['传承人','5000+位']].map(([label, val]) => (
            <div key={label}>
              <div className="text-4xl font-bold mb-1">{val}</div>
              <div className="text-white/80">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 分类 */}
      <div className="flex gap-3 mb-8">
        {tags.map(t => (
          <button key={t} onClick={() => setActiveTag(t)}
            className={`px-5 py-2 rounded-xl font-medium transition-all ${activeTag === t ? 'bg-teal-500 text-white shadow' : 'bg-white border border-gray-200 text-gray-600 hover:border-teal-300'}`}>{t}</button>
        ))}
      </div>

      {/* 非遗列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {filtered.map(h => (
          <div key={h.id} className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden cursor-pointer">
            <div className="flex">
              <div className="w-32 bg-gradient-to-br from-teal-100 to-emerald-100 flex items-center justify-center flex-shrink-0">
                <span className="text-5xl group-hover:scale-110 transition-transform">{h.icon}</span>
              </div>
              <div className="p-6 flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-xl font-bold text-gray-800 group-hover:text-teal-600 transition-colors">{h.name}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ml-2 flex-shrink-0 ${h.level==='国家级'?'bg-red-100 text-red-600':'bg-orange-100 text-orange-600'}`}>{h.level}</span>
                </div>
                <div className="flex gap-4 text-xs text-gray-400 mb-3">
                  <span>📍 {h.origin}</span>
                  <span>📜 {h.history}</span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{h.desc}</p>
                <span className="mt-2 inline-block text-xs bg-teal-50 text-teal-600 px-2 py-1 rounded-full">{h.tag}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 传承人故事 */}
      <div className="bg-white rounded-2xl shadow-md p-8 mb-8">
        <h3 className="text-2xl font-bold mb-6">👤 传承人故事</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name:'陈英华', craft:'苏绣国家级传承人', age:68, story:'从14岁开始学习苏绣，55年针耕不辍，作品被国家博物馆永久收藏' },
            { name:'李秀芳', craft:'苗绣省级传承人', age:52, story:'出生在苗族刺绣世家，第七代传人，致力于将苗绣数字化传承' },
            { name:'张文远', craft:'蜀绣大师', age:61, story:'独创"双面全异绣"技法，正反两面图案颜色各不相同，震惊业界' },
          ].map(p => (
            <div key={p.name} className="bg-teal-50 rounded-xl p-6">
              <div className="w-14 h-14 bg-teal-200 rounded-full flex items-center justify-center text-2xl mb-4">👤</div>
              <h4 className="font-bold text-lg mb-1">{p.name}</h4>
              <p className="text-sm text-teal-600 mb-2">{p.craft}·{p.age}岁</p>
              <p className="text-sm text-gray-600">{p.story}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 体验课程 */}
      <div className="bg-gradient-to-r from-teal-500 to-emerald-600 rounded-2xl p-8 text-white text-center">
        <h3 className="text-2xl font-bold mb-2">🎓 非遗体验课程</h3>
        <p className="text-white/80 mb-5">线上 + 线下体验课，亲手感受千年技艺的温度与力量</p>
        <div className="flex flex-wrap justify-center gap-4">
          <button className="bg-white text-teal-600 font-bold px-8 py-3 rounded-xl hover:scale-105 transition-all shadow-lg">线上课程</button>
          <button className="bg-white/20 text-white font-bold px-8 py-3 rounded-xl hover:bg-white/30 transition-all">线下体验</button>
        </div>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════
// 求职招聘
// ════════════════════════════════════════════════
const JOBS = [
  { id:1, title:'高级绣花设计师', company:'锦绣工艺有限公司', salary:'15-25K', location:'杭州', type:'全职', tag:'急招', exp:'3年以上', edu:'本科', desc:'负责绣花图案设计及制版，熟练使用Wilcom软件' },
  { id:2, title:'绣花制版工程师', company:'东方刺绣集团', salary:'12-18K', location:'苏州', type:'全职', tag:'热招', exp:'2年以上', edu:'大专', desc:'熟练操作制版软件，能独立完成花样制作和修改' },
  { id:3, title:'非遗刺绣传承师', company:'中国非遗保护协会', salary:'8-12K', location:'北京', type:'全职', tag:'官方', exp:'5年以上', edu:'不限', desc:'传统手工刺绣技艺传授，参与非遗项目申报工作' },
  { id:4, title:'绣花机操作技师', company:'百格纺织科技', salary:'6-10K', location:'广州', type:'全职', tag:'培训上岗', exp:'1年以上', edu:'中专', desc:'熟悉多头绣花机操作、日常维护保养及故障排除' },
  { id:5, title:'刺绣内容创作者', company:'绣花发烧友平台', salary:'10-20K', location:'远程', type:'全职', tag:'远程', exp:'1年以上', edu:'不限', desc:'创作刺绣相关短视频、图文内容，具备刺绣基础' },
  { id:6, title:'纺织品研发工程师', company:'恒力集团', salary:'18-30K', location:'苏州', type:'全职', tag:'高薪', exp:'3年以上', edu:'本科', desc:'负责刺绣面料及绣品新材料研发，有专利经验者优先' },
  { id:7, title:'绣花技艺培训讲师', company:'文化艺术学院', salary:'12-16K', location:'成都', type:'全职', tag:'教育', exp:'5年以上', edu:'本科', desc:'承担刺绣专业课程教学，编写培训教材' },
  { id:8, title:'电商运营（刺绣品类）', company:'绣美文化', salary:'8-15K', location:'深圳', type:'全职', tag:'电商', exp:'2年以上', edu:'大专', desc:'负责刺绣商品线上运营，熟悉抖音/淘宝等平台' },
]

function JobsPage() {
  const [activeType, setActiveType] = useState('全部')
  const [search, setSearch] = useState('')
  const types = ['全部', '全职', '远程', '急招', '高薪']
  const filtered = JOBS.filter(j => {
    const matchType = activeType === '全部' || j.type === activeType || j.tag === activeType
    const matchSearch = j.title.includes(search) || j.company.includes(search) || j.location.includes(search)
    return matchType && matchSearch
  })

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent mb-3">💼 求职招聘</h2>
        <p className="text-gray-500">连接绣花行业人才与机会，助力每一位追梦人</p>
      </div>

      {/* 搜索和筛选 */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input type="text" placeholder="搜索职位、公司、城市…" value={search} onChange={e => setSearch(e.target.value)}
          className="flex-1 border border-gray-200 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-violet-400" />
        <div className="flex gap-2">
          {types.map(t => (
            <button key={t} onClick={() => setActiveType(t)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${activeType === t ? 'bg-violet-500 text-white shadow' : 'bg-white border border-gray-200 text-gray-600 hover:border-violet-300'}`}>{t}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 职位列表 */}
        <div className="lg:col-span-2 space-y-4">
          {filtered.map(j => (
            <div key={j.id} className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all p-6 cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-xl font-bold text-gray-800 group-hover:text-violet-600 transition-colors">{j.title}</h4>
                    <span className="text-xs bg-violet-100 text-violet-600 px-2 py-0.5 rounded-full">{j.tag}</span>
                  </div>
                  <p className="text-gray-500">{j.company}</p>
                </div>
                <span className="text-xl font-bold text-violet-600 flex-shrink-0">{j.salary}</span>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-gray-400 mb-3">
                <span>📍 {j.location}</span>
                <span>⏰ {j.type}</span>
                <span>👔 {j.exp}</span>
                <span>🎓 {j.edu}</span>
              </div>
              <p className="text-sm text-gray-500 mb-4">{j.desc}</p>
              <div className="flex gap-3">
                <button className="bg-gradient-to-r from-violet-500 to-purple-500 text-white px-6 py-2 rounded-xl text-sm font-medium hover:shadow-lg transition-all">立即投递</button>
                <button className="border border-violet-200 text-violet-600 px-6 py-2 rounded-xl text-sm font-medium hover:bg-violet-50 transition-all">收藏</button>
              </div>
            </div>
          ))}
        </div>

        {/* 侧边栏 */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="font-bold text-xl mb-4">热门企业</h3>
            <div className="space-y-3">
              {['锦绣工艺','东方刺绣集团','百格纺织','绣美文化','恒力集团'].map((c, i) => (
                <div key={c} className="flex items-center gap-3 cursor-pointer group">
                  <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center font-bold">{c[0]}</div>
                  <div>
                    <p className="font-medium text-sm group-hover:text-violet-600 transition-colors">{c}</p>
                    <p className="text-xs text-gray-400">{[12,8,15,6,20][i]} 个在招职位</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="font-bold text-xl mb-4">技能培训</h3>
            <div className="space-y-3">
              {[
                { name:'绣花制版认证班', price:'¥1,299', students:234 },
                { name:'苏绣基础课程', price:'¥899', students:567 },
                { name:'绣花机操作证书', price:'¥1,599', students:123 },
              ].map(c => (
                <div key={c.name} className="p-3 bg-violet-50 rounded-xl cursor-pointer hover:bg-violet-100 transition-colors">
                  <p className="font-medium text-sm">{c.name}</p>
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>{c.students}人在读</span>
                    <span className="text-violet-600 font-bold">{c.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl p-6 text-white">
            <h3 className="font-bold text-lg mb-2">📝 发布招聘</h3>
            <p className="text-white/80 text-sm mb-4">免费发布职位，触达10万+专业人才</p>
            <button className="bg-white text-violet-600 font-bold px-6 py-2 rounded-xl hover:scale-105 transition-all w-full">免费发布</button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════
// 直播中心
// ════════════════════════════════════════════════
const LIVE_LIST = [
  { id:1, title:'苏绣入门：第一针从这里开始', streamer:'李绣娘', viewers:1234, duration:'2:15:30', status:'直播中', category:'入门教学', icon:'📺' },
  { id:2, title:'十字绣进阶技巧 - 渐变色处理', streamer:'王老师', viewers:892, duration:'1:45:00', status:'直播中', category:'进阶技巧', icon:'📺' },
  { id:3, title:'苗族刺绣历史与文化解读', streamer:'非遗传承人陈英华', viewers:2341, duration:'0:58:22', status:'直播中', category:'非遗文化', icon:'📺' },
  { id:4, title:'Wilcom软件实战制版教程', streamer:'制版大神小张', viewers:678, duration:'3:00:00', status:'直播中', category:'制版教学', icon:'📺' },
  { id:5, title:'绣花机购买避坑指南2026', streamer:'设备达人老李', viewers:1567, duration:'1:20:00', status:'直播中', category:'设备攻略', icon:'📺' },
  { id:6, title:'牡丹花样从设计到完成全流程', streamer:'花样设计师小美', viewers:923, duration:'2:30:00', status:'直播中', category:'图案设计', icon:'📺' },
]

const SCHEDULES = [
  { time:'10:00', title:'苏绣基础课', streamer:'李绣娘', status:'进行中' },
  { time:'14:00', title:'十字绣进阶', streamer:'王老师', status:'进行中' },
  { time:'16:00', title:'非遗文化讲堂', streamer:'陈大师', status:'进行中' },
  { time:'19:00', title:'制版工具评测', streamer:'技术哥', status:'即将开始' },
  { time:'20:30', title:'图案设计分享会', streamer:'设计师小美', status:'即将开始' },
]

function LivePage() {
  const [message, setMessage] = useState('')
  const [chatMessages] = useState([
    { user:'绣娘小张', msg:'老师今天讲的针法太实用了！', time:'10:23' },
    { user:'学徒小李', msg:'请问这个针密度怎么调？', time:'10:24' },
    { user:'刺绣爱好者', msg:'已经学了三遍了，每次都有新收获', time:'10:25' },
    { user:'绣花机厂商', msg:'我们有最新款绣花机，欢迎联系', time:'10:26' },
    { user:'苗绣传人', msg:'感谢平台推广非遗文化！', time:'10:27' },
  ])

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-red-100 text-red-600 px-5 py-2 rounded-full text-sm font-medium mb-4">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>正在直播 · {LIVE_LIST.reduce((s,l) => s+l.viewers,0).toLocaleString()} 人在线
        </div>
        <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">📺 直播中心</h2>
        <p className="text-gray-500">实时互动学习，名师在线教学，随时加入学习</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 主播列表 */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
            {LIVE_LIST.map(l => (
              <div key={l.id} className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden cursor-pointer">
                <div className="aspect-video bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center relative">
                  <span className="text-6xl group-hover:scale-110 transition-transform">📺</span>
                  <div className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>LIVE
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                    👥 {l.viewers.toLocaleString()}
                  </div>
                  <span className="absolute top-3 right-3 bg-purple-600/70 text-white text-xs px-2 py-1 rounded-full">{l.category}</span>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-sm text-gray-800 group-hover:text-purple-600 transition-colors mb-1 line-clamp-1">{l.title}</h4>
                  <p className="text-xs text-gray-500 mb-3">主播：{l.streamer}</p>
                  <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-xl text-sm font-medium hover:shadow-lg transition-all">
                    进入直播间
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 回放区域 */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="font-bold text-xl mb-4">🎬 往期回放</h3>
            <div className="space-y-3">
              {[
                { title:'苏绣完整流程演示（4K画质）', views:'28,543', duration:'3:45:20' },
                { title:'蜀绣大师作品创作全记录', views:'15,234', duration:'2:12:00' },
                { title:'十字绣图案设计思路分享', views:'12,876', duration:'1:38:45' },
                { title:'苗族刺绣传统纹样解析', views:'9,432', duration:'2:05:30' },
              ].map((v, i) => (
                <div key={i} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl hover:bg-purple-50 transition-colors cursor-pointer group">
                  <div className="w-20 h-14 bg-gradient-to-br from-purple-200 to-pink-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">▶</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-800 group-hover:text-purple-600 transition-colors line-clamp-1">{v.title}</p>
                    <div className="flex gap-4 text-xs text-gray-400 mt-1">
                      <span>👁 {v.views}</span>
                      <span>⏱ {v.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧 */}
        <div className="space-y-6">
          {/* 今日排期 */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="font-bold text-xl mb-4">📅 今日直播排期</h3>
            <div className="space-y-3">
              {SCHEDULES.map((s, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <span className="font-bold text-sm w-12 text-gray-800">{s.time}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-800 line-clamp-1">{s.title}</p>
                    <p className="text-xs text-gray-400">{s.streamer}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${s.status==='进行中'?'bg-red-100 text-red-600':'bg-blue-100 text-blue-600'}`}>{s.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 聊天室 */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="font-bold text-xl mb-4">💬 互动聊天室</h3>
            <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
              {chatMessages.map((m, i) => (
                <div key={i} className="text-sm">
                  <span className="font-medium text-purple-600">{m.user}</span>
                  <span className="text-gray-400 text-xs mx-1">{m.time}</span>
                  <p className="text-gray-700">{m.msg}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input type="text" placeholder="发送消息…" value={message} onChange={e => setMessage(e.target.value)}
                className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400" />
              <button className="bg-purple-500 text-white px-4 py-2 rounded-xl text-sm hover:bg-purple-600 transition-colors">发送</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── 购物车页面 ───────────────────────────────────────
function CartPage({ cart, setCart, onNav }: { cart: Array<{ product: typeof PRODUCTS[0]; quantity: number }>; setCart: React.Dispatch<React.SetStateAction<Array<{ product: typeof PRODUCTS[0]; quantity: number }>>>; onNav: (p: string) => void }) {
  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  const updateQuantity = (id: number, delta: number) => {
    setCart(cart.map(item => {
      if (item.product.id === id) {
        const newQty = Math.max(1, item.quantity + delta)
        return { ...item, quantity: newQty }
      }
      return item
    }))
  }

  const removeItem = (id: number) => {
    setCart(cart.filter(item => item.product.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-2">🛒 购物车</h1>
          <p className="text-white/80 text-lg">共 {cart.length} 件商品</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-8">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {cart.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-6xl mb-4">🛍️</p>
              <p className="text-gray-500 text-lg mb-6">购物车是空的</p>
              <button onClick={() => onNav('mall')} className="bg-gradient-to-r from-rose-500 to-amber-500 text-white px-8 py-3 rounded-xl font-medium hover:shadow-lg transition-all">
                去逛商城
              </button>
            </div>
          ) : (
            <>
              {/* 商品列表 */}
              <div className="divide-y divide-gray-100">
                {cart.map(item => (
                  <div key={item.product.id} className="p-6 flex items-center gap-6 hover:bg-gray-50 transition-colors">
                    <div className="w-24 h-24 bg-gradient-to-br from-rose-100 to-amber-100 rounded-xl flex items-center justify-center text-4xl">
                      {item.product.emoji}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800">{item.product.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">{item.product.desc}</p>
                      <p className="text-rose-600 font-bold mt-2">¥{item.product.price}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      {/* 数量调整 */}
                      <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                        <button onClick={() => updateQuantity(item.product.id, -1)} className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-white rounded-md transition-colors">-</button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, 1)} className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-white rounded-md transition-colors">+</button>
                      </div>
                      <p className="text-xl font-bold text-gray-800 w-24 text-right">¥{item.product.price * item.quantity}</p>
                      <button onClick={() => removeItem(item.product.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* 底部汇总 */}
              <div className="bg-gray-50 p-6 border-t border-gray-200">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-lg text-gray-700">商品总额</span>
                  <span className="text-3xl font-bold text-rose-600">¥{total}</span>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => onNav('mall')} className="flex-1 py-4 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-100 transition-colors">
                    继续购物
                  </button>
                  <button onClick={() => onNav('checkout')} className="flex-1 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-bold hover:shadow-lg transition-all">
                    去结算 · ¥{total}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── 支付页面 ─────────────────────────────────────────
function CheckoutPage({ cart, setCart, onNav }: { cart: Array<{ product: typeof PRODUCTS[0]; quantity: number }>; setCart: React.Dispatch<React.SetStateAction<Array<{ product: typeof PRODUCTS[0]; quantity: number }>>>; onNav: (p: string) => void }) {
  const [paymentMethod, setPaymentMethod] = useState<'wechat' | 'alipay'>('wechat')
  const [orderForm, setOrderForm] = useState({ name: '', phone: '', address: '', note: '' })
  const [isProcessing, setIsProcessing] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  const handleSubmit = () => {
    if (!orderForm.name || !orderForm.phone || !orderForm.address) {
      alert('请填写完整的收货信息')
      return
    }
    setIsProcessing(true)
    // 模拟支付处理
    setTimeout(() => {
      setIsProcessing(false)
      setShowSuccess(true)
      setCart([])
    }, 2000)
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">支付成功</h2>
          <p className="text-gray-500 mb-6">订单已提交,我们会尽快为您发货</p>
          <button onClick={() => onNav('home')} className="w-full bg-gradient-to-r from-rose-500 to-amber-500 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all">
            返回首页
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-2">💳 确认订单</h1>
          <p className="text-white/80 text-lg">请确认商品信息和收货地址</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧：订单信息 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 收货信息 */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">📦 收货信息</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">收货人姓名</label>
                  <input type="text" value={orderForm.name} onChange={e => setOrderForm({ ...orderForm, name: e.target.value })} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400" placeholder="请输入姓名" />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">手机号码</label>
                  <input type="tel" value={orderForm.phone} onChange={e => setOrderForm({ ...orderForm, phone: e.target.value })} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400" placeholder="请输入手机号" />
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">详细地址</label>
                <textarea value={orderForm.address} onChange={e => setOrderForm({ ...orderForm, address: e.target.value })} rows={3} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 resize-none" placeholder="省/市/区/街道/门牌号" />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">订单备注（选填）</label>
                <textarea value={orderForm.note} onChange={e => setOrderForm({ ...orderForm, note: e.target.value })} rows={2} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-rose-400 resize-none" placeholder="对订单的额外要求" />
              </div>
            </div>
          </div>

          {/* 商品列表 */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">🛍️ 商品清单</h2>
            <div className="divide-y divide-gray-100">
              {cart.map(item => (
                <div key={item.product.id} className="py-4 flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-rose-100 to-amber-100 rounded-xl flex items-center justify-center text-2xl">
                    {item.product.emoji}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{item.product.name}</p>
                    <p className="text-sm text-gray-500">数量：{item.quantity}</p>
                  </div>
                  <p className="font-bold text-gray-800">¥{item.product.price * item.quantity}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧：支付方式 */}
        <div className="space-y-6">
          {/* 支付方式选择 */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">💳 支付方式</h2>
            <div className="space-y-3">
              <button onClick={() => setPaymentMethod('wechat')} className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all ${paymentMethod === 'wechat' ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}>
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💚</span>
                </div>
                <div className="text-left">
                  <p className="font-bold text-gray-800">微信支付</p>
                  <p className="text-xs text-gray-500">推荐使用</p>
                </div>
                {paymentMethod === 'wechat' && <span className="ml-auto text-green-500">✓</span>}
              </button>

              <button onClick={() => setPaymentMethod('alipay')} className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all ${paymentMethod === 'alipay' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💙</span>
                </div>
                <div className="text-left">
                  <p className="font-bold text-gray-800">支付宝</p>
                  <p className="text-xs text-gray-500">安全快捷</p>
                </div>
                {paymentMethod === 'alipay' && <span className="ml-auto text-blue-500">✓</span>}
              </button>
            </div>
          </div>

          {/* 订单金额 */}
          <div className="bg-gradient-to-br from-rose-500 to-amber-500 rounded-2xl shadow-lg p-6 text-white">
            <p className="text-white/80 mb-1">订单金额</p>
            <p className="text-4xl font-bold mb-4">¥{total}</p>
            <button onClick={handleSubmit} disabled={isProcessing} className="w-full py-4 bg-white text-rose-600 rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              {isProcessing ? '处理中...' : `确认支付 ¥${total}`}
            </button>
            <p className="text-center text-white/70 text-xs mt-3">点击支付即表示同意《用户协议》</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
