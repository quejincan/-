import { useState, useRef } from 'react'

// ─── 图标组件 ───────────────────────────────────────
const Icon = ({ d }: { d: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
)

const ICONS = {
  dashboard: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  shop:      'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z',
  pattern:   'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
  scissors:  'M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z',
  machine:   'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z',
  heritage:  'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
  jobs:      'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  live:      'M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
  user:      'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
  order:     'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01',
  back:      'M10 19l-7-7m0 0l7-7m-7 7h18',
  pages:     'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  payment:   'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z',
  photo:     'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
  link:      'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1',
  check:     'M5 13l4 4L19 7',
  close:     'M6 18L18 6M6 6l12 12',
  save:      'M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4',
  globe:     'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  layout:    'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z',
  bell:      'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
  plus:      'M12 4v16m8-8H4',
  edit:      'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
  trash:     'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16',
  eye:       'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z',
}

// ─── 模拟数据 ───────────────────────────────────────
const ADMIN_PRODUCTS = [
  { id:1, name:'高级绣花线套装(100色)', category:'绣花线', price:299, stock:150, sales:1234, status:'在售' },
  { id:2, name:'苏绣纯棉绣花布', category:'绣花布', price:189, stock:80, sales:876, status:'在售' },
  { id:3, name:'德工精密绣花剪刀', category:'工具', price:159, stock:45, sales:652, status:'在售' },
  { id:4, name:'手工苏绣牡丹作品', category:'成品', price:899, stock:10, sales:88, status:'售罄' },
  { id:5, name:'专业绣花针套装(50根)', category:'工具', price:99, stock:300, sales:2341, status:'在售' },
  { id:6, name:'榉木实木绣绷(30cm)', category:'工具', price:129, stock:65, sales:987, status:'在售' },
]

const ADMIN_ORDERS = [
  { id:'ORD20260323001', customer:'张小梅', product:'高级绣花线套装', amount:299, status:'已付款', date:'2026-03-23 09:10' },
  { id:'ORD20260323002', customer:'李大壮', product:'家用多针绣花机', amount:12999, status:'已发货', date:'2026-03-23 08:45' },
  { id:'ORD20260323003', customer:'王芳芳', product:'苏绣纯棉绣花布×3', amount:567, status:'待处理', date:'2026-03-23 08:20' },
  { id:'ORD20260322001', customer:'赵小虎', product:'德工精密绣花剪刀', amount:159, status:'已完成', date:'2026-03-22 17:30' },
  { id:'ORD20260322002', customer:'孙丽华', product:'绣花图案大全(精装)', amount:259, status:'已完成', date:'2026-03-22 16:15' },
  { id:'ORD20260322003', customer:'陈建国', product:'专业绣花针套装', amount:99, status:'退款中', date:'2026-03-22 14:00' },
]

const ADMIN_PATTERNS = [
  { id:1, name:'牡丹盛开', category:'花卉', downloads:12543, status:'已发布', author:'李设计' },
  { id:2, name:'凤凰展翅', category:'鸟类', downloads:9876, status:'已发布', author:'王创意' },
  { id:3, name:'祥云如意', category:'传统', downloads:11234, status:'已发布', author:'平台原创' },
  { id:4, name:'锦鲤戏水', category:'动物', downloads:8901, status:'审核中', author:'赵画师' },
  { id:5, name:'梅花傲雪', category:'花卉', downloads:6789, status:'已发布', author:'陈绣娘' },
  { id:6, name:'龙凤呈祥', category:'传统', downloads:15678, status:'已发布', author:'平台原创' },
]

const ADMIN_JOBS = [
  { id:1, title:'高级绣花设计师', company:'锦绣工艺有限公司', salary:'15-25K', location:'杭州', status:'招聘中', applicants:18 },
  { id:2, title:'绣花制版工程师', company:'东方刺绣集团', salary:'12-18K', location:'苏州', status:'招聘中', applicants:32 },
  { id:3, title:'非遗刺绣传承师', company:'中国非遗保护协会', salary:'8-12K', location:'北京', status:'招聘中', applicants:9 },
  { id:4, title:'绣花机操作技师', company:'百格纺织科技', salary:'6-10K', location:'广州', status:'已关闭', applicants:55 },
]

const ADMIN_LIVES = [
  { id:1, title:'苏绣入门教学', streamer:'李绣娘', viewers:1234, status:'直播中', duration:'2:15' },
  { id:2, title:'十字绣进阶技巧', streamer:'王老师', viewers:892, status:'直播中', duration:'1:45' },
  { id:3, title:'苗族刺绣历史', streamer:'陈英华', viewers:2341, status:'直播中', duration:'0:58' },
  { id:4, title:'Wilcom软件实战', streamer:'制版大神小张', viewers:678, status:'已结束', duration:'3:00' },
]

const ADMIN_USERS = [
  { id:1, name:'张小梅', email:'zhang@qq.com', role:'普通用户', orders:12, joined:'2025-06-15', status:'正常' },
  { id:2, name:'李绣娘', email:'li@163.com', role:'认证讲师', orders:3, joined:'2025-03-01', status:'正常' },
  { id:3, name:'王大设计', email:'wang@gmail.com', role:'图案作者', orders:7, joined:'2025-09-20', status:'正常' },
  { id:4, name:'测试账号123', email:'test@test.com', role:'普通用户', orders:0, joined:'2026-03-20', status:'封禁' },
]

const ADMIN_HERITAGE = [
  { id:1, name:'苏绣', origin:'江苏苏州', level:'国家级', articles:23, status:'已发布' },
  { id:2, name:'蜀绣', origin:'四川成都', level:'国家级', articles:18, status:'已发布' },
  { id:3, name:'苗绣', origin:'贵州黔东南', level:'国家级', articles:15, status:'已发布' },
  { id:4, name:'彝绣', origin:'云南大理', level:'省级', articles:8, status:'草稿' },
]

// ─── 登录界面 ───────────────────────────────────────
function AdminLogin({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(false)

    // 模拟验证延迟
    setTimeout(() => {
      setLoading(false)
      if (password === '88888888') {
        onLogin()
      } else {
        setError(true)
      }
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-amber-500 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg">
            <span className="text-4xl">🧵</span>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-amber-500 bg-clip-text text-transparent">
            绣花发烧友
          </h1>
          <p className="text-gray-500 text-sm mt-1">管理后台登录</p>
        </div>

        {/* 登录表单 */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">管理密码</label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError(false)
              }}
              placeholder="请输入8位管理密码"
              maxLength={8}
              className={`w-full border-2 rounded-xl px-4 py-3 text-lg tracking-widest text-center focus:outline-none focus:ring-2 focus:ring-rose-400 transition-all ${error ? 'border-red-400 bg-red-50' : 'border-gray-200 focus:border-rose-400'}`}
              autoFocus
            />
            {error && (
              <p className="text-red-500 text-sm text-center flex items-center justify-center gap-1">
                <Icon d={ICONS.close} />
                密码错误，请重试
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || password.length === 0}
            className="w-full py-3.5 bg-gradient-to-r from-pink-500 to-amber-500 text-white rounded-xl font-medium hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:shadow-none"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                登录中...
              </span>
            ) : (
              '登录后台'
            )}
          </button>
        </form>

        {/* 提示信息 */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-start gap-2">
              <span className="text-amber-600 text-lg">💡</span>
              <div className="text-sm text-amber-800">
                <p className="font-medium mb-1">安全提示</p>
                <p className="text-amber-700">请妥善保管管理密码，定期更换以确保系统安全。</p>
              </div>
            </div>
          </div>
        </div>

        {/* 版权信息 */}
        <p className="text-center text-gray-400 text-xs mt-6">
          © 2026 绣花发烧友 · 管理系统
        </p>
      </div>
    </div>
  )
}

// ─── 主组件 ───────────────────────────────────────
export default function Admin({ onBack }: { onBack?: () => void }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [collapsed, setCollapsed] = useState(false)
  const [showAddProductModal, setShowAddProductModal] = useState(false)
  const [showAddPatternModal, setShowAddPatternModal] = useState(false)
  const [showAddCourseModal, setShowAddCourseModal] = useState(false)
  const [showAddMachineModal, setShowAddMachineModal] = useState(false)
  const [showAddHeritageModal, setShowAddHeritageModal] = useState(false)
  const [showAddJobModal, setShowAddJobModal] = useState(false)
  const [showAddLiveModal, setShowAddLiveModal] = useState(false)
  const [products, setProducts] = useState(ADMIN_PRODUCTS)
  const [patterns, setPatterns] = useState(ADMIN_PATTERNS)
  const [showToast, setShowToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  // 显示成功提示
  const showSuccessToast = (message: string) => {
    setShowToast({ message, type: 'success' })
    setTimeout(() => setShowToast(null), 2000)
  }

  // 如果未登录，显示登录界面
  if (!isLoggedIn) {
    return <AdminLogin onLogin={() => setIsLoggedIn(true)} />
  }

  const menu = [
    { id:'overview', label:'数据总览', icon:'dashboard' },
    { id:'orders',   label:'订单管理', icon:'order',   count:3 },
    { id:'products', label:'商城管理', icon:'shop',    count:6 },
    { id:'patterns', label:'图案管理', icon:'pattern', count:152 },
    { id:'embroidery',label:'制版管理',icon:'scissors',count:45 },
    { id:'machines', label:'绣花机管理',icon:'machine', count:12 },
    { id:'heritage', label:'非遗管理', icon:'heritage', count:8 },
    { id:'jobs',     label:'招聘管理', icon:'jobs',    count:4 },
    { id:'live',     label:'直播管理', icon:'live',    count:3 },
    { id:'users',    label:'用户管理', icon:'user',    count:892 },
    { id:'pages',    label:'页面编辑', icon:'pages' },
    { id:'payment',  label:'支付设置', icon:'payment' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* 顶栏 */}
      <header className="bg-white shadow-sm fixed w-full z-50 h-14">
        <div className="flex items-center justify-between px-4 h-full">
          <div className="flex items-center gap-3">
            <button onClick={() => setCollapsed(!collapsed)} className="p-2 hover:bg-gray-100 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <span className="text-lg font-bold bg-gradient-to-r from-pink-600 to-amber-500 bg-clip-text text-transparent">绣花发烧友 · 管理后台</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 hover:bg-gray-100 rounded-lg text-gray-600">
              <Icon d={ICONS.bell} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            {onBack && (
              <button onClick={onBack} className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-amber-500 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:shadow-md transition-all">
                <Icon d={ICONS.back} />
                返回前台
              </button>
            )}
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-amber-500 flex items-center justify-center text-white text-sm font-bold">A</div>
          </div>
        </div>
      </header>

      <div className="flex pt-14 flex-1">
        {/* 侧边栏 */}
        <aside className={`fixed top-14 left-0 h-[calc(100vh-56px)] bg-white shadow-lg overflow-y-auto transition-all duration-300 z-40 ${collapsed ? 'w-16' : 'w-56'}`}>
          <nav className="p-3 space-y-1">
            {menu.map(item => {
              const active = activeTab === item.id
              return (
                <button key={item.id} onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${active ? 'bg-gradient-to-r from-pink-500 to-amber-500 text-white shadow-md' : 'text-gray-600 hover:bg-gray-100'}`}>
                  <span className="flex-shrink-0"><Icon d={ICONS[item.icon as keyof typeof ICONS]} /></span>
                  {!collapsed && <span className="text-sm font-medium flex-1 text-left">{item.label}</span>}
                  {!collapsed && item.count && (
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${active ? 'bg-white/30 text-white' : 'bg-gray-100 text-gray-500'}`}>{item.count}</span>
                  )}
                </button>
              )
            })}
          </nav>
        </aside>

        {/* 主内容 */}
        <main className={`flex-1 p-6 transition-all duration-300 ${collapsed ? 'ml-16' : 'ml-56'}`}>
          {activeTab === 'overview' && <OverviewPanel />}
          {activeTab === 'orders'   && <OrdersPanel />}
          {activeTab === 'products' && <ProductsPanel products={products} setProducts={setProducts} onAddProduct={() => setShowAddProductModal(true)} />}
          {activeTab === 'patterns' && <PatternsPanel patterns={patterns} setPatterns={setPatterns} onAddPattern={() => setShowAddPatternModal(true)} />}
          {activeTab === 'embroidery' && <EmbroideryPanel onAddCourse={() => setShowAddCourseModal(true)} />}
          {activeTab === 'machines' && <MachinesPanel onAddMachine={() => setShowAddMachineModal(true)} />}
          {activeTab === 'heritage' && <HeritagePanel onAddHeritage={() => setShowAddHeritageModal(true)} />}
          {activeTab === 'jobs'     && <JobsPanel onAddJob={() => setShowAddJobModal(true)} />}
          {activeTab === 'live'     && <LivePanel onAddLive={() => setShowAddLiveModal(true)} />}
          {activeTab === 'users'    && <UsersPanel />}
          {activeTab === 'pages'    && <PagesPanel />}
          {activeTab === 'payment'  && <PaymentPanel />}

        {/* 提示弹窗 */}
        {showToast && (
          <div className={`fixed top-24 right-6 z-[100] px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-bounce ${showToast.type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
            {showToast.type === 'success' ? '✓' : '✗'}
            <span className="font-medium">{showToast.message}</span>
          </div>
        )}

        {/* 添加商品弹窗 */}
        {showAddProductModal && (
          <AddProductModal
            onClose={() => setShowAddProductModal(false)}
            onAdd={(product) => {
              setProducts([...products, { ...product, id: Math.max(...products.map(p => p.id)) + 1 }])
              setShowAddProductModal(false)
              showSuccessToast(`${product.name} 已添加成功`)
            }}
          />
        )}

        {/* 添加图案弹窗 */}
        {showAddPatternModal && (
          <AddPatternModal
            onClose={() => setShowAddPatternModal(false)}
            onAdd={(pattern) => {
              setPatterns([...patterns, { ...pattern, id: Math.max(...patterns.map(p => p.id)) + 1, downloads: 0 }])
              setShowAddPatternModal(false)
              showSuccessToast(`${pattern.name} 已上传成功`)
            }}
          />
        )}

        {/* 添加教程弹窗 */}
        {showAddCourseModal && (
          <AddCourseModal
            onClose={() => setShowAddCourseModal(false)}
            onAdd={(course) => {
              showSuccessToast(`${course.title} 已发布成功`)
              setShowAddCourseModal(false)
            }}
          />
        )}

        {/* 添加设备弹窗 */}
        {showAddMachineModal && (
          <AddMachineModal
            onClose={() => setShowAddMachineModal(false)}
            onAdd={(machine) => {
              showSuccessToast(`${machine.name} 已添加成功`)
              setShowAddMachineModal(false)
            }}
          />
        )}

        {/* 添加非遗弹窗 */}
        {showAddHeritageModal && (
          <AddHeritageModal
            onClose={() => setShowAddHeritageModal(false)}
            onAdd={(heritage) => {
              showSuccessToast(`${heritage.name} 已添加成功`)
              setShowAddHeritageModal(false)
            }}
          />
        )}

        {/* 添加职位弹窗 */}
        {showAddJobModal && (
          <AddJobModal
            onClose={() => setShowAddJobModal(false)}
            onAdd={(job) => {
              showSuccessToast(`${job.title} 已发布成功`)
              setShowAddJobModal(false)
            }}
          />
        )}

        {/* 添加直播弹窗 */}
        {showAddLiveModal && (
          <AddLiveModal
            onClose={() => setShowAddLiveModal(false)}
            onAdd={(live) => {
              showSuccessToast(`${live.title} 已创建成功`)
              setShowAddLiveModal(false)
            }}
          />
        )}
        </main>
      </div>
    </div>
  )
}

// ─── 各面板 ───────────────────────────────────────

function OverviewPanel() {
  const stats = [
    { label:'今日销售额', value:'¥28,560', change:'+18.5%', up:true, color:'from-rose-400 to-pink-500' },
    { label:'今日订单', value:'132', change:'+12.3%', up:true, color:'from-purple-400 to-indigo-500' },
    { label:'今日访客', value:'8,421', change:'+7.2%', up:true, color:'from-blue-400 to-cyan-500' },
    { label:'今日新用户', value:'89', change:'-3.1%', up:false, color:'from-amber-400 to-orange-500' },
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">数据总览</h2>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} mb-4 flex items-center justify-center text-white`}>
              <Icon d={[ICONS.order,ICONS.shop,ICONS.eye,ICONS.user][i]} />
            </div>
            <p className="text-gray-500 text-sm">{s.label}</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">{s.value}</p>
            <p className={`text-sm mt-1 font-medium ${s.up ? 'text-green-500' : 'text-red-500'}`}>{s.change} 较昨日</p>
          </div>
        ))}
      </div>

      {/* 快捷操作 */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label:'添加商品', color:'from-rose-500 to-pink-500' },
          { label:'发布图案', color:'from-purple-500 to-indigo-500' },
          { label:'发起直播', color:'from-orange-500 to-amber-500' },
          { label:'发布职位', color:'from-teal-500 to-emerald-500' },
        ].map((b, i) => (
          <button key={i} className={`bg-gradient-to-r ${b.color} text-white p-4 rounded-2xl hover:shadow-lg hover:scale-105 transition-all`}>
            <Icon d={ICONS.plus} />
            <p className="text-sm font-medium mt-1">{b.label}</p>
          </button>
        ))}
      </div>

      {/* 最近订单 */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold text-gray-800">最近订单</h3>
          <span className="text-sm text-rose-500 cursor-pointer hover:underline">查看全部</span>
        </div>
        <AdminTable
          headers={['订单号','客户','商品','金额','状态','时间']}
          rows={ADMIN_ORDERS.slice(0,5).map(o => [
            o.id, o.customer, o.product,
            <span className="text-green-600 font-bold">¥{o.amount}</span>,
            <StatusBadge status={o.status} />,
            o.date
          ])}
        />
      </div>
    </div>
  )
}

function OrdersPanel() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">订单管理</h2>
        <button className="btn-primary">导出订单</button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[['待处理','1','bg-yellow-100 text-yellow-700'],['已付款','3','bg-blue-100 text-blue-700'],['已发货','2','bg-purple-100 text-purple-700'],['已完成','28','bg-green-100 text-green-700']].map(([label,count,cls]) => (
          <div key={label} className="bg-white rounded-xl p-4 shadow-sm text-center">
            <span className={`text-2xl font-bold ${cls.split(' ')[1]}`}>{count}</span>
            <p className="text-sm text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <AdminTable
          headers={['订单号','客户','商品','金额','状态','时间','操作']}
          rows={ADMIN_ORDERS.map(o => [
            <span className="text-xs font-mono">{o.id}</span>,
            o.customer, o.product,
            <span className="text-green-600 font-bold">¥{o.amount}</span>,
            <StatusBadge status={o.status} />,
            o.date,
            <ActionBtns />
          ])}
        />
      </div>
    </div>
  )
}

function ProductsPanel({ products, setProducts, onAddProduct, showToast }: any) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">商城管理</h2>
        <button onClick={onAddProduct} className="btn-primary flex items-center gap-2"><Icon d={ICONS.plus} />添加商品</button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <AdminTable
          headers={['ID','商品名称','分类','价格','库存','销量','状态','操作']}
          rows={products.map(p => [
            p.id, p.name,
            <Tag>{p.category}</Tag>,
            <span className="text-green-600 font-bold">¥{p.price}</span>,
            p.stock,
            p.sales,
            <StatusBadge status={p.status} />,
            <ActionBtns />
          ])}
        />
      </div>
    </div>
  )
}

function PatternsPanel({ patterns, setPatterns, onAddPattern }: any) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">图案管理</h2>
        <button onClick={onAddPattern} className="btn-primary flex items-center gap-2"><Icon d={ICONS.plus} />上传图案</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {patterns.map(p => (
          <div key={p.id} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="h-40 bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center">
              <span className="text-6xl">🎨</span>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-bold text-gray-800">{p.name}</h4>
                <StatusBadge status={p.status} />
              </div>
              <p className="text-sm text-gray-400 mb-1">{p.category} · {p.author}</p>
              <p className="text-sm text-gray-500 mb-4">⬇ {p.downloads.toLocaleString()} 次下载</p>
              <div className="flex gap-2">
                <button className="flex-1 btn-secondary text-sm py-1.5">编辑</button>
                <button className="px-3 py-1.5 bg-red-100 text-red-600 rounded-lg text-sm hover:bg-red-200 transition-colors"><Icon d={ICONS.trash} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function EmbroideryPanel({ onAddCourse }: { onAddCourse: () => void }) {
  const courses = [
    { id:1, title:'绣花制版零基础入门', views:12345, level:'入门', status:'已发布' },
    { id:2, title:'Wilcom软件全解析', views:8765, level:'中级', status:'已发布' },
    { id:3, title:'数字化图案制版技巧', views:6543, level:'中级', status:'已发布' },
    { id:4, title:'复杂花样填充密度设置', views:4321, level:'高级', status:'草稿' },
    { id:5, title:'立体绣制版高级技法', views:0, level:'高级', status:'草稿' },
  ]
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">制版管理</h2>
        <button onClick={onAddCourse} className="btn-primary flex items-center gap-2"><Icon d={ICONS.plus} />发布教程</button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <AdminTable
          headers={['ID','教程标题','难度','浏览量','状态','操作']}
          rows={courses.map(c => [
            c.id, c.title,
            <Tag color={c.level==='入门'?'green':c.level==='中级'?'amber':'red'}>{c.level}</Tag>,
            c.views.toLocaleString(),
            <StatusBadge status={c.status} />,
            <ActionBtns />
          ])}
        />
      </div>
    </div>
  )
}

function MachinesPanel({ onAddMachine }: { onAddMachine: () => void }) {
  const machines = [
    { id:1, name:'百可 PE800', type:'家用', price:4999, stock:12, status:'在售' },
    { id:2, name:'兄弟 SE700', type:'家用', price:2999, stock:8, status:'在售' },
    { id:3, name:'百可 PR1055X', type:'商用', price:29999, stock:3, status:'在售' },
    { id:4, name:'田島 TMFX-C', type:'工业', price:158000, stock:1, status:'预订中' },
  ]
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">绣花机管理</h2>
        <button onClick={onAddMachine} className="btn-primary flex items-center gap-2"><Icon d={ICONS.plus} />添加设备</button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <AdminTable
          headers={['ID','设备名称','类型','价格','库存','状态','操作']}
          rows={machines.map(m => [
            m.id, m.name,
            <Tag color="blue">{m.type}</Tag>,
            <span className="text-green-600 font-bold">¥{m.price.toLocaleString()}</span>,
            m.stock,
            <StatusBadge status={m.status} />,
            <ActionBtns />
          ])}
        />
      </div>
    </div>
  )
}

function HeritagePanel({ onAddHeritage }: { onAddHeritage: () => void }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">非遗管理</h2>
        <button onClick={onAddHeritage} className="btn-primary flex items-center gap-2"><Icon d={ICONS.plus} />添加非遗项目</button>
      </div>
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <AdminTable
          headers={['ID','名称','产地','级别','文章数','状态','操作']}
          rows={ADMIN_HERITAGE.map(h => [
            h.id, h.name, h.origin,
            <Tag color={h.level==='国家级'?'red':'orange'}>{h.level}</Tag>,
            h.articles,
            <StatusBadge status={h.status} />,
            <ActionBtns />
          ])}
        />
      </div>
    </div>
  )
}

function JobsPanel({ onAddJob }: { onAddJob: () => void }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">招聘管理</h2>
        <button onClick={onAddJob} className="btn-primary flex items-center gap-2"><Icon d={ICONS.plus} />发布职位</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ADMIN_JOBS.map(j => (
          <div key={j.id} className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-bold text-lg text-gray-800">{j.title}</h4>
                <p className="text-gray-500 text-sm">{j.company}</p>
              </div>
              <StatusBadge status={j.status} />
            </div>
            <div className="flex gap-4 text-sm text-gray-400 mb-4">
              <span>💰 {j.salary}</span>
              <span>📍 {j.location}</span>
              <span>👤 {j.applicants} 投递</span>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 btn-secondary text-sm py-2">编辑</button>
              <button className="px-3 py-2 bg-red-100 text-red-600 rounded-lg text-sm hover:bg-red-200 transition-colors"><Icon d={ICONS.trash} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function LivePanel({ onAddLive }: { onAddLive: () => void }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">直播管理</h2>
        <button onClick={onAddLive} className="btn-primary flex items-center gap-2"><Icon d={ICONS.plus} />创建直播</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {ADMIN_LIVES.map(l => (
          <div key={l.id} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="h-36 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center relative">
              <span className="text-5xl">📺</span>
              {l.status === '直播中' && (
                <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>LIVE
                </span>
              )}
              <span className="absolute bottom-3 right-3 bg-black/40 text-white text-xs px-2 py-0.5 rounded-full">👥 {l.viewers.toLocaleString()}</span>
            </div>
            <div className="p-4">
              <h4 className="font-bold text-sm text-gray-800 mb-1 line-clamp-1">{l.title}</h4>
              <p className="text-xs text-gray-400 mb-1">{l.streamer}</p>
              <p className="text-xs text-gray-400 mb-3">时长 {l.duration}</p>
              <div className="flex gap-2">
                <button className="flex-1 btn-secondary text-xs py-1.5">编辑</button>
                <button className="px-2 py-1.5 bg-red-100 text-red-600 rounded-lg text-xs hover:bg-red-200 transition-colors"><Icon d={ICONS.trash} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function UsersPanel() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">用户管理</h2>
        <div className="flex items-center gap-3">
          <input type="text" placeholder="搜索用户…" className="border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400" />
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <AdminTable
          headers={['ID','用户名','邮箱','角色','订单数','注册时间','状态','操作']}
          rows={ADMIN_USERS.map(u => [
            u.id, u.name, u.email,
            <Tag color={u.role.includes('讲师')?'purple':u.role.includes('作者')?'amber':'default'}>{u.role}</Tag>,
            u.orders, u.joined,
            <StatusBadge status={u.status} />,
            <ActionBtns />
          ])}
        />
      </div>
    </div>
  )
}

// ─── 页面编辑面板 ─────────────────────────────────

// ---- 初始数据 ----
const INIT_HOME_BANNERS = [
  { id:1, title:'传承千年刺绣技艺', subtitle:'连接每一位绣花发烧友', btnText:'探索精彩', btnLink:'/mall', bgColor:'from-rose-400 via-pink-500 to-amber-500', active:true },
  { id:2, title:'非遗手艺 匠心传承', subtitle:'苏绣·蜀绣·苗绣·彝绣', btnText:'了解非遗', btnLink:'/heritage', bgColor:'from-purple-500 via-violet-500 to-pink-500', active:false },
  { id:3, title:'直播教学 实时互动', subtitle:'顶级大师现场指导', btnText:'进入直播', btnLink:'/live', bgColor:'from-amber-400 via-orange-500 to-rose-500', active:true },
]

const INIT_SECTIONS = [
  { id:'mall',     name:'绣花商城', icon:'🛍️', heading:'精品绣花商城', desc:'优质绣花材料与成品', btnText:'进入商城', visible:true },
  { id:'design',   name:'绣花制版', icon:'✏️', heading:'专业绣花制版', desc:'视频教程与软件工具', btnText:'学习制版', visible:true },
  { id:'machine',  name:'绣花机',   icon:'⚙️', heading:'绣花机大全',   desc:'家用商用工业全品类', btnText:'选购机器', visible:true },
  { id:'pattern',  name:'图案设计', icon:'🎨', heading:'海量图案库',   desc:'免费下载专业图案',   btnText:'下载图案', visible:true },
  { id:'heritage', name:'民族非遗', icon:'🏮', heading:'非遗文化传承', desc:'探索千年刺绣技艺',   btnText:'探索非遗', visible:true },
  { id:'jobs',     name:'求职招聘', icon:'💼', heading:'绣花行业招聘', desc:'连接企业与人才',     btnText:'找工作',   visible:true },
]

const INIT_SEO = {
  title:'绣花发烧友 - 刺绣爱好者社区',
  keywords:'绣花,刺绣,苏绣,蜀绣,苗绣,绣花机,绣花图案',
  description:'绣花发烧友是专业的刺绣爱好者聚集地，提供绣花教程、图案设计、绣花机选购和非遗文化传承服务。',
  ogImage:'https://embroidery-fans.com/og.jpg',
}

const INIT_FOOTER = {
  slogan:'传承匠心 · 绣出精彩',
  copyright:'© 2026 绣花发烧友',
  icp:'粤ICP备2026XXXXXX号',
  tel:'400-888-9999',
  email:'contact@embroidery-fans.com',
  weibo:'绣花发烧友官方',
  wechat:'EmbroideryFans',
}

const INIT_NOTICE = {
  show: true,
  text: '🎉 第三届全国绣花大赛正式开赛，截止 4 月 30 日，奖金池 50 万！',
  link: '/heritage',
  color: 'from-rose-500 to-amber-500',
}

// ---- 通用输入组件 ----
function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      {children}
    </div>
  )
}
function Input({ value, onChange, placeholder = '', className = '' }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string }) {
  return <input type="text" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className={`w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white ${className}`} />
}
function Textarea({ value, onChange, rows = 3, placeholder = '' }: { value: string; onChange: (v: string) => void; rows?: number; placeholder?: string }) {
  return <textarea rows={rows} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white resize-none" />
}

// ---- 弹窗 ----
function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[200] flex items-center justify-center p-4" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h3 className="text-lg font-bold text-gray-800">{title}</h3>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"><Icon d={ICONS.close} /></button>
        </div>
        <div className="overflow-y-auto p-6 flex-1 space-y-5">{children}</div>
      </div>
    </div>
  )
}

// ---- 保存提示 ----
function SaveToast({ show }: { show: boolean }) {
  if (!show) return null
  return (
    <div className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-2 z-[300] animate-bounce">
      <Icon d={ICONS.check} />
      <span className="text-sm font-medium">已保存</span>
    </div>
  )
}

// ---- 页面编辑主面板 ----
function PagesPanel() {
  const [tab, setTab] = useState<'home'|'sections'|'notice'|'seo'|'footer'>('home')

  const tabs = [
    { id:'home',     label:'首页 Banner',   icon:ICONS.photo },
    { id:'sections', label:'板块卡片',       icon:ICONS.layout },
    { id:'notice',   label:'顶部公告',       icon:ICONS.bell },
    { id:'seo',      label:'SEO 设置',       icon:ICONS.globe },
    { id:'footer',   label:'页脚信息',       icon:ICONS.pages },
  ] as const

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">页面编辑</h2>
        <span className="text-sm text-gray-400">修改后点击「保存」即时生效</span>
      </div>

      {/* 二级 Tab */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id as typeof tab)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${tab === t.id ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100'}`}>
            <Icon d={t.icon} />{t.label}
          </button>
        ))}
      </div>

      {tab === 'home'     && <BannersEditor />}
      {tab === 'sections' && <SectionsEditor />}
      {tab === 'notice'   && <NoticeEditor />}
      {tab === 'seo'      && <SeoEditor />}
      {tab === 'footer'   && <FooterEditor />}
    </div>
  )
}

// ---- Banner 编辑 ----
function BannersEditor() {
  const [banners, setBanners] = useState(INIT_HOME_BANNERS)
  const [editing, setEditing] = useState<typeof INIT_HOME_BANNERS[0] | null>(null)
  const [saved, setSaved] = useState(false)

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000) }
  const remove = (id: number) => setBanners(b => b.filter(x => x.id !== id))
  const toggleActive = (id: number) => setBanners(b => b.map(x => x.id === id ? { ...x, active: !x.active } : x))
  const addNew = () => setEditing({ id: Date.now(), title:'新 Banner 标题', subtitle:'副标题', btnText:'点击查看', btnLink:'/mall', bgColor:'from-rose-400 to-amber-500', active:true })

  const saveEdit = () => {
    if (!editing) return
    setBanners(b => b.some(x => x.id === editing.id) ? b.map(x => x.id === editing.id ? editing : x) : [...b, editing])
    setEditing(null)
    save()
  }

  const GRADIENTS = [
    'from-rose-400 via-pink-500 to-amber-500',
    'from-purple-500 via-violet-500 to-pink-500',
    'from-amber-400 via-orange-500 to-rose-500',
    'from-blue-500 via-cyan-500 to-teal-500',
    'from-green-400 via-emerald-500 to-teal-500',
    'from-indigo-500 via-purple-500 to-pink-500',
  ]

  return (
    <div className="space-y-4">
      <SaveToast show={saved} />

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">管理首页轮播 Banner，可添加/编辑/删除，开关控制显示</p>
        <div className="flex gap-2">
          <button onClick={addNew} className="btn-primary flex items-center gap-2 text-sm"><Icon d={ICONS.plus} />新增 Banner</button>
          <button onClick={save} className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-600 transition-colors"><Icon d={ICONS.save} />保存</button>
        </div>
      </div>

      <div className="space-y-4">
        {banners.map((b, idx) => (
          <div key={b.id} className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 hover:border-rose-200 transition-colors">
            <div className={`h-24 bg-gradient-to-r ${b.bgColor} flex flex-col items-center justify-center text-white px-8`}>
              <p className="text-xl font-bold">{b.title}</p>
              <p className="text-sm opacity-80">{b.subtitle}</p>
            </div>
            <div className="p-4 flex items-center gap-4">
              <span className="text-sm text-gray-400 w-6 text-center font-mono">{idx + 1}</span>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 text-sm truncate">{b.title}</p>
                <p className="text-xs text-gray-400">按钮：{b.btnText} → {b.btnLink}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => toggleActive(b.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${b.active ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                  {b.active ? '显示中' : '已隐藏'}
                </button>
                <button onClick={() => setEditing({ ...b })} className="p-2 hover:bg-blue-100 rounded-lg text-blue-600 transition-colors"><Icon d={ICONS.edit} /></button>
                <button onClick={() => remove(b.id)} className="p-2 hover:bg-red-100 rounded-lg text-red-500 transition-colors"><Icon d={ICONS.trash} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 编辑弹窗 */}
      {editing && (
        <Modal title={`编辑 Banner`} onClose={() => setEditing(null)}>
          <FormField label="主标题">
            <Input value={editing.title} onChange={v => setEditing({ ...editing, title: v })} placeholder="输入主标题" />
          </FormField>
          <FormField label="副标题">
            <Input value={editing.subtitle} onChange={v => setEditing({ ...editing, subtitle: v })} placeholder="输入副标题" />
          </FormField>
          <FormField label="按钮文字">
            <Input value={editing.btnText} onChange={v => setEditing({ ...editing, btnText: v })} placeholder="按钮文字" />
          </FormField>
          <FormField label="按钮链接">
            <Input value={editing.btnLink} onChange={v => setEditing({ ...editing, btnLink: v })} placeholder="/mall" />
          </FormField>
          <FormField label="背景渐变色">
            <div className="grid grid-cols-3 gap-2">
              {GRADIENTS.map(g => (
                <button key={g} onClick={() => setEditing({ ...editing, bgColor: g })}
                  className={`h-12 rounded-xl bg-gradient-to-r ${g} transition-all ${editing.bgColor === g ? 'ring-2 ring-offset-2 ring-rose-500 scale-105' : 'hover:scale-105'}`} />
              ))}
            </div>
          </FormField>
          <FormField label="显示状态">
            <div className="flex gap-3">
              {[true, false].map(v => (
                <button key={String(v)} onClick={() => setEditing({ ...editing, active: v })}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium border transition-colors ${editing.active === v ? 'bg-rose-500 text-white border-rose-500' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                  {v ? '显示' : '隐藏'}
                </button>
              ))}
            </div>
          </FormField>
          <div className="pt-2 border-t flex gap-3">
            <button onClick={() => setEditing(null)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors">取消</button>
            <button onClick={saveEdit} className="flex-1 py-2.5 bg-gradient-to-r from-rose-500 to-amber-500 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all">保存</button>
          </div>
        </Modal>
      )}
    </div>
  )
}

// ---- 板块卡片编辑 ----
function SectionsEditor() {
  const [sections, setSections] = useState(INIT_SECTIONS)
  const [editing, setEditing] = useState<typeof INIT_SECTIONS[0] | null>(null)
  const [saved, setSaved] = useState(false)

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000) }
  const toggleVisible = (id: string) => setSections(s => s.map(x => x.id === id ? { ...x, visible: !x.visible } : x))

  const saveEdit = () => {
    if (!editing) return
    setSections(s => s.map(x => x.id === editing.id ? editing : x))
    setEditing(null)
    save()
  }

  const ICONS_LIST = ['🛍️','✏️','⚙️','🎨','🏮','💼','📺','🧵','🌸','🦋','🐉','🌿']

  return (
    <div className="space-y-4">
      <SaveToast show={saved} />
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">编辑首页六大板块卡片的标题、描述和按钮文案</p>
        <button onClick={save} className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-600 transition-colors"><Icon d={ICONS.save} />保存</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sections.map(s => (
          <div key={s.id} className={`bg-white rounded-2xl shadow-sm border transition-all hover:shadow-md ${s.visible ? 'border-gray-100' : 'border-gray-200 opacity-60'}`}>
            <div className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{s.icon}</span>
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{s.name}</p>
                    <p className="text-xs text-gray-400">/{s.id}</p>
                  </div>
                </div>
                <button onClick={() => toggleVisible(s.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors ${s.visible ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {s.visible ? '显示' : '隐藏'}
                </button>
              </div>
              <p className="text-sm font-medium text-gray-700 mb-1">{s.heading}</p>
              <p className="text-xs text-gray-400 mb-4 line-clamp-2">{s.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs bg-rose-50 text-rose-600 px-2.5 py-1 rounded-full">{s.btnText}</span>
                <button onClick={() => setEditing({ ...s })} className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-800 font-medium">
                  <Icon d={ICONS.edit} />编辑
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <Modal title={`编辑板块 · ${editing.name}`} onClose={() => setEditing(null)}>
          <FormField label="板块图标（Emoji）">
            <div className="flex flex-wrap gap-2 mb-2">
              {ICONS_LIST.map(ic => (
                <button key={ic} onClick={() => setEditing({ ...editing, icon: ic })}
                  className={`w-10 h-10 text-xl rounded-xl border-2 transition-all ${editing.icon === ic ? 'border-rose-400 bg-rose-50 scale-110' : 'border-transparent hover:border-gray-200 bg-gray-50'}`}>{ic}</button>
              ))}
            </div>
            <Input value={editing.icon} onChange={v => setEditing({ ...editing, icon: v })} placeholder="或直接输入 Emoji" />
          </FormField>
          <FormField label="卡片大标题">
            <Input value={editing.heading} onChange={v => setEditing({ ...editing, heading: v })} />
          </FormField>
          <FormField label="描述文案">
            <Textarea value={editing.desc} onChange={v => setEditing({ ...editing, desc: v })} rows={2} />
          </FormField>
          <FormField label="按钮文字">
            <Input value={editing.btnText} onChange={v => setEditing({ ...editing, btnText: v })} />
          </FormField>
          <FormField label="显示状态">
            <div className="flex gap-3">
              {[true, false].map(v => (
                <button key={String(v)} onClick={() => setEditing({ ...editing, visible: v })}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium border transition-colors ${editing.visible === v ? 'bg-rose-500 text-white border-rose-500' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                  {v ? '显示' : '隐藏'}
                </button>
              ))}
            </div>
          </FormField>
          <div className="pt-2 border-t flex gap-3">
            <button onClick={() => setEditing(null)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors">取消</button>
            <button onClick={saveEdit} className="flex-1 py-2.5 bg-gradient-to-r from-rose-500 to-amber-500 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all">保存</button>
          </div>
        </Modal>
      )}
    </div>
  )
}

// ---- 顶部公告编辑 ----
function NoticeEditor() {
  const [notice, setNotice] = useState(INIT_NOTICE)
  const [saved, setSaved] = useState(false)
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000) }

  const COLORS = [
    'from-rose-500 to-amber-500',
    'from-purple-500 to-indigo-500',
    'from-blue-500 to-cyan-500',
    'from-green-500 to-teal-500',
    'from-orange-500 to-red-500',
  ]

  return (
    <div className="space-y-5">
      <SaveToast show={saved} />
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">控制网站顶部的滚动公告栏</p>
        <button onClick={save} className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-600 transition-colors"><Icon d={ICONS.save} />保存</button>
      </div>

      {/* 预览 */}
      <div className={`rounded-xl overflow-hidden h-10 bg-gradient-to-r ${notice.color} flex items-center justify-center`}>
        {notice.show
          ? <p className="text-white text-sm">{notice.text}</p>
          : <p className="text-white/60 text-sm">（公告已关闭）</p>
        }
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 space-y-5">
        <FormField label="公告开关">
          <div className="flex gap-3">
            {[true, false].map(v => (
              <button key={String(v)} onClick={() => setNotice({ ...notice, show: v })}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition-colors ${notice.show === v ? 'bg-rose-500 text-white border-rose-500' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                {v ? '显示公告' : '关闭公告'}
              </button>
            ))}
          </div>
        </FormField>
        <FormField label="公告文本">
          <Textarea value={notice.text} onChange={v => setNotice({ ...notice, text: v })} rows={2} placeholder="输入公告内容，支持 Emoji 🎉" />
        </FormField>
        <FormField label="点击跳转链接">
          <Input value={notice.link} onChange={v => setNotice({ ...notice, link: v })} placeholder="/heritage" />
        </FormField>
        <FormField label="背景颜色">
          <div className="flex gap-2">
            {COLORS.map(c => (
              <button key={c} onClick={() => setNotice({ ...notice, color: c })}
                className={`flex-1 h-9 rounded-xl bg-gradient-to-r ${c} transition-all ${notice.color === c ? 'ring-2 ring-offset-2 ring-rose-500 scale-105' : 'hover:scale-105'}`} />
            ))}
          </div>
        </FormField>
      </div>
    </div>
  )
}

// ---- SEO 编辑 ----
function SeoEditor() {
  const [seo, setSeo] = useState(INIT_SEO)
  const [saved, setSaved] = useState(false)
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000) }
  const titleLen = seo.title.length
  const descLen = seo.description.length

  return (
    <div className="space-y-5">
      <SaveToast show={saved} />
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">优化搜索引擎收录，提升网站曝光量</p>
        <button onClick={save} className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-600 transition-colors"><Icon d={ICONS.save} />保存</button>
      </div>

      {/* Google 预览 */}
      <div className="bg-white rounded-2xl shadow-sm p-5 border border-gray-100">
        <p className="text-xs text-gray-400 mb-3 font-medium">🔍 Google 搜索预览</p>
        <p className="text-blue-700 text-lg font-medium hover:underline cursor-pointer truncate">{seo.title || '网站标题'}</p>
        <p className="text-green-700 text-sm">https://embroidery-fans.com/</p>
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">{seo.description || '网站描述'}</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 space-y-5">
        <FormField label={`页面标题（${titleLen}/60 字）`}>
          <Input value={seo.title} onChange={v => setSeo({ ...seo, title: v })} placeholder="网站标题，建议 30-60 字" className={titleLen > 60 ? 'ring-2 ring-red-400' : ''} />
          {titleLen > 60 && <p className="text-xs text-red-500 mt-1">标题过长，建议不超过 60 字</p>}
        </FormField>
        <FormField label="关键词（逗号分隔）">
          <Input value={seo.keywords} onChange={v => setSeo({ ...seo, keywords: v })} placeholder="绣花,刺绣,苏绣,绣花机…" />
          <div className="flex flex-wrap gap-1.5 mt-2">
            {seo.keywords.split(',').filter(Boolean).map(k => (
              <span key={k} className="bg-rose-50 text-rose-600 text-xs px-2.5 py-1 rounded-full">{k.trim()}</span>
            ))}
          </div>
        </FormField>
        <FormField label={`页面描述（${descLen}/160 字）`}>
          <Textarea value={seo.description} onChange={v => setSeo({ ...seo, description: v })} rows={3} placeholder="描述网站内容，建议 80-160 字" />
          {descLen > 160 && <p className="text-xs text-red-500 mt-1">描述过长，建议不超过 160 字</p>}
        </FormField>
        <FormField label="分享图片 URL（OG Image）">
          <Input value={seo.ogImage} onChange={v => setSeo({ ...seo, ogImage: v })} placeholder="https://..." />
          <p className="text-xs text-gray-400 mt-1">建议尺寸 1200×630，用于微信、微博分享时的封面图</p>
        </FormField>
      </div>
    </div>
  )
}

// ---- 页脚编辑 ----
function FooterEditor() {
  const [footer, setFooter] = useState(INIT_FOOTER)
  const [saved, setSaved] = useState(false)
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000) }

  return (
    <div className="space-y-5">
      <SaveToast show={saved} />
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">编辑网站底部显示信息</p>
        <button onClick={save} className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-600 transition-colors"><Icon d={ICONS.save} />保存</button>
      </div>

      {/* 预览 */}
      <div className="rounded-2xl bg-gray-900 text-white p-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 bg-gradient-to-r from-rose-500 to-amber-500 rounded-lg flex items-center justify-center text-sm">🧵</div>
          <div>
            <p className="font-bold text-sm">绣花发烧友</p>
            <p className="text-gray-400 text-xs">{footer.slogan}</p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-4 pt-4 flex flex-wrap gap-4 text-xs text-gray-400">
          <span>📞 {footer.tel}</span>
          <span>✉️ {footer.email}</span>
          <span>微博：{footer.weibo}</span>
          <span>微信：{footer.wechat}</span>
        </div>
        <p className="text-xs text-gray-500 mt-3">{footer.copyright} · {footer.icp}</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        <FormField label="品牌口号">
          <Input value={footer.slogan} onChange={v => setFooter({ ...footer, slogan: v })} />
        </FormField>
        <FormField label="版权声明">
          <Input value={footer.copyright} onChange={v => setFooter({ ...footer, copyright: v })} />
        </FormField>
        <FormField label="ICP 备案号">
          <Input value={footer.icp} onChange={v => setFooter({ ...footer, icp: v })} placeholder="粤ICP备XXXXXXXX号" />
        </FormField>
        <FormField label="客服电话">
          <Input value={footer.tel} onChange={v => setFooter({ ...footer, tel: v })} placeholder="400-888-9999" />
        </FormField>
        <FormField label="联系邮箱">
          <Input value={footer.email} onChange={v => setFooter({ ...footer, email: v })} placeholder="contact@example.com" />
        </FormField>
        <FormField label="官方微博">
          <Input value={footer.weibo} onChange={v => setFooter({ ...footer, weibo: v })} />
        </FormField>
        <FormField label="官方微信公众号">
          <Input value={footer.wechat} onChange={v => setFooter({ ...footer, wechat: v })} />
        </FormField>
      </div>
    </div>
  )
}

// ---- 支付设置 ----
function PaymentPanel() {
  const [config, setConfig] = useState({
    wechat: { appId: 'wx1234567890abcdef', mchId: '1234567890', apiKey: 'your_api_key_here', notifyUrl: 'https://embroidery-fans.com/api/wechat/notify' },
    alipay: { appId: '2021000000000000', privateKey: 'your_private_key_here', publicKey: 'your_public_key_here', notifyUrl: 'https://embroidery-fans.com/api/alipay/notify' },
    wechatEnabled: true,
    alipayEnabled: true,
    autoConfirmOrder: false,
    autoShip: false,
    freeShippingAmount: 99,
  })
  const [saved, setSaved] = useState(false)
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000) }

  return (
    <div className="space-y-6">
      <SaveToast show={saved} />
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">配置微信支付和支付宝参数,开启/关闭支付通道</p>
        <button onClick={save} className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-600 transition-colors"><Icon d={ICONS.save} />保存</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 微信支付配置 */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <span className="text-xl">💚</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-800">微信支付</h3>
                <p className="text-xs text-gray-400">WeChat Pay</p>
              </div>
            </div>
            <button onClick={() => setConfig({ ...config, wechatEnabled: !config.wechatEnabled })}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${config.wechatEnabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
              {config.wechatEnabled ? '已启用' : '已关闭'}
            </button>
          </div>

          <div className="space-y-4">
            <FormField label="应用ID（AppID）">
              <Input value={config.wechat.appId} onChange={v => setConfig({ ...config, wechat: { ...config.wechat, appId: v } })} placeholder="wx..." />
            </FormField>
            <FormField label="商户号（MchID）">
              <Input value={config.wechat.mchId} onChange={v => setConfig({ ...config, wechat: { ...config.wechat, mchId: v } })} placeholder="1234567890" />
            </FormField>
            <FormField label="API密钥（Key）">
              <Input value={config.wechat.apiKey} onChange={v => setConfig({ ...config, wechat: { ...config.wechat, apiKey: v } })} type="password" placeholder="32位API密钥" />
            </FormField>
            <FormField label="异步通知URL">
              <Input value={config.wechat.notifyUrl} onChange={v => setConfig({ ...config, wechat: { ...config.wechat, notifyUrl: v } })} placeholder="https://..." />
            </FormField>
          </div>
        </div>

        {/* 支付宝配置 */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-xl">💙</span>
              </div>
              <div>
                <h3 className="font-bold text-gray-800">支付宝</h3>
                <p className="text-xs text-gray-400">Alipay</p>
              </div>
            </div>
            <button onClick={() => setConfig({ ...config, alipayEnabled: !config.alipayEnabled })}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${config.alipayEnabled ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'}`}>
              {config.alipayEnabled ? '已启用' : '已关闭'}
            </button>
          </div>

          <div className="space-y-4">
            <FormField label="应用ID（AppID）">
              <Input value={config.alipay.appId} onChange={v => setConfig({ ...config, alipay: { ...config.alipay, appId: v } })} placeholder="2021..." />
            </FormField>
            <FormField label="应用私钥（PrivateKey）">
              <Input value={config.alipay.privateKey} onChange={v => setConfig({ ...config, alipay: { ...config.alipay, privateKey: v } })} type="password" placeholder="RSA私钥" />
            </FormField>
            <FormField label="支付宝公钥（PublicKey）">
              <Input value={config.alipay.publicKey} onChange={v => setConfig({ ...config, alipay: { ...config.alipay, publicKey: v } })} placeholder="支付宝公钥" />
            </FormField>
            <FormField label="异步通知URL">
              <Input value={config.alipay.notifyUrl} onChange={v => setConfig({ ...config, alipay: { ...config.alipay, notifyUrl: v } })} placeholder="https://..." />
            </FormField>
          </div>
        </div>
      </div>

      {/* 订单设置 */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h3 className="font-bold text-gray-800 mb-6">📋 订单处理设置</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FormField label="自动确认订单">
            <div className="flex gap-3">
              {[true, false].map(v => (
                <button key={String(v)} onClick={() => setConfig({ ...config, autoConfirmOrder: v })}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition-colors ${config.autoConfirmOrder === v ? 'bg-rose-500 text-white border-rose-500' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                  {v ? '开启' : '关闭'}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-1">支付成功后自动确认订单</p>
          </FormField>

          <FormField label="自动发货">
            <div className="flex gap-3">
              {[true, false].map(v => (
                <button key={String(v)} onClick={() => setConfig({ ...config, autoShip: v })}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition-colors ${config.autoShip === v ? 'bg-rose-500 text-white border-rose-500' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                  {v ? '开启' : '关闭'}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-1">虚拟商品自动发货</p>
          </FormField>

          <FormField label="免运费金额">
            <Input value={String(config.freeShippingAmount)} onChange={v => setConfig({ ...config, freeShippingAmount: Number(v) || 0 })} type="number" placeholder="99" />
            <p className="text-xs text-gray-400 mt-1">满额免运费,0表示不免运费</p>
          </FormField>
        </div>
      </div>

      {/* 配置说明 */}
      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
        <h4 className="font-bold text-blue-800 mb-2">📌 配置说明</h4>
        <ul className="text-sm text-blue-700 space-y-1.5 list-disc list-inside">
          <li>微信支付参数请在 <a href="https://pay.weixin.qq.com" target="_blank" className="underline">微信支付商户平台</a> 获取</li>
          <li>支付宝参数请在 <a href="https://open.alipay.com" target="_blank" className="underline">支付宝开放平台</a> 获取</li>
          <li>异步通知URL必须为公网可访问的HTTPS地址</li>
          <li>配置完成后请先使用小额订单测试支付流程</li>
          <li>生产环境请妥善保管API密钥,避免泄露</li>
        </ul>
      </div>
    </div>
  )
}

// ─── 共用组件 ───────────────────────────────────────

function AdminTable({ headers, rows }: { headers: string[]; rows: any[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100">
            {headers.map(h => <th key={h} className="text-left py-3 px-4 text-gray-500 font-medium">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
              {row.map((cell, j) => <td key={j} className="py-3.5 px-4 text-gray-700">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    '在售': 'bg-green-100 text-green-700',
    '已发布': 'bg-green-100 text-green-700',
    '招聘中': 'bg-green-100 text-green-700',
    '正常': 'bg-green-100 text-green-700',
    '已完成': 'bg-green-100 text-green-700',
    '直播中': 'bg-red-100 text-red-700',
    '待处理': 'bg-yellow-100 text-yellow-700',
    '审核中': 'bg-yellow-100 text-yellow-700',
    '草稿': 'bg-gray-100 text-gray-600',
    '售罄': 'bg-gray-100 text-gray-500',
    '已关闭': 'bg-gray-100 text-gray-500',
    '已结束': 'bg-gray-100 text-gray-500',
    '已付款': 'bg-blue-100 text-blue-700',
    '已发货': 'bg-purple-100 text-purple-700',
    '退款中': 'bg-orange-100 text-orange-700',
    '封禁': 'bg-red-100 text-red-700',
    '预订中': 'bg-indigo-100 text-indigo-700',
  }
  const cls = map[status] || 'bg-gray-100 text-gray-600'
  return <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${cls}`}>{status}</span>
}

function Tag({ children, color = 'default' }: { children: React.ReactNode; color?: string }) {
  const map: Record<string, string> = {
    default: 'bg-pink-50 text-pink-700',
    blue: 'bg-blue-50 text-blue-700',
    green: 'bg-green-50 text-green-700',
    amber: 'bg-amber-50 text-amber-700',
    red: 'bg-red-50 text-red-700',
    orange: 'bg-orange-50 text-orange-700',
    purple: 'bg-purple-50 text-purple-700',
  }
  return <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${map[color]}`}>{children}</span>
}

function ActionBtns() {
  return (
    <div className="flex gap-1.5">
      <button className="p-1.5 hover:bg-blue-100 rounded-lg text-blue-600 transition-colors"><Icon d={ICONS.edit} /></button>
      <button className="p-1.5 hover:bg-red-100 rounded-lg text-red-500 transition-colors"><Icon d={ICONS.trash} /></button>
    </div>
  )
}

// ─── 添加商品弹窗 ───────────────────────────────────────
function AddProductModal({ onClose, onAdd }: { onClose: () => void; onAdd: (product: any) => void }) {
  const [formData, setFormData] = useState({
    name: '',
    category: '绣花线',
    price: '',
    stock: '',
    sales: '0',
    status: '在售',
    images: [] as string[],
    specifications: '',
    video: ''
  })

  const [imagePreviews, setImagePreviews] = useState<string[]>([])

  const categories = ['绣花线', '绣花布', '工具', '成品', '书籍', '绣花机', '材料']

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    const newImages: string[] = []
    const newPreviews: string[] = []

    Array.from(files).forEach(file => {
      const url = URL.createObjectURL(file)
      newImages.push(url)
      newPreviews.push(url)
    })

    setFormData({ ...formData, images: [...formData.images, ...newImages] })
    setImagePreviews([...imagePreviews, ...newPreviews])
  }

  const removeImage = (index: number) => {
    const newImages = formData.images.filter((_, i) => i !== index)
    const newPreviews = imagePreviews.filter((_, i) => i !== index)
    setFormData({ ...formData, images: newImages })
    setImagePreviews(newPreviews)
  }

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const url = URL.createObjectURL(file)
    setFormData({ ...formData, video: url })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.price || !formData.stock) {
      return
    }
    onAdd({
      name: formData.name,
      category: formData.category,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
      sales: parseInt(formData.sales),
      status: formData.status,
      images: formData.images,
      specifications: formData.specifications,
      video: formData.video
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Icon d={ICONS.shop} />
            添加新商品
          </h3>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"><Icon d={ICONS.close} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">商品名称 *</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="请输入商品名称" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">商品分类</label>
            <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors">
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">价格 (¥) *</label>
              <input type="number" min="0" step="0.01" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.00" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">库存数量 *</label>
              <input type="number" min="0" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                placeholder="0" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">商品图片</label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 hover:border-rose-400 transition-colors">
              <input type="file" id="productImages" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
              <label htmlFor="productImages" className="cursor-pointer flex flex-col items-center justify-center gap-2 text-gray-500 hover:text-rose-500">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span className="text-sm">点击上传图片 (支持多选)</span>
                <span className="text-xs text-gray-400">支持 JPG、PNG、GIF 格式</span>
              </label>
            </div>
            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-4 gap-2 mt-2">
                {imagePreviews.map((url, index) => (
                  <div key={index} className="relative group">
                    <img src={url} alt={`预览${index + 1}`} className="w-full h-20 object-cover rounded-lg border border-gray-200" />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">商品规格</label>
            <textarea
              value={formData.specifications}
              onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
              placeholder="请输入商品规格信息,例如:尺寸、颜色、材质等"
              rows={3}
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors resize-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">商品视频</label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 hover:border-rose-400 transition-colors">
              <input type="file" id="productVideo" accept="video/*" onChange={handleVideoUpload} className="hidden" />
              <label htmlFor="productVideo" className="cursor-pointer flex flex-col items-center justify-center gap-2 text-gray-500 hover:text-rose-500">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm">点击上传商品视频</span>
                <span className="text-xs text-gray-400">支持 MP4、AVI、MOV 格式</span>
              </label>
            </div>
            {formData.video && (
              <div className="mt-2">
                <video src={formData.video} controls className="w-full h-32 object-cover rounded-lg border border-gray-200" />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">商品状态</label>
            <div className="flex gap-3">
              {['在售', '售罄', '下架'].map(status => (
                <label key={status} className="flex-1">
                  <input type="radio" name="status" value={status} checked={formData.status === status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="hidden peer" />
                  <div className={`text-center py-3 rounded-xl border-2 cursor-pointer transition-all peer-checked:border-rose-500 peer-checked:bg-rose-50 peer-checked:text-rose-600 ${
                    formData.status === status ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-gray-200 hover:border-gray-300'}`}>
                    {status}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 px-6 border-2 border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">取消</button>
            <button type="submit" className="flex-1 py-3 px-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all">确认添加</button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── 添加图案弹窗 ───────────────────────────────────────
function AddPatternModal({ onClose, onAdd }: { onClose: () => void; onAdd: (pattern: any) => void }) {
  const [formData, setFormData] = useState({ name: '', category: '花卉', author: '', status: '已发布' })
  const categories = ['花卉', '鸟类', '动物', '传统', '植物', '人物']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.author) return
    onAdd({ name: formData.name, category: formData.category, author: formData.author, status: formData.status })
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Icon d={ICONS.pattern} />
            上传新图案
          </h3>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"><Icon d={ICONS.close} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">图案名称 *</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="请输入图案名称" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">图案分类</label>
            <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors">
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">作者 *</label>
            <input type="text" value={formData.author} onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              placeholder="请输入作者名称" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">状态</label>
            <div className="flex gap-3">
              {['已发布', '审核中', '已下架'].map(status => (
                <label key={status} className="flex-1">
                  <input type="radio" name="patternStatus" value={status} checked={formData.status === status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="hidden peer" />
                  <div className={`text-center py-3 rounded-xl border-2 cursor-pointer transition-all peer-checked:border-rose-500 peer-checked:bg-rose-50 peer-checked:text-rose-600 ${
                    formData.status === status ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-gray-200 hover:border-gray-300'}`}>
                    {status}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 px-6 border-2 border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">取消</button>
            <button type="submit" className="flex-1 py-3 px-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all">确认上传</button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── 添加教程弹窗 ───────────────────────────────────────
function AddCourseModal({ onClose, onAdd }: { onClose: () => void; onAdd: (course: any) => void }) {
  const [formData, setFormData] = useState({ title: '', level: '入门', status: '已发布' })
  const levels = ['入门', '中级', '高级']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title) return
    onAdd({ title: formData.title, level: formData.level, status: formData.status, views: 0 })
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Icon d={ICONS.scissors} />
            发布新教程
          </h3>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"><Icon d={ICONS.close} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">教程标题 *</label>
            <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="请输入教程标题" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">难度等级</label>
            <div className="flex gap-3">
              {levels.map(level => (
                <label key={level} className="flex-1">
                  <input type="radio" name="courseLevel" value={level} checked={formData.level === level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })} className="hidden peer" />
                  <div className={`text-center py-3 rounded-xl border-2 cursor-pointer transition-all peer-checked:border-rose-500 peer-checked:bg-rose-50 peer-checked:text-rose-600 ${
                    formData.level === level ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-gray-200 hover:border-gray-300'}`}>
                    {level}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">状态</label>
            <div className="flex gap-3">
              {['已发布', '草稿'].map(status => (
                <label key={status} className="flex-1">
                  <input type="radio" name="courseStatus" value={status} checked={formData.status === status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="hidden peer" />
                  <div className={`text-center py-3 rounded-xl border-2 cursor-pointer transition-all peer-checked:border-rose-500 peer-checked:bg-rose-50 peer-checked:text-rose-600 ${
                    formData.status === status ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-gray-200 hover:border-gray-300'}`}>
                    {status}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 px-6 border-2 border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">取消</button>
            <button type="submit" className="flex-1 py-3 px-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all">确认发布</button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── 添加设备弹窗 ───────────────────────────────────────
function AddMachineModal({ onClose, onAdd }: { onClose: () => void; onAdd: (machine: any) => void }) {
  const [formData, setFormData] = useState({ name: '', type: '家用', price: '', stock: '', status: '在售' })
  const types = ['家用', '商用', '工业']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.price || !formData.stock) return
    onAdd({ name: formData.name, type: formData.type, price: parseFloat(formData.price), stock: parseInt(formData.stock), status: formData.status })
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Icon d={ICONS.machine} />
            添加新设备
          </h3>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"><Icon d={ICONS.close} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">设备名称 *</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="请输入设备名称" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">设备类型</label>
            <div className="flex gap-3">
              {types.map(type => (
                <label key={type} className="flex-1">
                  <input type="radio" name="machineType" value={type} checked={formData.type === type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="hidden peer" />
                  <div className={`text-center py-3 rounded-xl border-2 cursor-pointer transition-all peer-checked:border-rose-500 peer-checked:bg-rose-50 peer-checked:text-rose-600 ${
                    formData.type === type ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-gray-200 hover:border-gray-300'}`}>
                    {type}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">价格 (¥) *</label>
              <input type="number" min="0" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">库存数量 *</label>
              <input type="number" min="0" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                placeholder="0" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">状态</label>
            <div className="flex gap-3">
              {['在售', '预订中', '已售罄'].map(status => (
                <label key={status} className="flex-1">
                  <input type="radio" name="machineStatus" value={status} checked={formData.status === status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="hidden peer" />
                  <div className={`text-center py-3 rounded-xl border-2 cursor-pointer transition-all peer-checked:border-rose-500 peer-checked:bg-rose-50 peer-checked:text-rose-600 ${
                    formData.status === status ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-gray-200 hover:border-gray-300'}`}>
                    {status}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 px-6 border-2 border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">取消</button>
            <button type="submit" className="flex-1 py-3 px-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all">确认添加</button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── 添加非遗弹窗 ───────────────────────────────────────
function AddHeritageModal({ onClose, onAdd }: { onClose: () => void; onAdd: (heritage: any) => void }) {
  const [formData, setFormData] = useState({ name: '', origin: '', level: '省级', articles: 0, status: '草稿' })
  const levels = ['省级', '国家级']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.origin) return
    onAdd({ name: formData.name, origin: formData.origin, level: formData.level, articles: formData.articles, status: formData.status })
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Icon d={ICONS.heritage} />
            添加非遗项目
          </h3>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"><Icon d={ICONS.close} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">非遗名称 *</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="请输入非遗名称" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">产地 *</label>
            <input type="text" value={formData.origin} onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
              placeholder="请输入产地" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">级别</label>
              <select value={formData.level} onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors">
                {levels.map(level => <option key={level} value={level}>{level}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">文章数</label>
              <input type="number" min="0" value={formData.articles} onChange={(e) => setFormData({ ...formData, articles: parseInt(e.target.value) || 0 })}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">状态</label>
            <div className="flex gap-3">
              {['已发布', '草稿'].map(status => (
                <label key={status} className="flex-1">
                  <input type="radio" name="heritageStatus" value={status} checked={formData.status === status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="hidden peer" />
                  <div className={`text-center py-3 rounded-xl border-2 cursor-pointer transition-all peer-checked:border-rose-500 peer-checked:bg-rose-50 peer-checked:text-rose-600 ${
                    formData.status === status ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-gray-200 hover:border-gray-300'}`}>
                    {status}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 px-6 border-2 border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">取消</button>
            <button type="submit" className="flex-1 py-3 px-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all">确认添加</button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── 添加职位弹窗 ───────────────────────────────────────
function AddJobModal({ onClose, onAdd }: { onClose: () => void; onAdd: (job: any) => void }) {
  const [formData, setFormData] = useState({ title: '', company: '', salary: '', location: '', status: '招聘中' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.company || !formData.salary || !formData.location) return
    onAdd({ title: formData.title, company: formData.company, salary: formData.salary, location: formData.location, status: formData.status, applicants: 0 })
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Icon d={ICONS.jobs} />
            发布新职位
          </h3>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"><Icon d={ICONS.close} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">职位标题 *</label>
            <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="请输入职位标题" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">公司名称 *</label>
            <input type="text" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              placeholder="请输入公司名称" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">薪资范围 *</label>
              <input type="text" value={formData.salary} onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                placeholder="如: 10-20K" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">工作地点 *</label>
              <input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="如: 杭州" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">状态</label>
            <div className="flex gap-3">
              {['招聘中', '已关闭'].map(status => (
                <label key={status} className="flex-1">
                  <input type="radio" name="jobStatus" value={status} checked={formData.status === status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="hidden peer" />
                  <div className={`text-center py-3 rounded-xl border-2 cursor-pointer transition-all peer-checked:border-rose-500 peer-checked:bg-rose-50 peer-checked:text-rose-600 ${
                    formData.status === status ? 'border-rose-500 bg-rose-50 text-rose-600' : 'border-gray-200 hover:border-gray-300'}`}>
                    {status}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 px-6 border-2 border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">取消</button>
            <button type="submit" className="flex-1 py-3 px-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all">确认发布</button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── 添加直播弹窗 ───────────────────────────────────────
function AddLiveModal({ onClose, onAdd }: { onClose: () => void; onAdd: (live: any) => void }) {
  const [formData, setFormData] = useState({ title: '', streamer: '', status: '直播中', duration: '0:00' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.streamer) return
    onAdd({ title: formData.title, streamer: formData.streamer, status: formData.status, duration: formData.duration, viewers: 0 })
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Icon d={ICONS.live} />
            创建新直播
          </h3>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"><Icon d={ICONS.close} /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">直播标题 *</label>
            <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="请输入直播标题" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">主播名称 *</label>
            <input type="text" value={formData.streamer} onChange={(e) => setFormData({ ...formData, streamer: e.target.value })}
              placeholder="请输入主播名称" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">时长</label>
              <input type="text" value={formData.duration} onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="如: 1:30" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">状态</label>
              <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rose-400 transition-colors">
                {['直播中', '已结束', '预告'].map(status => <option key={status} value={status}>{status}</option>)}
              </select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 py-3 px-6 border-2 border-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">取消</button>
            <button type="submit" className="flex-1 py-3 px-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl font-medium hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all">确认创建</button>
          </div>
        </form>
      </div>
    </div>
  )
}



// 注入全局样式
const style = document.createElement('style')
style.textContent = `.btn-primary{background:linear-gradient(to right,#f43f5e,#f97316);color:white;padding:0.5rem 1rem;border-radius:0.75rem;font-size:0.875rem;font-weight:500;transition:all 0.2s;}.btn-primary:hover{box-shadow:0 4px 12px rgba(244,63,94,0.3);transform:scale(1.03)}.btn-secondary{background:#f3f4f6;color:#374151;padding:0.5rem 1rem;border-radius:0.75rem;font-size:0.875rem;font-weight:500;transition:all 0.2s;}.btn-secondary:hover{background:#e5e7eb}`
document.head.appendChild(style)
