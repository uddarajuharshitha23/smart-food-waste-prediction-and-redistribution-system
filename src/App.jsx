import { getDonations, addDonation, updateDonation } from "../api";
import { useEffect, useMemo, useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Bell, Bike, Check,
  CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, ClipboardCheck,
  Clock3, CloudSun, Download, Ellipsis, Filter, Heart, Leaf, LogOut,
  MapPin, Menu, MessageCircle, PackageCheck, Plus, Search, Settings, ShieldCheck,
  ShoppingBasket, Sparkles, Sprout, TrendingDown, TrendingUp, Users, Utensils,
  X, Zap,
} from 'lucide-react'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ComposedChart, Legend,
  Line, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import { activityData, categoryData, foodImages, initialDonations, weeklyData } from './data'

const navigation = [
  { section: 'WORKSPACE', items: [
    { id: 'overview', label: 'Overview', icon: 'grid' },
    { id: 'marketplace', label: 'Food marketplace', icon: 'basket', badge: '12' },
    { id: 'donations', label: 'My donations', icon: 'package' },
    { id: 'prediction', label: 'Demand prediction', icon: 'sparkles' },
  ] },
  { section: 'INSIGHTS', items: [
    { id: 'analytics', label: 'Impact & analytics', icon: 'chart' },
    { id: 'safety', label: 'Food safety', icon: 'shield' },
    { id: 'tracking', label: 'Collection tracking', icon: 'map' },
  ] },
  { section: 'PREFERENCES', items: [
    { id: 'profile', label: 'My profile', icon: 'user' },
    { id: 'settings', label: 'Settings', icon: 'settings' },
  ] },
]

const translations = {
  English: {
    overview: 'Overview', marketplace: 'Food marketplace', donations: 'My donations',
    prediction: 'Demand prediction', analytics: 'Impact & analytics', safety: 'Food safety',
    tracking: 'Collection tracking', profile: 'My profile', settings: 'Settings',
    admin: 'Administration', search: 'Search anything...', logout: 'Log out',
    donorWelcome: 'Good morning', ngoWelcome: 'Good morning', adminWelcome: 'Platform overview',
    donorSubtitle: 'Here’s your food impact at a glance. Keep the good going.',
    ngoSubtitle: 'Here’s what’s happening with your community today.',
  },
  తెలుగు: {
    overview: 'సారాంశం', marketplace: 'ఆహార మార్కెట్', donations: 'నా విరాళాలు',
    prediction: 'డిమాండ్ అంచనా', analytics: 'ప్రభావ విశ్లేషణ', safety: 'ఆహార భద్రత',
    tracking: 'సేకరణ ట్రాకింగ్', profile: 'నా ప్రొఫైల్', settings: 'సెట్టింగ్‌లు',
    admin: 'నిర్వహణ', search: 'వెతకండి...', logout: 'లాగ్ అవుట్',
    donorWelcome: 'శుభోదయం', ngoWelcome: 'శుభోదయం', adminWelcome: 'ప్లాట్‌ఫారమ్ అవలోకనం',
    donorSubtitle: 'మీ ఆహార ప్రభావాన్ని చూడండి. మంచి పనిని కొనసాగించండి.',
    ngoSubtitle: 'ఈ రోజు మీ సంఘంలో జరుగుతున్న విషయాలు ఇవి.',
  },
  हिन्दी: {
    overview: 'अवलोकन', marketplace: 'खाद्य बाज़ार', donations: 'मेरे दान',
    prediction: 'मांग का अनुमान', analytics: 'प्रभाव विश्लेषण', safety: 'खाद्य सुरक्षा',
    tracking: 'संग्रह ट्रैकिंग', profile: 'मेरी प्रोफ़ाइल', settings: 'सेटिंग्स',
    admin: 'प्रशासन', search: 'खोजें...', logout: 'लॉग आउट',
    donorWelcome: 'सुप्रभात', ngoWelcome: 'सुप्रभात', adminWelcome: 'प्लेटफ़ॉर्म अवलोकन',
    donorSubtitle: 'अपने खाद्य प्रभाव को देखें। अच्छे काम को जारी रखें।',
    ngoSubtitle: 'आज आपके समुदाय में क्या हो रहा है, यहाँ देखें।',
  },
}

const todayLabel = new Intl.DateTimeFormat('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()).toUpperCase()

const navIcons = {
  grid: Sprout, basket: ShoppingBasket, package: PackageCheck, sparkles: Sparkles,
  chart: TrendingUp, shield: ShieldCheck, map: MapPin, user: Users, settings: Settings,
}

function Brand({ light = false }) {
  return <div className={`brand ${light ? 'brand-light' : ''}`}><span className="brand-mark"><Leaf size={19} strokeWidth={2.5} /></span><span>verdant<span className="brand-period">.</span></span></div>
}

function Landing({ onEnter }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <div className="landing">
      <header className="landing-nav">
        <a className="brand-link" href="#home"><Brand /></a>
        <nav className={`landing-links ${menuOpen ? 'landing-links-open' : ''}`}>
          <a href="#about" onClick={() => setMenuOpen(false)}>Our mission</a>
          <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#impact" onClick={() => setMenuOpen(false)}>Our impact</a>
          <a href="#stories" onClick={() => setMenuOpen(false)}>Stories</a>
        </nav>
        <div className="landing-actions">
          <button className="nav-login" onClick={() => onEnter('login')}>Log in</button>
          <button className="button button-primary button-small" onClick={() => onEnter('register')}>Join the movement <ArrowRight size={15} /></button>
        </div>
        <button className="icon-button mobile-menu" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </header>

      <main>
        <section className="hero-section" id="home" aria-labelledby="landing-hero-title">
          <img className="hero-photo" src={foodImages.hero} alt="A fresh, colorful meal made with seasonal vegetables" loading="eager" />
          <div className="hero-photo-overlay" aria-hidden="true" />
          <div className="hero-copy">
            <div className="eyebrow eyebrow-light"><span className="live-dot" /> GOOD FOOD. SHARED WITH CARE.</div>
            <h1 id="landing-hero-title">Save Food.<br /><span>Share Hope.</span><br />Feed Lives.</h1>
            <p className="hero-subtitle">Give good food another chance to nourish someone in your community.</p>
            <div className="hero-buttons">
              <button className="button button-primary" onClick={() => onEnter('register')}>Start Donating <ArrowRight size={17} /></button>
              <a className="button button-quiet hero-secondary" href="#how">See how it works</a>
            </div>
            <div className="hero-proof"><span className="hero-proof-line" /><span>Small acts of care can change a whole day.</span></div>
          </div>
        </section>

        <section className="stat-strip" id="impact">
          <div className="strip-intro">Small actions.<br /><strong>Real change.</strong></div>
          <div className="strip-stat"><strong>1.3<span>B</span></strong><small>tonnes of food wasted each year</small></div>
          <div className="strip-stat"><strong>⅓</strong><small>of all food produced goes to waste</small></div>
          <div className="strip-stat"><strong>8<span>%</span></strong><small>of global emissions come from food waste</small></div>
          <div className="strip-source">A different kind of food system is possible. <Leaf size={18} /></div>
        </section>

        <section className="mission-section section-pad" id="about">
          <div className="mission-image-wrap">
            <img src={foodImages.surplus} alt="Fresh ingredients prepared in a community kitchen" loading="lazy" />
            <div className="image-caption"><span className="caption-leaf"><Leaf size={18} /></span><span>Good food deserves<br /><strong>a second chance.</strong></span></div>
            <div className="image-orbit">share more<br /><span>waste less</span></div>
          </div>
          <div className="mission-copy">
            <div className="eyebrow"><span className="tiny-spark">✳</span> A BETTER WAY TO SHARE</div>
            <h2>One Meal Can Make a Difference.</h2>
            <p>Share fresh surplus nearby. Help a good meal reach someone who needs it.</p>
            <button className="text-link" onClick={() => onEnter('register')}>Be part of the change <ArrowRight size={17} /></button>
          </div>
        </section>

        <section className="visual-stories section-pad" aria-label="Small acts, lasting impact">
          <div className="visual-stories-heading">
            <div className="eyebrow"><span className="tiny-spark">✳</span> GOOD FOOD FINDS ITS WAY</div>
            <h2>Small acts. <em>Lasting impact.</em></h2>
          </div>
          <div className="visual-stories-grid">
            <article className="visual-story-card">
              <img src={foodImages.vegetables} alt="Fresh seasonal vegetables ready to be shared" loading="lazy" />
              <div className="visual-story-overlay" />
              <h3>Don’t Waste Food.<br />Redistribute Hope.</h3>
            </article>
            <article className="visual-story-card">
              <img src={foodImages.volunteers} alt="Volunteers preparing food for their community" loading="lazy" />
              <div className="visual-story-overlay" />
              <h3>Together, We Can<br />Reduce Food Waste.</h3>
            </article>
            <article className="visual-story-card">
              <img src={foodImages.packing} alt="A freshly prepared meal being packed with care" loading="lazy" />
              <div className="visual-story-overlay" />
              <h3>Every Saved<br />Meal Matters.</h3>
            </article>
          </div>
        </section>

        <section className="how-section section-pad" id="how">
          <div className="section-heading centered">
            <div className="eyebrow"><span className="tiny-spark">✳</span> IT'S EASIER THAN YOU THINK</div>
            <h2>Good food finds <em>its people.</em></h2>
            <p>Three small steps. A whole lot of good.</p>
          </div>
          <div className="steps-row">
            {[
              { number: '01', icon: ShoppingBasket, title: 'Share what you have', text: 'Restaurants, grocers and kitchens list their perfectly good surplus in a few taps.' },
              { number: '02', icon: Users, title: 'Meet a neighbour', text: 'Nearby community organisations find food that fits their needs and request a pickup.' },
              { number: '03', icon: Heart, title: 'Make a little magic', text: 'Food gets collected, shared and enjoyed. Together, we keep good things going.' },
            ].map(({ number, icon: Icon, title, text }) => <article className="step-card" key={number}><span className="step-number">{number}</span><div className="step-icon"><Icon size={22} /></div><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section className="feature-section section-pad">
          <div className="feature-copy">
            <div className="eyebrow"><span className="tiny-spark">✳</span> THOUGHTFUL TOOLS, REAL IMPACT</div>
            <h2>Smarter sharing.<br /><em>More good days.</em></h2>
            <p>Whether you run a bustling kitchen or a community pantry, the right tools make sharing food feel effortless.</p>
            {['Know what you might have left over', 'Find the right people just around the corner', 'See the difference every meal makes'].map((line, i) => <div className="feature-check" key={line}><span><Check size={14} /></span>{line}</div>)}
            <button className="button button-primary" onClick={() => onEnter('register')}>Explore the platform <ArrowRight size={16} /></button>
          </div>
          <div className="feature-photo-grid"><img className="feature-main-photo" src={foodImages.produce} alt="Fresh produce ready to be shared" /><img className="feature-inset-photo" src={foodImages.bread} alt="Fresh bakery loaves" /><div className="feature-card"><div className="feature-card-top"><span><TrendingDown size={16} /></span><span>THIS MONTH</span></div><strong>86<span>%</span></strong><p>of listed food found a happy home</p><div className="mini-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div></div></div>
        </section>

        <section className="impact-banner">
          <div className="impact-banner-image"><img src={foodImages.buffet} alt="A table of generously prepared dishes" /></div>
          <div className="impact-banner-copy"><div className="eyebrow eyebrow-light"><span className="tiny-spark">✳</span> THE GOOD WE CAN DO, TOGETHER</div><h2>It all adds up<br />to <em>something bigger.</em></h2><p>One saved meal. One neighbour helped. One less thing in the bin. It is the little acts of care that make a community feel like home.</p><div className="impact-numbers"><div><strong>18.4k</strong><span>kg of food shared</span></div><div><strong>2,460</strong><span>meals supported</span></div><div><strong>640</strong><span>happy handoffs</span></div></div><button className="button button-light" onClick={() => onEnter('register')}>Add your good to the story <ArrowRight size={16} /></button></div>
        </section>

        <section className="stories-section section-pad" id="stories">
          <div className="story-heading"><div><div className="eyebrow"><span className="tiny-spark">✳</span> KIND WORDS, REAL PEOPLE</div><h2>Good things are <em>growing.</em></h2></div><div className="story-controls"><button aria-label="Previous story"><ChevronLeft size={17} /></button><button aria-label="Next story"><ChevronRight size={17} /></button></div></div>
          <div className="testimonial-grid">
            <article className="testimonial"><div className="quote-stars">★★★★★</div><p>“At the end of every service, we used to wonder what to do with the food we couldn't sell. Now we know exactly where it goes — and it feels wonderful.”</p><div className="testimonial-person"><span className="person-avatar avatar-coral">S</span><div><strong>Sahana Rao</strong><small>Owner, The Greenhouse Café</small></div></div></article>
            <article className="testimonial testimonial-green"><div className="quote-stars">★★★★★</div><p>“The food is fresh, the pickup is simple, and our families feel the difference. It has become a little moment of hope in our week.”</p><div className="testimonial-person"><span className="person-avatar avatar-sage">A</span><div><strong>Arun Das</strong><small>Programme lead, Sunrise Shelter</small></div></div></article>
            <article className="testimonial"><div className="quote-stars">★★★★★</div><p>“We were surprised how easy it was to start. Our team now thinks differently about surplus — it's not waste, it's a chance to help.”</p><div className="testimonial-person"><span className="person-avatar avatar-gold">M</span><div><strong>Meera Kapoor</strong><small>Operations, Harvest & Co.</small></div></div></article>
          </div>
        </section>
      </main>
      <footer className="landing-footer"><div className="footer-main"><div><Brand light /><p>Making a little extra<br />go a little further.</p></div><div className="footer-links"><div><strong>Explore</strong><a href="#about">Our mission</a><a href="#how">How it works</a><a href="#impact">Our impact</a></div><div><strong>Say hello</strong><a href="mailto:hello@verdant.example">hello@verdant.example</a><a href="#stories">Instagram</a><a href="#stories">LinkedIn</a></div><div className="footer-cta"><strong>Good food. Shared better.</strong><p>There's room at the table for you.</p><button className="button button-light" onClick={() => onEnter('register')}>Join Verdant <ArrowRight size={15} /></button></div></div></div><div className="footer-bottom"><span>© 2025 Verdant. Made with care.</span><span>For the love of food & people <Heart size={13} fill="currentColor" /></span></div></footer>
    </div>
  )
}

function AuthPage({ onBack, onFinish }) {
  const [role, setRole] = useState('Food donor')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  function submit(event) {
    event.preventDefault()
    if (name.trim().length < 2) return setError('Please enter your name or organisation.')
    const enteredEmail = email.trim()
    if (!event.currentTarget.elements.email.validity.valid) {
      setError('Please enter a valid email address.')
      return
    }
    if (password.length < 6) return setError('Password must be at least 6 characters.')
    onFinish(role, name.trim(), enteredEmail)
  }
  return <div className="auth-page"><button className="auth-back" onClick={onBack}><ChevronLeft size={17} /> Back to home</button><div className="auth-visual"><img src={foodImages.volunteers} alt="Community volunteers sharing a meal" /><div className="auth-visual-tint" /><div className="auth-visual-content"><Brand light /><div><span className="eyebrow eyebrow-light"><span className="tiny-spark">✳</span> GOOD FOOD, SHARED BETTER</span><h2>It takes a community<br />to make a difference.</h2><p>Every meal shared is a little reminder that we are better, together.</p></div><small>Food tastes better when it's shared.</small></div></div><div className="auth-form-side"><div className="auth-form-wrap"><div className="auth-mobile-brand"><Brand /></div><div className="eyebrow"><span className="tiny-spark">✳</span> WELCOME TO VERDANT</div><h1>Good to see you again.</h1><p className="auth-subtitle">Sign in to your demo workspace with your name, email, and password.</p><div className="form-label">I’m here as a</div><div className="role-selector">{['Food donor', 'NGO / receiver', 'Administrator'].map((option) => <button type="button" key={option} className={`role-option ${role === option ? 'role-active' : ''}`} onClick={() => setRole(option)}>{option === 'Food donor' ? <Utensils size={16} /> : option === 'NGO / receiver' ? <Heart size={16} /> : <ShieldCheck size={16} />}<span>{option}</span></button>)}</div><form onSubmit={submit} className="auth-fields"><label className="form-label">Name or organisation<input name="name" autoComplete="name" required value={name} onChange={(event) => { setName(event.target.value); setError('') }} placeholder="e.g. The Greenhouse Café" /></label><label className="form-label">Email address<input name="email" type="email" autoComplete="email" required value={email} onChange={(event) => { setEmail(event.target.value); setError('') }} placeholder="you@example.com" /></label><label className="form-label">Password<input name="password" type="password" autoComplete="current-password" required minLength={6} value={password} onChange={(event) => { setPassword(event.target.value); setError('') }} placeholder="At least 6 characters" /></label>{error && <div className="form-error" role="alert">{error}</div>}<button className="button button-primary auth-submit" type="submit">Log in to Verdant <ArrowRight size={16} /></button></form><p className="auth-switch">New to the movement? <button onClick={() => onBack('register')}>Create an account</button></p><p className="auth-demo-note"><Sparkles size={14} /> Frontend demo · credentials are not saved or sent anywhere</p></div></div></div>
}

function RegistrationPage({ onBack, onSwitch, onFinish }) {
  const [role, setRole] = useState('Food donor')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  function submit(event) {
    event.preventDefault()
    if (name.trim().length < 2) return setError('Please enter your name or organisation.')
    if (!event.currentTarget.elements.email.validity.valid) return setError('Please enter a valid email address.')
    if (password.length < 6) return setError('Password must be at least 6 characters.')
    onFinish(role, name.trim(), email.trim())
  }
  return <div className="auth-page"><button className="auth-back" onClick={onBack}><ChevronLeft size={17} /> Back to home</button><div className="auth-visual"><img src={foodImages.volunteers} alt="Community volunteers sharing a meal" /><div className="auth-visual-tint" /><div className="auth-visual-content"><Brand light /><div><span className="eyebrow eyebrow-light"><span className="tiny-spark">✳</span> GOOD FOOD, SHARED BETTER</span><h2>It takes a community<br />to make a difference.</h2><p>Every meal shared is a little reminder that we are better, together.</p></div><small>Food tastes better when it's shared.</small></div></div><div className="auth-form-side"><div className="auth-form-wrap"><div className="auth-mobile-brand"><Brand /></div><div className="eyebrow"><span className="tiny-spark">✳</span> WELCOME TO VERDANT</div><h1>A little good starts here.</h1><p className="auth-subtitle">Create your free demo account and start sharing good things.</p><div className="form-label">I’m here as a</div><div className="role-selector">{['Food donor', 'NGO / receiver', 'Administrator'].map((option) => <button type="button" key={option} className={`role-option ${role === option ? 'role-active' : ''}`} onClick={() => setRole(option)}>{option === 'Food donor' ? <Utensils size={16} /> : option === 'NGO / receiver' ? <Heart size={16} /> : <ShieldCheck size={16} />}<span>{option}</span></button>)}</div><form onSubmit={submit} className="auth-fields"><label className="form-label">Name or organisation<input name="name" autoComplete="name" required value={name} onChange={(event) => { setName(event.target.value); setError('') }} placeholder="e.g. The Greenhouse Café" /></label><label className="form-label">Email address<input name="email" type="email" autoComplete="email" required value={email} onChange={(event) => { setEmail(event.target.value); setError('') }} placeholder="you@example.com" /></label><label className="form-label">Password<input name="password" type="password" autoComplete="new-password" required minLength={6} value={password} onChange={(event) => { setPassword(event.target.value); setError('') }} placeholder="At least 6 characters" /></label>{error && <div className="form-error" role="alert">{error}</div>}<button className="button button-primary auth-submit" type="submit">Create my account <ArrowRight size={16} /></button></form><p className="auth-switch">Already part of Verdant? <button onClick={() => onSwitch('login')}>Log in</button></p><p className="auth-demo-note"><Sparkles size={14} /> Frontend demo · credentials are not saved or sent anywhere</p></div></div></div>
}

function StatCard({ label, value, change, icon: Icon, tone = 'green', sub }) {
  return <div className="stat-card"><div className={`stat-icon stat-${tone}`}><Icon size={18} /></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-foot"><span className="stat-change"><ArrowUpRight size={13} /> {change}</span><span>{sub || 'vs last month'}</span></div></div>
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return <div className="chart-tooltip"><strong>{label}</strong>{payload.map((item) => <div key={item.dataKey}><i style={{ background: item.color }} />{item.name}: <b>{item.value}</b></div>)}</div>
}

function Sidebar({ page, setPage, role, open, onClose, onLanding, onLogout, language, onLanguageChange, userName }) {
  const allowedPages = role === 'NGO / receiver'
    ? new Set(['overview', 'marketplace', 'prediction', 'analytics', 'safety', 'tracking', 'profile', 'settings'])
    : role === 'Administrator'
      ? new Set(['overview', 'marketplace', 'donations', 'prediction', 'analytics', 'safety', 'tracking', 'profile', 'settings', 'admin'])
      : new Set(['overview', 'marketplace', 'donations', 'prediction', 'analytics', 'safety', 'tracking', 'profile', 'settings'])
  const groups = navigation.map((group) => group.section === 'INSIGHTS' && role === 'Administrator'
    ? { ...group, items: [...group.items, { id: 'admin', label: 'Administration', icon: 'user' }] }
    : group).map((group) => ({ ...group, items: group.items.filter((item) => allowedPages.has(item.id)) }))
  const labels = translations[language]
  return <><div className={`sidebar-backdrop ${open ? 'backdrop-show' : ''}`} onClick={onClose} /><aside className={`sidebar ${open ? 'sidebar-open' : ''}`}><div className="sidebar-brand"><Brand /><button className="icon-button sidebar-close" aria-label="Close navigation" onClick={onClose}><X size={19} /></button></div><div className="workspace-switch"><span className="workspace-avatar">{role === 'NGO / receiver' ? 'S' : role === 'Administrator' ? 'V' : 'G'}</span><span className="workspace-name"><strong>{userName || (role === 'NGO / receiver' ? 'Sunrise Shelter' : role === 'Administrator' ? 'Verdant admin' : 'Greenhouse Café')}</strong><small>{role}</small></span><ChevronDown size={15} /></div><div className="nav-scroll">{groups.map((group) => <div className="nav-group" key={group.section}><div className="nav-section-label">{group.section}</div>{group.items.map((item) => { const Icon = navIcons[item.icon]; return <button key={item.id} className={`sidebar-link ${page === item.id ? 'sidebar-link-active' : ''}`} onClick={() => { setPage(item.id); onClose() }}><Icon size={18} strokeWidth={1.8} /><span>{labels[item.id] || item.label}</span>{item.badge && <span className="nav-badge">{item.badge}</span>}</button> })}</div>)}</div><div className="sidebar-bottom"><div className="sidebar-help"><span className="help-icon"><CircleHelp size={17} /></span><div><strong>Need a hand?</strong><small>We're happy to help.</small></div><ArrowRight size={14} /></div><label className="language-control"><span>Language</span><select value={language} onChange={(event) => onLanguageChange(event.target.value)} aria-label="Choose language"><option>English</option><option>తెలుగు</option><option>हिन्दी</option></select></label><button className="sidebar-link home-link" onClick={onLanding}><ArrowDownRight size={17} /><span>Back to website</span></button><div className="sidebar-user"><span className="user-avatar">{(userName || 'U').slice(0, 2).toUpperCase()}</span><div><strong>{userName || role}</strong><small>Demo account</small></div><button className="icon-button" title={labels.logout} aria-label={labels.logout} onClick={onLogout}><LogOut size={16} /></button></div></div></aside></>
}

function Marketplace({ donations, onDetails, onRequest, onReject, onAssignBackup, globalQuery = '', role }) {
  const [search, setSearch] = useState(globalQuery)
  const [category, setCategory] = useState('All food')
  const [sort, setSort] = useState('Closest first')
  const [showFilters, setShowFilters] = useState(false)
  useEffect(() => setSearch(globalQuery), [globalQuery])
  const categories = ['All food', 'Prepared meals', 'Produce', 'Bakery', 'Dairy & fruit']
  const visible = useMemo(() => donations
    .filter((d) => (d.status === 'Available' || d.status === 'Requested' || d.status === 'Rejected') && (category === 'All food' || d.category === category) && `${d.name} ${d.donor} ${d.location}`.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'Most servings') return b.servings - a.servings
      if (sort === 'Deadline soon') {
        const timeA = new Date(`January 1, 2000 ${a.deadline.replace('Today, ', '')}`).getTime()
        const timeB = new Date(`January 1, 2000 ${b.deadline.replace('Today, ', '')}`).getTime()
        return timeA - timeB
      }
      const distanceA = Number(a.location.match(/[\d.]+/)?.[0] || 0)
      const distanceB = Number(b.location.match(/[\d.]+/)?.[0] || 0)
      return distanceA - distanceB
    }), [donations, category, search, sort])
  return <><div className="page-heading"><div><div className="eyebrow"><span className="tiny-spark">✳</span> GOOD FOOD, AROUND THE CORNER</div><h1>Food marketplace</h1><p>Find fresh surplus from kitchens and shops near you.</p></div><button className="button button-outline" onClick={() => setShowFilters(!showFilters)}><Filter size={16} /> Filters <span className="filter-count">{category === 'All food' ? '0' : '1'}</span></button></div>
    <div className="market-toolbar"><div className="search-field"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search food, donors or locations..." /><kbd>⌘ K</kbd></div><label className="sort-control"><span>Sort by</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option>Closest first</option><option>Deadline soon</option><option>Most servings</option></select><ChevronDown size={14} /></label></div>
    <div className={`category-filters ${showFilters ? 'filters-expanded' : ''}`}>{categories.map((c) => <button key={c} className={`category-chip ${category === c ? 'category-chip-active' : ''}`} onClick={() => setCategory(c)}>{c}</button>)}<span className="results-count">{visible.length} good things nearby</span></div>
    {visible.length ? <div className="food-grid">{visible.map((d) => <FoodCard key={d.id} donation={d} onDetails={onDetails} onRequest={onRequest} onReject={onReject} onAssignBackup={onAssignBackup} canRequest={role !== 'Food donor'} />)}</div> : <EmptyState title="Nothing on the table just yet" detail="Try another search or category. New food gets added every day." onReset={() => { setSearch(''); setCategory('All food') }} />}
    <div className="market-footer-note"><span><MapPin size={14} /> Showing food within 5 km of Indiranagar, Bengaluru</span><button onClick={() => window.alert('Location preferences are available in your profile settings.')}>Change location <ArrowRight size={13} /></button></div></>
}

function FoodCard({ donation, onDetails, onRequest, onReject, onAssignBackup, canRequest }) {
  const canAccept = canRequest && ['Available', 'Requested'].includes(donation.status)
  return <article className="food-card"><button className="food-image-button" onClick={() => onDetails(donation)}><img src={donation.image} alt={donation.name} /><span className={`availability-pill ${donation.status === 'Available' ? '' : 'availability-requested'}`}><span />{donation.status}</span><span className="food-image-arrow"><ArrowUpRight size={17} /></span></button><div className="food-card-body"><div className="food-category">{donation.category}</div><h3>{donation.name}</h3><div className="food-quantity"><strong>{donation.quantity}</strong><span>·</span><span>{donation.servings} servings</span></div><div className="food-meta"><span><Users size={14} />{donation.donor}</span><span><MapPin size={14} />{donation.location}</span></div><div className="food-deadline"><Clock3 size={14} /><span>Collect by <strong>{donation.deadline}</strong></span></div>{canRequest && donation.status === 'Rejected' && donation.backupReceiver && <div className="backup-match"><ShieldCheck size={14} /> Backup match: <strong>{donation.backupReceiver}</strong><button onClick={() => onAssignBackup(donation)}>Assign</button></div>}<div className="food-card-actions"><button className="button button-outline button-card" onClick={() => onDetails(donation)}>Details</button><button className="button button-primary button-card" onClick={() => onRequest(donation)} disabled={!canAccept}>{donation.status === 'Requested' ? 'Accept request' : donation.status === 'Available' && canRequest ? 'Accept donation' : donation.status === 'Accepted' ? 'Accepted' : canRequest ? 'Not available' : 'NGO access only'}{canAccept && <Check size={14} />}</button>{canRequest && donation.status === 'Requested' && <button className="button button-outline button-card" onClick={() => onReject(donation)}>Reject & rematch</button>}</div></div></article>
}

function Dashboard({ role, donations, setPage, onAdd, onPredict, onDetails, onRequest, language }) {
  const isNGO = role === 'NGO / receiver'
  const isAdmin = role === 'Administrator'
  const words = translations[language]
  const title = isNGO ? `${words.ngoWelcome}, Sunrise` : isAdmin ? words.adminWelcome : `${words.donorWelcome}, Sahana`
  const subtitle = isNGO ? words.ngoSubtitle : words.donorSubtitle
  const availableCount = donations.filter((d) => d.status === 'Available').length
  const stats = isNGO
    ? [
      { label: 'Available donations', value: availableCount.toString().padStart(2, '0'), change: '+12.8%', icon: ShoppingBasket },
      { label: 'Accepted requests', value: '08', change: '+8.2%', icon: CheckCircle2, tone: 'orange' },
      { label: 'Pending requests', value: '03', change: '+4.3%', icon: Clock3, tone: 'purple' },
      { label: 'Completed collections', value: '24', change: '+18.6%', icon: Bike, tone: 'blue' },
      { label: 'Food received', value: '168 kg', change: '+9.4%', icon: Sprout },
    ]
    : isAdmin
      ? [
        { label: 'Total users', value: '1,284', change: '+12.8%', icon: Users },
        { label: 'Total donors', value: '846', change: '+8.2%', icon: Utensils, tone: 'orange' },
        { label: 'Total NGOs', value: '438', change: '+18.6%', icon: Heart, tone: 'blue' },
        { label: 'Total donations', value: '3,842', change: '+14.1%', icon: ShoppingBasket },
        { label: 'Food redistributed', value: '18.4k kg', change: '+21.4%', icon: Sprout, tone: 'orange' },
        { label: 'Pending requests', value: '16', change: '+4.3%', icon: Clock3, tone: 'purple' },
      ]
      : [
        { label: 'Total donations', value: '128', change: '+12.8%', icon: Users },
        { label: 'Available surplus', value: '86 kg', change: '+8.2%', icon: Sprout, tone: 'orange' },
        { label: 'Accepted donations', value: '24', change: '+18.6%', icon: CheckCircle2, tone: 'blue' },
        { label: 'Completed donations', value: '96', change: '+14.1%', icon: PackageCheck },
        { label: 'Food waste prevented', value: '486 kg', change: '+21.4%', icon: TrendingDown, tone: 'purple' },
        { label: 'Pending requests', value: '03', change: '+4.3%', icon: Clock3, tone: 'orange' },
      ]
  return <>
    <div className="welcome-row"><div><div className="welcome-date"><span className="live-dot" /> {todayLabel} <span className="date-weather"><CloudSun size={14} /> 27° Bengaluru</span></div><h1>{title} <span className="wave">✳</span></h1><p>{subtitle}</p></div><button className="button button-primary" onClick={isNGO ? () => setPage('marketplace') : isAdmin ? () => setPage('admin') : onAdd}>{isNGO ? <Search size={16} /> : isAdmin ? <Users size={16} /> : <Plus size={17} />} {isNGO ? 'Find a donation' : isAdmin ? 'Manage accounts' : 'Add a donation'}</button></div>
    <div className={`stat-grid ${stats.length > 4 ? 'six-stats' : ''}`}>{stats.map((stat) => <StatCard key={stat.label} {...stat} />)}</div>
    <div className="dashboard-grid">
      <section className="panel donations-chart-panel"><div className="panel-heading"><div><h2>{isNGO ? 'Food received' : 'Food shared over time'}</h2><p>A little progress, day by day</p></div><button className="select-button">This week <ChevronDown size={14} /></button></div><div className="chart-legend"><span><i className="legend-dot legend-green" />Food shared</span><span><i className="legend-dot legend-orange" />Community need</span></div><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={weeklyData} margin={{ top: 10, right: 4, left: -21, bottom: 0 }}><defs><linearGradient id="sharedFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2E9B68" stopOpacity={0.17} /><stop offset="100%" stopColor="#2E9B68" stopOpacity={0} /></linearGradient><linearGradient id="needFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F4A340" stopOpacity={0.12} /><stop offset="100%" stopColor="#F4A340" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#edf0eb" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 11 }} dy={9} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 11 }} /><Tooltip content={<ChartTooltip />} /><Area type="monotone" dataKey="donations" name="Food shared" stroke="#27865a" strokeWidth={2.5} fill="url(#sharedFill)" /><Area type="monotone" dataKey="demand" name="Community need" stroke="#F0A039" strokeWidth={2} strokeDasharray="5 5" fill="url(#needFill)" /></AreaChart></ResponsiveContainer></div><div className="chart-summary"><span><span className="summary-icon summary-positive"><ArrowUpRight size={15} /></span><strong>+18.6%</strong> compared to last week</span><button onClick={() => setPage('analytics')}>View all analytics <ArrowRight size={14} /></button></div></section>
      <section className="panel category-panel"><div className="panel-heading"><div><h2>What we're sharing</h2><p>By food category</p></div><button className="more-button" aria-label="Category options"><Ellipsis size={19} /></button></div><div className="donut-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={categoryData} dataKey="value" innerRadius={66} outerRadius={88} paddingAngle={4} stroke="none" cornerRadius={5}>{categoryData.map((entry) => <Cell key={entry.name} fill={entry.fill} />)}</Pie><Tooltip formatter={(value) => [`${value}%`, 'of donations']} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>128</strong><span>donations</span></div></div><div className="category-legend">{categoryData.map((item) => <div key={item.name}><span><i style={{ background: item.fill }} />{item.name}</span><strong>{item.value}%</strong></div>)}</div></section>
      <section className="panel activity-panel"><div className="panel-heading"><div><h2>Recent activity</h2><p>Good things are happening</p></div><button className="text-action" onClick={() => setPage('tracking')}>View all <ArrowRight size={14} /></button></div><div className="activity-list">{activityData.map((a, i) => <div className="activity-item" key={a.title}><span className={`activity-icon activity-${a.icon}`}>{a.icon === 'check' ? <CheckCircle2 size={17} /> : a.icon === 'inbox' ? <PackageCheck size={17} /> : <Sparkles size={17} />}</span><div><strong>{a.title}</strong><small>{a.detail}</small><span className="activity-time">{a.time}</span></div><button className="activity-more" aria-label="Activity options"><Ellipsis size={17} /></button></div>)}</div></section>
      <section className="panel quick-panel"><div className="panel-heading"><div><h2>A good next step</h2><p>Little things make a big difference</p></div></div><button className="quick-action" onClick={isNGO ? () => setPage('marketplace') : isAdmin ? () => setPage('admin') : onAdd}><span className="quick-icon quick-green">{isAdmin ? <Users size={18} /> : isNGO ? <Search size={18} /> : <Plus size={18} />}</span><span><strong>{isNGO ? 'Browse nearby food' : isAdmin ? 'Review organisations' : 'List your surplus'}</strong><small>{isNGO ? 'Find something for your community' : isAdmin ? 'Verify and manage demo accounts' : 'Give extra food a happy home'}</small></span><ArrowRight size={16} /></button><button className="quick-action" onClick={onPredict}><span className="quick-icon quick-orange"><Sparkles size={18} /></span><span><strong>Plan with a little foresight</strong><small>Get a sample surplus prediction</small></span><ArrowRight size={16} /></button><div className="quick-impact-note"><Sprout size={15} /> Sample impact figures · illustrative demo data</div></section>
    </div>
    <section className="panel recent-donations-panel"><div className="panel-heading"><div><h2>{isNGO ? 'Fresh from nearby' : 'Your recent donations'}</h2><p>{isNGO ? 'Food that might be just right for you' : 'Your latest listings and their journey'}</p></div><button className="text-action" onClick={() => setPage(isNGO ? 'marketplace' : 'donations')}>See all <ArrowRight size={14} /></button></div><div className="recent-table"><div className="table-head"><span>FOOD & DONOR</span><span>QUANTITY</span><span>COLLECTION</span><span>STATUS</span><span /></div>{donations.slice(0, 3).map((d) => <div className="table-row" key={d.id}><div className="table-food"><img src={d.image} alt="" /><span><strong>{d.name}</strong><small>{d.donor}</small></span></div><span className="table-quantity">{d.quantity}</span><span className="table-deadline"><Clock3 size={14} /> {d.deadline}</span><span><span className={`status-pill status-${d.status.toLowerCase()}`}><i />{d.status}</span></span><button className="table-action" onClick={() => onDetails(d)} aria-label={`View ${d.name}`}><ArrowRight size={16} /></button></div>)}</div></section>
  </>
}

function PredictionPage({ notify }) {
  const [form, setForm] = useState({ food: 'Prepared meals', quantity: '60', sales: '42', day: 'Friday', month: 'August', weather: 'Warm & sunny', event: '' })
  const [results, setResults] = useState(false)
  const [error, setError] = useState('')
  function update(key, value) { setForm((current) => ({ ...current, [key]: value })) }
  function predict(e) { e.preventDefault(); if (!Number(form.quantity) || !Number(form.sales)) return setError('Enter valid numbers for quantity and previous sales.'); setError(''); setResults(true); notify('Sample prediction ready', 'Illustrative results based on the details you entered.') }
  return <><div className="page-heading"><div><div className="eyebrow"><span className="tiny-spark">✳</span> A LITTLE FORETHOUGHT</div><h1>Demand prediction</h1><p>Plan your kitchen and make more good meals count.</p></div><span className="demo-label"><Sparkles size={14} /> SAMPLE PREDICTION</span></div><div className="prediction-layout"><section className="panel prediction-form-panel"><div className="panel-heading"><div><h2>Tell us about your service</h2><p>We’ll create an illustrative estimate from your inputs.</p></div></div><form onSubmit={predict} className="prediction-form"><label className="form-label">Food category<select value={form.food} onChange={(e) => update('food', e.target.value)}><option>Prepared meals</option><option>Produce</option><option>Bakery</option><option>Dairy & fruit</option></select></label><div className="form-two-col"><label className="form-label">Quantity prepared<input type="number" min="1" value={form.quantity} onChange={(e) => update('quantity', e.target.value)} /><small>portions / servings</small></label><label className="form-label">Previous sales<input type="number" min="0" value={form.sales} onChange={(e) => update('sales', e.target.value)} /><small>similar service</small></label></div><div className="form-two-col"><label className="form-label">Day of the week<select value={form.day} onChange={(e) => update('day', e.target.value)}>{['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => <option key={day}>{day}</option>)}</select></label><label className="form-label">Month<select value={form.month} onChange={(e) => update('month', e.target.value)}>{['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((month) => <option key={month}>{month}</option>)}</select></label></div><label className="form-label">Weather conditions<select value={form.weather} onChange={(e) => update('weather', e.target.value)}><option>Warm & sunny</option><option>Cool & cloudy</option><option>Rainy</option><option>Hot</option></select></label><label className="form-label">Special events <span className="optional-text">OPTIONAL</span><input value={form.event} onChange={(e) => update('event', e.target.value)} placeholder="e.g. local festival, public holiday" /></label>{error && <div className="form-error">{error}</div>}<button className="button button-primary prediction-submit" type="submit"><Sparkles size={16} /> Create sample prediction</button><p className="prediction-disclaimer"><ShieldCheck size={14} /> For demonstration only. This is a sample estimate, not AI or professional advice.</p></form></section>
    <div className="prediction-results">{!results ? <div className="prediction-empty panel"><div className="empty-illustration"><Sparkles size={26} /></div><h2>Your estimate will appear here</h2><p>Fill in the service details to see an illustrative breakdown of expected demand and suggested surplus.</p><div className="prediction-empty-tip"><Zap size={15} /> Try adjusting the inputs to explore different scenarios.</div></div> : <><div className="prediction-result-header"><div><div className="eyebrow"><span className="tiny-spark">✳</span> YOUR SAMPLE ESTIMATE</div><h2>Here's a thoughtful starting point.</h2></div><span className="demo-label">DEMO DATA</span></div><div className="prediction-metrics"><div className="prediction-metric"><span>Expected demand</span><strong>{Math.round(Number(form.sales) * 1.05)}<small> servings</small></strong><i><TrendingUp size={14} /> Typical for {form.day}</i></div><div className="prediction-metric"><span>Estimated surplus</span><strong>{Math.max(0, Number(form.quantity) - Math.round(Number(form.sales) * 1.05))}<small> servings</small></strong><i><Sprout size={14} /> Could be shared</i></div><div className="prediction-metric metric-highlight"><span>Suggested to donate</span><strong>{Math.max(0, Math.round((Number(form.quantity) - Number(form.sales) * 1.05) * 0.9))}<small> servings</small></strong><i><Heart size={14} /> Ready to make a difference</i></div></div><section className="panel prediction-chart-panel"><div className="panel-heading"><div><h2>Prepared vs. estimated demand</h2><p>Sample comparison · servings</p></div></div><div className="prediction-chart"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={[{ name: 'Expected demand', value: Math.round(Number(form.sales) * 1.05) }, { name: 'Prepared', value: Number(form.quantity) }, { name: 'Suggested donation', value: Math.max(0, Math.round((Number(form.quantity) - Number(form.sales) * 1.05) * 0.9)) }]} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}><CartesianGrid stroke="#edf0eb" vertical={false} /><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#858e88', fontSize: 10 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 10 }} /><Tooltip /><Bar dataKey="value" name="Servings" fill="#27865a" radius={[6, 6, 0, 0]} barSize={35} /></ComposedChart></ResponsiveContainer></div></section><div className="risk-card"><span className="risk-icon"><CheckCircle2 size={18} /></span><div><strong>Low waste risk</strong><p>Based on your sample details, most portions are expected to find a home.</p></div><span className="risk-chip">LOW RISK</span></div><button className="button button-primary" onClick={() => notify('Prediction saved', 'Your sample estimate is saved for this demo session.')}><Check size={16} /> Save this estimate</button></>}</div></div></>
}

function AdvancedCharts() {
  const surplusData = weeklyData.map((item) => ({ day: item.day, surplus: Math.max(0, item.donations - item.demand) }))
  const collectionData = [{ name: 'Collected', value: 82, fill: '#234B37' }, { name: 'Remaining', value: 18, fill: '#E9A45B' }]
  return <section className="advanced-charts"><div className="advanced-charts-heading"><div><div className="eyebrow"><span className="tiny-spark">✳</span> MORE WAYS TO SEE THE IMPACT</div><h2>Sample trend views</h2></div><span className="demo-label">ILLUSTRATIVE DEMO DATA</span></div><div className="advanced-chart-grid"><section className="panel advanced-chart-card"><div className="panel-heading"><div><h2>Daily donations</h2><p>Sample quantity · last seven days</p></div></div><div className="small-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={weeklyData} margin={{ top: 8, right: 4, left: -22, bottom: 0 }}><CartesianGrid stroke="#edf0eb" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 9 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 9 }} /><Tooltip /><Bar dataKey="donations" name="Donations" fill="#6D966A" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div></section><section className="panel advanced-chart-card"><div className="panel-heading"><div><h2>Predicted vs actual demand</h2><p>Historical demo pattern · servings</p></div></div><div className="small-chart"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={weeklyData} margin={{ top: 8, right: 4, left: -22, bottom: 0 }}><CartesianGrid stroke="#edf0eb" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 9 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 9 }} /><Tooltip /><Line dataKey="demand" name="Estimated demand" stroke="#E9A45B" strokeWidth={2} dot={{ r: 3 }} /><Line dataKey="donations" name="Recorded donations" stroke="#234B37" strokeWidth={2} dot={{ r: 3 }} /></ComposedChart></ResponsiveContainer></div></section><section className="panel advanced-chart-card"><div className="panel-heading"><div><h2>Weekly surplus trend</h2><p>Donation volume above sample demand</p></div></div><div className="small-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={surplusData} margin={{ top: 8, right: 4, left: -22, bottom: 0 }}><defs><linearGradient id="surplusFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6D966A" stopOpacity={0.3} /><stop offset="100%" stopColor="#6D966A" stopOpacity={0.03} /></linearGradient></defs><CartesianGrid stroke="#edf0eb" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 9 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 9 }} /><Tooltip /><Area type="monotone" dataKey="surplus" name="Sample surplus" stroke="#6D966A" fill="url(#surplusFill)" /></AreaChart></ResponsiveContainer></div></section><section className="panel advanced-chart-card collection-chart-card"><div className="panel-heading"><div><h2>Collection progress</h2><p>Sample collected vs remaining</p></div></div><div className="collection-chart"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={collectionData} dataKey="value" innerRadius={52} outerRadius={72} paddingAngle={4} stroke="none">{collectionData.map((segment) => <Cell key={segment.name} fill={segment.fill} />)}</Pie><Tooltip formatter={(value) => [`${value}%`, 'of demo donations']} /><Legend verticalAlign="bottom" height={28} iconType="circle" wrapperStyle={{ fontSize: '9px' }} /></PieChart></ResponsiveContainer><div className="collection-chart-center"><strong>82%</strong><span>collected</span></div></div></section></div></section>
}

function AnalyticsPage({ notify }) {
  return <><div className="page-heading"><div><div className="eyebrow"><span className="tiny-spark">✳</span> EVERY GOOD THING COUNTS</div><h1>Impact & analytics</h1><p>A clearer view of the good we're doing, together.</p></div><button className="button button-outline" onClick={() => downloadCsv(notify)}><Download size={16} /> Download report</button></div><div className="stat-grid analytics-stats"><StatCard label="Meals supported" value="2,460" change="+18.6%" icon={Heart} /><StatCard label="Food redistributed" value="1,284 kg" change="+12.8%" icon={Sprout} tone="orange" /><StatCard label="Successful donations" value="640" change="+8.2%" icon={CheckCircle2} tone="blue" /><StatCard label="Waste reduction" value="486 kg" change="+21.4%" icon={TrendingDown} tone="purple" /></div><div className="analytics-grid"><section className="panel analytics-wide"><div className="panel-heading"><div><h2>Weekly food rescued</h2><p>Surplus shared against community demand</p></div><span className="select-button">Last 7 days <ChevronDown size={14} /></span></div><div className="chart-area analytics-chart"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={weeklyData} margin={{ top: 12, right: 9, left: -20, bottom: 0 }}><CartesianGrid stroke="#edf0eb" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 11 }} dy={9} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 11 }} /><Tooltip content={<ChartTooltip />} /><Bar dataKey="donations" name="Food rescued (kg)" fill="#2E9B68" radius={[5, 5, 0, 0]} barSize={26} /><Line dataKey="demand" name="Community demand" stroke="#F4A340" strokeWidth={2.5} dot={{ r: 4, fill: '#F4A340', strokeWidth: 0 }} /></ComposedChart></ResponsiveContainer></div></section><section className="panel analytics-category"><div className="panel-heading"><div><h2>Food by category</h2><p>Donations this month</p></div></div><div className="donut-wrap analytics-donut"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={categoryData} dataKey="value" innerRadius={61} outerRadius={83} paddingAngle={4} stroke="none" cornerRadius={5}>{categoryData.map((entry) => <Cell key={entry.name} fill={entry.fill} />)}</Pie><Tooltip formatter={(value) => [`${value}%`, 'share']} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>128</strong><span>donations</span></div></div><div className="category-legend">{categoryData.map((item) => <div key={item.name}><span><i style={{ background: item.fill }} />{item.name}</span><strong>{item.value}%</strong></div>)}</div></section><section className="panel donor-chart"><div className="panel-heading"><div><h2>Monthly redistribution</h2><p>Food rescued, in kilograms</p></div><button className="more-button" aria-label="More options"><Ellipsis size={19} /></button></div><div className="small-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={[{ m: 'Mar', kg: 192 }, { m: 'Apr', kg: 228 }, { m: 'May', kg: 196 }, { m: 'Jun', kg: 286 }, { m: 'Jul', kg: 310 }, { m: 'Aug', kg: 358 }]} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}><CartesianGrid stroke="#edf0eb" vertical={false} /><XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 10 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 10 }} /><Tooltip /><Bar dataKey="kg" name="Kg rescued" fill="#2E9B68" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div></section><section className="panel impact-note-panel"><div className="impact-note-art"><Sprout size={23} /></div><div className="eyebrow">YOUR GOOD, GROWING</div><h2>Every kilogram tells a story.</h2><p>The food shared by your community this month is the equivalent of keeping <strong>~1,070 kg of CO₂e</strong> out of the atmosphere.</p><span className="sample-note">Illustrative estimate based on sample data.</span></section></div></>
}

function TrackingPage({ donations, setDonations, notify }) {
  const active = donations.filter((d) => ['Requested', 'Accepted', 'Ready for Pickup', 'Collected', 'Completed'].includes(d.status))
  const [selected, setSelected] = useState(active[0]?.id || donations[0]?.id)
  const [otp, setOtp] = useState('')
  const [otpError, setOtpError] = useState('')
  const current = donations.find((d) => d.id === selected) || donations[0]
  const stages = ['Donation created', 'Request accepted', 'Pickup scheduled', 'Ready for pickup', 'Collected']
  const progressByStatus = { Available: 0, Requested: 1, Accepted: 2, 'Ready for Pickup': 3, Collected: 4, Completed: 4, Rejected: 0 }
  const progress = progressByStatus[current?.status] || 0
  function advance() {
    if (!current) return
    if (current.status === 'Requested') {
      setDonations((prev) => prev.map((d) => d.id === current.id ? { ...d, status: 'Accepted', receiver: 'Sunrise Shelter' } : d))
      notify('Donation accepted', `${current.name} is accepted by Sunrise Shelter.`)
    } else if (current.status === 'Accepted') {
      setDonations((prev) => prev.map((d) => d.id === current.id ? { ...d, status: 'Ready for Pickup' } : d))
      notify('Pickup is ready', `${current.name} is ready for its scheduled collection.`)
    } else if (current.status === 'Collected' || current.status === 'Completed') {
      notify('Already collected', 'This handover is complete in the demo.')
    } else {
      notify('Next step', 'A receiver must accept this donation before pickup can be scheduled.')
    }
  }
  function verifyOtp(event) {
    event.preventDefault()
    if (otp.trim() !== '4826') {
      setOtpError('That demo code is not correct. Use the code shown in pickup details.')
      return
    }
    setOtpError('')
    setDonations((prev) => prev.map((d) => d.id === current.id ? { ...d, status: 'Collected', collectedBy: 'Sunrise Shelter' } : d))
    notify('Handover confirmed', `${current.name} was marked collected using demo OTP 4826.`)
  }
  if (!current) return <EmptyState title="No collections to track yet" detail="Accept a donation from the marketplace to start a demo collection." />
  if (current.status === 'Ready for Pickup') return <><div className="page-heading"><div><div className="eyebrow"><span className="tiny-spark">✳</span> DEMO HANDOVER</div><h1>Confirm food collection</h1><p>{current.name} · {current.location}</p></div><span className="demo-label">NO SMS IS SENT</span></div><section className="panel otp-handover"><div className="pickup-icon"><ShieldCheck size={20} /></div><h2>Verify the handover</h2><p>Ask the donor for the demo code, then confirm the food has been collected safely.</p><div className="otp-demo-code">4826 <small>Demo OTP for this session</small></div><form className="otp-form" onSubmit={verifyOtp}><label className="form-label">4-digit handover code<input inputMode="numeric" maxLength="4" value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, ''))} placeholder="Enter code" required /></label>{otpError && <div className="form-error">{otpError}</div>}<button className="button button-primary" type="submit"><CheckCircle2 size={16} /> Verify and mark collected</button></form><small className="otp-disclaimer">Frontend demonstration only · no real OTP delivery or live collection tracking.</small></section></>
  return <><div className="page-heading"><div><div className="eyebrow"><span className="tiny-spark">✳</span> EVERY STEP, A LITTLE CLOSER</div><h1>Collection tracking</h1><p>Follow your food from a good idea to a shared meal.</p></div><button className="button button-outline" onClick={() => notify('QR code ready', 'Demo pickup code: VRD-2408. Show this at collection.')}>▦ <span>Show pickup QR</span></button></div><div className="tracking-layout"><section className="panel tracking-main"><div className="tracking-top"><div><span className="status-pill status-requested"><i /> IN PROGRESS</span><h2>{current?.name || 'Garden bowls donation'}</h2><p>{current?.donor || 'The Greenhouse Café'} <span>·</span> Today, 11:30 AM</p></div><button className="icon-button"><Ellipsis size={19} /></button></div><div className="tracking-map"><div className="map-grid" /><div className="map-route"><span className="map-point map-origin"><Utensils size={15} /></span><span className="map-dashes" /><span className="map-point map-destination"><Heart size={15} /></span></div><span className="map-label map-label-origin">{current?.location || 'Indiranagar, Bengaluru'}</span><span className="map-label map-label-destination">Sunrise Shelter</span><div className="map-eta"><Bike size={15} /><span><strong>12 min</strong> pickup route</span></div></div><div className="tracking-timeline"><h3>Donation journey</h3>{stages.map((s, i) => <div className={`timeline-step ${i < progress ? 'timeline-done' : ''} ${i === progress ? 'timeline-current' : ''}`} key={s}><span className="timeline-node">{i < progress ? <Check size={13} /> : i === progress ? <span /> : null}</span><div className="timeline-copy"><strong>{s}</strong><small>{i === 0 ? 'Today, 10:42 AM · The Greenhouse Café' : i === 1 ? 'Today, 11:05 AM · Sunrise Shelter' : i === 2 ? 'Awaiting pickup confirmation' : i === 3 ? 'The food is on its way' : 'A good meal, right where it belongs'}</small></div>{i === progress && <span className="current-step-label">CURRENT</span>}</div>)}</div><button className="button button-primary tracking-advance" onClick={advance}>{progress >= 4 ? 'Journey complete' : `Demo: mark "${stages[progress + 1]}"`} {progress < 4 && <ArrowRight size={15} />}</button></section><aside className="tracking-side"><section className="panel pickup-card"><div className="panel-heading"><div><h2>Pickup details</h2><p>Collection reference</p></div><span className="pickup-icon"><ClipboardCheck size={17} /></span></div><div className="pickup-qr"><div className="fake-qr">{Array.from({ length: 49 }, (_, i) => <i key={i} style={{ opacity: [0, 1, 2, 5, 6, 7, 8, 12, 14, 16, 20, 22, 24, 28, 30, 32, 36, 38, 40, 42, 43, 44, 46, 48].includes(i) || (i * 13 + 7) % 5 === 0 ? 1 : 0.1 }} />)}</div><strong>VRD-2408</strong><small>Demo QR · valid for this session</small></div><div className="pickup-detail"><span>Collection window</span><strong><Clock3 size={14} /> Today, 12:00 – 1:00 PM</strong></div><div className="pickup-detail"><span>Pickup address</span><strong><MapPin size={14} /> 24 12th Main, Indiranagar</strong></div><button className="button button-outline full-width" onClick={() => notify('Collection contact', 'The Greenhouse Café · +91 98765 43210 (demo contact)')}><MessageCircle size={15} /> Contact donor</button></section><section className="safety-inline"><ShieldCheck size={18} /><div><strong>Food safety first</strong><p>Keep this donation in a cool, clean place until pickup.</p><button onClick={() => notify('Safety checklist', 'Check temperature, packaging integrity and collection deadline before pickup.')}>View safety checklist <ArrowRight size={13} /></button></div></section></aside></div></>
}

function SafetyPage({ donations, notify }) {
  const [checks, setChecks] = useState([true, true, false, false])
  const items = ['Food is packaged in clean, food-safe containers', 'Preparation time and ingredients are recorded', 'Storage temperature is appropriate for this food', 'Collection is scheduled before the deadline']
  return <><div className="page-heading"><div><div className="eyebrow"><span className="tiny-spark">✳</span> CARE AT EVERY STEP</div><h1>Food safety</h1><p>Simple checks to keep every shared meal safe and nourishing.</p></div><span className="safety-status-label"><ShieldCheck size={15} /> SAFETY GUIDANCE</span></div><div className="safety-layout"><section className="panel safety-check-panel"><div className="panel-heading"><div><h2>Donation safety checklist</h2><p>Mark each item before handing food over.</p></div><span className="check-progress">{checks.filter(Boolean).length}/{checks.length}</span></div><div className="safety-list">{items.map((item, i) => <button className={`safety-check-row ${checks[i] ? 'safety-checked' : ''}`} key={item} onClick={() => setChecks((prev) => prev.map((c, j) => j === i ? !c : c))}><span className="check-box">{checks[i] && <Check size={13} />}</span><span>{item}</span>{checks[i] && <span className="check-status">CHECKED</span>}</button>)}</div><div className="safety-check-progress"><div><span style={{ width: `${checks.filter(Boolean).length * 25}%` }} /></div><small>{checks.filter(Boolean).length === 4 ? 'All set — this donation is ready for collection.' : `${4 - checks.filter(Boolean).length} checks left before collection.`}</small></div></section><section className="panel expiry-panel"><div className="panel-heading"><div><h2>Collection deadlines</h2><p>Keep an eye on these time windows.</p></div><Clock3 size={17} /></div>{donations.slice(0, 3).map((d, i) => <div className="expiry-row" key={d.id}><img src={d.image} alt="" /><div><strong>{d.name}</strong><small>{d.donor}</small></div><span className={`expiry-time ${i === 2 ? 'expiry-soon' : ''}`}><Clock3 size={13} />{d.deadline}</span></div>)}<button className="text-action" onClick={() => notify('Deadline reminders', 'Reminder preferences are managed in Settings.')}>Manage reminders <ArrowRight size={14} /></button></section><div className="safety-guidance"><div className="guidance-icon"><ShieldCheck size={22} /></div><div><div className="eyebrow">A GENTLE REMINDER</div><h2>When in doubt, don't share it.</h2><p>Only offer food that has been handled and stored safely. Follow your local food safety guidelines, clearly label allergens, and never donate food past its safe consumption window.</p><button className="text-link" onClick={() => notify('Food safety guidance', 'This demo provides general reminders only. Follow your local food safety authority for requirements.')}>Read our food safety notes <ArrowRight size={15} /></button></div></div></div></>
}

function DonationsPage({ donations, onDetails, onAdd }) {
  const [filter, setFilter] = useState('All')
  const filtered = donations.filter((d) => filter === 'All' || d.status === filter)
  return <><div className="page-heading"><div><div className="eyebrow"><span className="tiny-spark">✳</span> YOUR FOOD, FINDING ITS WAY</div><h1>My donations</h1><p>Keep track of everything you've shared with your community.</p></div><button className="button button-primary" onClick={onAdd}><Plus size={17} /> Add a donation</button></div><div className="table-filter-row"><div className="tab-filters">{['All', 'Available', 'Requested', 'Accepted', 'Ready for Pickup', 'Collected', 'Completed', 'Rejected'].map((f) => <button key={f} onClick={() => setFilter(f)} className={filter === f ? 'tab-filter-active' : ''}>{f}<span>{f === 'All' ? donations.length : donations.filter((d) => d.status === f).length}</span></button>)}</div><button className="button button-outline" onClick={() => window.print()}><Download size={15} /> Export list</button></div><section className="panel donations-table-panel"><div className="recent-table"><div className="table-head donation-table-head"><span>FOOD & CATEGORY</span><span>QUANTITY</span><span>DEADLINE</span><span>STATUS</span><span /></div>{filtered.length ? filtered.map((d) => <div className="table-row" key={d.id}><div className="table-food"><img src={d.image} alt="" /><span><strong>{d.name}</strong><small>{d.category} · {d.donor}</small></span></div><span className="table-quantity">{d.quantity}</span><span className="table-deadline"><Clock3 size={14} /> {d.deadline}</span><span><span className={`status-pill status-${d.status.toLowerCase().replaceAll(' ', '-')}`}><i />{d.status}</span></span><button className="table-action" onClick={() => onDetails(d)} aria-label={`View ${d.name}`}><ArrowRight size={16} /></button></div>) : <div className="inline-empty"><PackageCheck size={22} /><strong>No donations in this category yet.</strong></div>}</div></section><div className="donation-summary"><span><Sprout size={16} /> Sample impact figures are illustrative for this demo.</span><span>Every little bit matters <Heart size={14} fill="currentColor" /></span></div></>
}

function ProfilePage({ role, email, notify }) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(role === 'NGO / receiver' ? 'Sunrise Shelter' : role === 'Administrator' ? 'Verdant administrator' : 'Sahana Rao')
  return <><div className="page-heading"><div><div className="eyebrow"><span className="tiny-spark">✳</span> A LITTLE ABOUT YOU</div><h1>My profile</h1><p>Keep your community details up to date.</p></div><button className="button button-primary" onClick={() => { setEditing(!editing); if (editing) notify('Profile saved', 'Your demo profile changes have been saved locally.') }}>{editing ? <><Check size={16} /> Save changes</> : 'Edit profile'}</button></div><div className="profile-layout"><section className="panel profile-card"><div className="profile-cover"><span className="profile-big-avatar">{role === 'NGO / receiver' ? 'S' : 'S'}</span></div><div className="profile-content"><span className="profile-role">{role}</span><h2>{editing ? <input value={name} onChange={(e) => setName(e.target.value)} /> : name}</h2><p><MapPin size={14} /> Indiranagar, Bengaluru</p><div className="profile-divider" /><div className="profile-info-row"><span>Email address</span><strong>{email}</strong></div><div className="profile-info-row"><span>Member since</span><strong>Demo account</strong></div><div className="profile-info-row"><span>Community impact</span><strong className="profile-impact"><Sprout size={14} /> 128 donations shared</strong></div><button className="button button-outline full-width" onClick={() => notify('Verification status', 'Your demo organisation profile is verified for presentation purposes.')}><ShieldCheck size={15} /> Organisation verified <CheckCircle2 size={14} /></button></div></section><section className="panel profile-side"><div className="panel-heading"><div><h2>Your community</h2><p>Good things happen when we're connected.</p></div></div><div className="community-callout"><div className="community-avatar-stack"><i>H</i><i>S</i><i>G</i><i>+9</i></div><div><strong>12 community partners</strong><small>Sharing good food around Bengaluru</small></div></div><div className="profile-impact-stat"><span className="profile-stat-icon"><Heart size={17} /></span><span><strong>2,460 meals</strong><small>supported by your community</small></span><ArrowUpRight size={17} /></div><div className="profile-impact-stat"><span className="profile-stat-icon profile-orange"><Sprout size={17} /></span><span><strong>486 kg saved</strong><small>from going to waste this year</small></span><ArrowUpRight size={17} /></div></section></div></>
}

function SettingsPage({ notify }) {
  const [settings, setSettings] = useState({ donation: true, request: true, impact: false, weekly: true })
  const entries = [['donation', 'New donation activity', 'When someone requests your listed food'], ['request', 'Request updates', 'When a request is accepted or updated'], ['impact', 'Impact milestones', 'Celebrate your community contributions'], ['weekly', 'Weekly digest', 'A little roundup of good things each week']]
  return <><div className="page-heading"><div><div className="eyebrow"><span className="tiny-spark">✳</span> MAKE VERDANT YOURS</div><h1>Settings</h1><p>Choose how you stay in the loop.</p></div><button className="button button-outline" onClick={() => notify('Settings saved', 'Your notification preferences are saved for this demo session.')}><Check size={15} /> Save preferences</button></div><div className="settings-layout"><section className="panel settings-panel"><div className="panel-heading"><div><h2>Notifications</h2><p>Choose the notes you’d like to receive.</p></div><Bell size={17} /></div>{entries.map(([key, title, text]) => <div className="setting-row" key={key}><div><strong>{title}</strong><small>{text}</small></div><button className={`toggle ${settings[key] ? 'toggle-on' : ''}`} role="switch" aria-checked={settings[key]} aria-label={title} onClick={() => setSettings((s) => ({ ...s, [key]: !s[key] }))}><span /></button></div>)}</section><section className="panel settings-panel"><div className="panel-heading"><div><h2>Privacy & account</h2><p>Simple controls for your account.</p></div><ShieldCheck size={17} /></div><button className="settings-action" onClick={() => notify('Password update', 'Password updates are not connected in this frontend demo.')}><span><strong>Change password</strong><small>Last updated when you joined</small></span><ChevronRight size={16} /></button><button className="settings-action" onClick={() => notify('Privacy preferences', 'Your data stays in this browser session in the demo. No backend is connected.')}><span><strong>Privacy preferences</strong><small>Manage your data and visibility</small></span><ChevronRight size={16} /></button><button className="settings-action" onClick={() => notify('Help & support', 'Reach the demo team at hello@verdant.example')}><span><strong>Help & support</strong><small>We're here if you need a hand</small></span><ChevronRight size={16} /></button></section></div></>
}

function AdminPage({ donations, notify }) {
  const [users, setUsers] = useState([{ name: 'The Greenhouse Café', type: 'Food donor', location: 'Indiranagar', status: 'Verified' }, { name: 'Sunrise Shelter', type: 'NGO / receiver', location: 'Domlur', status: 'Verified' }, { name: 'Harvest & Co.', type: 'Food donor', location: 'Koramangala', status: 'Pending' }, { name: 'Hope Kitchen', type: 'NGO / receiver', location: 'Jayanagar', status: 'Verified' }])
  return <><div className="page-heading"><div><div className="eyebrow"><span className="tiny-spark">✳</span> THE GOOD, AT A GLANCE</div><h1>Platform overview</h1><p>Thank you for helping this community of care grow.</p></div><button className="button button-outline" onClick={() => downloadCsv(notify)}><Download size={16} /> Download report</button></div><div className="stat-grid six-stats"><StatCard label="Total users" value="1,284" change="+12.8%" icon={Users} /><StatCard label="Total donors" value="846" change="+8.2%" icon={Utensils} tone="orange" /><StatCard label="Total NGOs" value="438" change="+18.6%" icon={Heart} tone="blue" /><StatCard label="Total donations" value="3,842" change="+14.1%" icon={ShoppingBasket} /><StatCard label="Food redistributed" value="18.4k kg" change="+21.4%" icon={Sprout} tone="orange" /><StatCard label="Pending requests" value="16" change="+4.3%" icon={Clock3} tone="purple" /></div><div className="admin-grid"><section className="panel admin-chart-panel"><div className="panel-heading"><div><h2>Community activity</h2><p>Donations across the last seven days</p></div><span className="select-button">This week <ChevronDown size={14} /></span></div><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={weeklyData} margin={{ top: 10, right: 4, left: -21, bottom: 0 }}><CartesianGrid stroke="#edf0eb" vertical={false} /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 11 }} dy={9} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#969e98', fontSize: 11 }} /><Tooltip content={<ChartTooltip />} /><Area type="monotone" dataKey="donations" name="Donations" stroke="#27865a" strokeWidth={2.5} fill="#e1f1e7" /></AreaChart></ResponsiveContainer></div></section><section className="panel admin-health"><div className="panel-heading"><div><h2>Platform health</h2><p>Everything's in good shape</p></div><span className="health-check"><Check size={14} /></span></div><div className="health-row"><span>Verified organisations</span><strong>96.4%</strong><i><span style={{ width: '96%' }} /></i></div><div className="health-row"><span>Successful collections</span><strong>92.8%</strong><i><span style={{ width: '92%' }} /></i></div><div className="health-row"><span>Requests resolved</span><strong>88.2%</strong><i><span style={{ width: '88%' }} /></i></div><button className="text-action" onClick={() => notify('Platform report', 'A demo report with sample aggregate data is ready to download from Analytics.')}>View platform report <ArrowRight size={14} /></button></section><section className="panel admin-users"><div className="panel-heading"><div><h2>Organisation directory</h2><p>Keep an eye on our growing community</p></div><button className="text-action" onClick={() => notify('Organisation directory', 'Showing 4 sample organisations from the demo directory.')}>View all <ArrowRight size={14} /></button></div><div className="recent-table"><div className="table-head admin-table-head"><span>ORGANISATION</span><span>ROLE</span><span>LOCATION</span><span>STATUS</span><span /></div>{users.map((u) => <div className="table-row" key={u.name}><div className="org-cell"><span className="org-avatar">{u.name.charAt(0)}</span><strong>{u.name}</strong></div><span className="org-role">{u.type}</span><span className="org-location"><MapPin size={13} />{u.location}</span><span className={`status-pill ${u.status === 'Verified' ? 'status-available' : 'status-pending'}`}><i />{u.status}</span><button className="table-action" onClick={() => { if (u.status === 'Pending') { setUsers((current) => current.map((user) => user.name === u.name ? { ...user, status: 'Verified' } : user)); notify('Organisation verified', `${u.name} is now verified in this local demo.`) } else { notify('Organisation details', `Viewing demo profile for ${u.name}.`) } }} aria-label={`Manage ${u.name}`}><ArrowRight size={15} /></button></div>)}</div></section></div></>
}

function EmptyState({ title, detail, onReset }) {
  return <div className="empty-state"><span><ShoppingBasket size={24} /></span><h2>{title}</h2><p>{detail}</p>{onReset && <button className="button button-outline" onClick={onReset}>Clear filters</button>}</div>
}

function Modal({ title, onClose, children, size = '' }) {
  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}><section className={`modal-card ${size}`} role="dialog" aria-modal="true" aria-label={title}><div className="modal-heading"><h2>{title}</h2><button className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={19} /></button></div>{children}</section></div>
}

function DonationModal({ onClose, onSave }) {
  const [form, setForm] = useState({ name: '', category: 'Prepared meals', quantity: '', prep: '', location: '', deadline: '', description: '' })
  const [error, setError] = useState('')
  function submit(e) { e.preventDefault(); if (form.name.trim().length < 3) return setError('Please add a food name (at least 3 characters).'); if (!Number(form.quantity) || Number(form.quantity) < 1) return setError('Add a valid quantity greater than zero.'); if (!form.prep) return setError('Please enter when the food was prepared.'); if (form.location.trim().length < 3) return setError('Please add a pickup location.'); if (!form.deadline) return setError('Please set a collection deadline.'); if (new Date(form.deadline).getTime() <= Date.now()) return setError('Collection deadline must be in the future.'); onSave(form) }
  return <Modal title="Share a little good" onClose={onClose}><p className="modal-description">Tell your neighbours what you'd love to pass along.</p><form className="modal-form" onSubmit={submit}><label className="form-label">What food are you sharing?<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Fresh vegetable bowls" /></label><div className="form-two-col"><label className="form-label">Category<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option>Prepared meals</option><option>Produce</option><option>Bakery</option><option>Dairy & fruit</option></select></label><label className="form-label">Quantity<input required type="number" min="1" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} placeholder="e.g. 20" /></label></div><div className="form-two-col"><label className="form-label">Preparation time<input required type="datetime-local" value={form.prep} onChange={(e) => setForm({ ...form, prep: e.target.value })} /></label><label className="form-label">Pickup location<input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Area, city" /></label></div><label className="form-label">Collection deadline<input required type="datetime-local" min={form.prep || undefined} value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} /></label><label className="form-label">A little more detail <span className="optional-text">OPTIONAL</span><textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Ingredients, storage notes, allergens..." /></label>{error && <div className="form-error">{error}</div>}<div className="modal-actions"><button className="button button-quiet" type="button" onClick={onClose}>Maybe later</button><button className="button button-primary" type="submit">List this food <ArrowRight size={15} /></button></div><p className="modal-footnote"><ShieldCheck size={14} /> Demo listings and collection details remain in this session.</p></form></Modal>
}

function DonationDetails({ donation, onClose, onRequest, onReject, onAssignBackup, isOwner, canManage }) {
  const canAccept = canManage && ['Available', 'Requested'].includes(donation.status)
  return <Modal title="A little more about this food" onClose={onClose} size="modal-large"><div className="detail-layout"><img src={donation.image} alt={donation.name} /><div className="detail-content"><span className="food-category">{donation.category}</span><h2>{donation.name}</h2><p>{donation.description || 'Freshly prepared and ready to be shared with a neighbour.'}</p><div className="detail-quantity"><strong>{donation.quantity}</strong><span>·</span><span>{donation.servings} servings</span></div><div className="detail-info"><span><Users size={15} /> Donated by <strong>{donation.donor}</strong></span><span><MapPin size={15} />{donation.location}</span><span><Clock3 size={15} />Prepared at {donation.prep}</span><span><Clock3 size={15} />Storage <strong>{donation.storage || 'Keep chilled and sealed'}</strong></span><span><Clock3 size={15} />Collect by <strong>{donation.deadline}</strong></span></div><div className="safety-note"><ShieldCheck size={16} /><span>Food safety reminder: confirm packaging and collection time before pickup. Demo guidance only.</span></div>{donation.status === 'Rejected' && donation.backupReceiver && <div className="backup-match backup-detail"><ShieldCheck size={14} /> Emergency alternative: <strong>{donation.backupReceiver}</strong><button onClick={() => onAssignBackup(donation)}>Assign receiver</button></div>}{canAccept ? <div className="detail-actions"><button className="button button-primary full-width" onClick={() => onRequest(donation)}><Check size={15} />Accept donation</button>{donation.status === 'Requested' && <button className="button button-outline full-width" onClick={() => onReject(donation)}>Reject & find backup</button>}</div> : <button className="button button-outline full-width" disabled>{isOwner ? 'Your food listing' : donation.status}</button>}</div></div></Modal>
}

function Notifications({ onClose, notify }) {
  return <div className="notification-popover"><div className="notification-heading"><div><strong>Good things happening</strong><small>You’re all caught up</small></div><button className="icon-button" aria-label="Close notifications" onClick={onClose}><X size={17} /></button></div>{activityData.map((item, i) => <button className="notification-item" key={item.title} onClick={() => { notify('Activity opened', item.detail); onClose() }}><span className={`activity-icon activity-${item.icon}`}>{i === 0 ? <CheckCircle2 size={16} /> : i === 1 ? <PackageCheck size={16} /> : <Sparkles size={16} />}</span><span><strong>{item.title}</strong><small>{item.detail}</small><i>{item.time}</i></span></button>)}<button className="notification-footer" onClick={() => { onClose(); notify('You’re all caught up', 'You have no unread notifications in this demo.') }}>Mark all as read <Check size={14} /></button></div>
}

function downloadCsv(notify) {
  const rows = [['Month', 'Food redistributed (kg)', 'Meals supported'], ['March', 192, 360], ['April', 228, 420], ['May', 196, 384], ['June', 286, 512], ['July', 310, 580], ['August', 358, 640]]
  const csv = rows.map((row) => row.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = 'verdant-impact-report.csv'
  link.click()
  URL.revokeObjectURL(link.href)
  notify('Report downloaded', 'Your sample impact report is ready as a CSV file.')
}

function App(){
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [page, setPage] = useState('landing')
  const [authType, setAuthType] = useState('login')
  const [role, setRole] = useState('Food donor')
  const [identity, setIdentity] = useState(null)
  const [language, setLanguage] = useState('English')
  const [donations, setDonations] = useState(initialDonations)
  const [modal, setModal] = useState(null)
  const [selectedDonation, setSelectedDonation] = useState(null)
  const [toast, setToast] = useState(null)
  const [mobileSidebar, setMobileSidebar] = useState(false)
  const [globalSearch, setGlobalSearch] = useState('')
  useEffect(() => {
  async function loadDonations() {
    try {
      const result = await getDonations();

      if (result.success) {
        const savedDonations = result.donations.map((d) => ({
          ...d,
          name: d.foodName,
          donor: d.donorName,
          deadline: d.expiryTime,
          image: foodImages.meal,
          category: d.category || 'Prepared meals',
          servings: Number(d.quantity) || 0,
          prep: '',
          description: ''
        }));

        setDonations(savedDonations);
      }
    } catch (error) {
      console.error('Failed to load donations:', error);
    }
  }

  loadDonations();
}, []);
  function notify(title, message) { setToast({ title, message }); window.clearTimeout(window.toastTimer); window.toastTimer = window.setTimeout(() => setToast(null), 4200) }
  function openAuth(type = 'login') { setAuthType(type); setPage('auth') }
  function finishAuth(nextRole, name, email) {
    setRole(nextRole)
    setIdentity({ name, email })
    setPage('overview')
    notify('Welcome to Verdant', `Good to have you here, ${name}. This is your demo workspace.`)
  }
  function logout() {
    setIdentity(null)
    setRole('Food donor')
    setGlobalSearch('')
    setPage('landing')
    notify('You have logged out', 'Your demo session has ended.')
  }
 
async function saveDonation(form) {
  try {
    const result = await addDonation({
      foodName: form.name,
      category: form.category,
      quantity: form.quantity,
      donorName: identity?.name || 'The Greenhouse Café',
      location: form.location,
      expiryTime: form.deadline
    });

    if (!result.success) {
      throw new Error(result.message || 'Donation failed');
    }

    const deadline = new Date(form.deadline);
    const dateLabel = Number.isNaN(deadline.getTime())
      ? form.deadline
      : `${deadline.toLocaleDateString('en-US', { weekday: 'short' })}, ${deadline.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;

    const preparation = new Date(form.prep);
    const prepLabel = Number.isNaN(preparation.getTime())
      ? form.prep
      : preparation.toLocaleString('en-IN', { weekday: 'short', hour: 'numeric', minute: '2-digit' });

    const added = {
      id: result.id,
      name: form.name,
      category: form.category,
      quantity: `${form.quantity} ${form.category === 'Prepared meals' ? 'portions' : form.category === 'Produce' ? 'kg' : 'items'}`,
      servings: Number(form.quantity),
      donor: identity?.name || 'The Greenhouse Café',
      location: form.location,
      prep: prepLabel,
      deadline: dateLabel,
      status: 'Available',
      storage: form.category === 'Dairy & fruit' ? 'Keep chilled' : 'Keep sealed in a clean, cool place',
      image: form.category === 'Bakery' ? foodImages.bread : form.category === 'Produce' ? foodImages.vegetables : form.category === 'Dairy & fruit' ? foodImages.fruit : foodImages.meal,
      description: form.description
    };

    setDonations(current => [added, ...current]);
    setModal(null);
    setPage('donations');
    notify('Donation saved!', 'Your food donation has been added successfully.');

  } catch (error) {
    console.error(error);
    notify('Donation failed', error.message);
  }
}

 
async function requestDonation(donation) {
  if (!donation || !['Available', 'Requested'].includes(donation.status)) return;

  try {
    await updateDonation(donation.id, 'Collected');

    const receiver = identity?.name || 'Sunrise Shelter';

    setDonations((current) =>
      current.map((d) =>
        d.id === donation.id
          ? { ...d, status: 'Accepted', receiver }
          : d
      )
    );

    setModal(null);
    notify('Donation accepted', `${donation.name} is reserved for ${receiver}.`);

  } catch (error) {
    console.error(error);
    notify('Update failed', error.message);
  }
}

async function rejectDonation(donation) {
  if (!donation) return;

  try {
    await updateDonation(donation.id, 'Rejected');

    setDonations((current) =>
      current.map((d) =>
        d.id === donation.id
          ? {
              ...d,
              status: 'Rejected',
              rejectedBy: identity?.name || 'Sunrise Shelter',
              backupReceiver: 'Hope Kitchen',
              backupLocation: 'Jayanagar, Bengaluru'
            }
          : d
      )
    );

    setModal(null);
    notify('Backup receiver found', `Hope Kitchen is a nearby alternative for ${donation.name}.`);

  } catch (error) {
    console.error(error);
    notify('Update failed', error.message);
  }
}

   
async function assignBackup(donation) {
  if (!donation) return;

  try {
    await updateDonation(donation.id, 'Collected');

    setDonations((current) =>
      current.map((d) =>
        d.id === donation.id
          ? {
              ...d,
              status: 'Accepted',
              receiver: donation.backupReceiver,
              backupReceiver: undefined
            }
          : d
      )
    );

    setModal(null);
    notify(
      'Alternative receiver assigned',
      `${donation.backupReceiver} is assigned to collect ${donation.name}.`
    );

  } catch (error) {
    console.error(error);
    notify('Update failed', error.message);
  }
}

  function openDetails(donation) { setSelectedDonation(donation); setModal('details') }
  function showPrediction() { setPage('prediction') }
  function backToHome(nextType) { if (nextType) { setAuthType(nextType); return } setPage('landing') }
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    const targets = document.querySelectorAll('.landing .hero-section, .landing .hero-photo, .landing .section-pad, .landing .visual-story-card, .landing .visual-story-card img, .landing .mission-image-wrap > img, .landing .feature-photo-grid > img, .landing .impact-banner-image img, .step-card, .testimonial, .food-card, .app-content .panel, .stat-card')
    targets.forEach((target) => {
      target.classList.add('reveal-target')
      observer.observe(target)
    })
    return () => observer.disconnect()
  }, [page, donations.length])
  if (page === 'landing') return <Landing onEnter={openAuth} />
  if (page === 'auth' && authType === 'register') return <RegistrationPage onBack={backToHome} onSwitch={setAuthType} onFinish={finishAuth} />
  if (page === 'auth') return <AuthPage onBack={backToHome} onFinish={finishAuth} />

  const titleMap = translations[language]
  function renderPage() {
    if (page === 'overview') return <Dashboard role={role} donations={donations} setPage={setPage} onAdd={() => setModal('add')} onPredict={showPrediction} onDetails={openDetails} onRequest={requestDonation} language={language} />
    if (page === 'marketplace') return <Marketplace donations={donations} onDetails={openDetails} onRequest={requestDonation} onReject={rejectDonation} onAssignBackup={assignBackup} role={role} />
    if (page === 'donations') return <DonationsPage donations={donations} onDetails={openDetails} onAdd={() => setModal('add')} />
    if (page === 'prediction') return <PredictionPage notify={notify} />
    if (page === 'analytics') return <AnalyticsPage notify={notify} />
    if (page === 'safety') return <SafetyPage donations={donations} notify={notify} />
    if (page === 'tracking') return <TrackingPage donations={donations} setDonations={setDonations} notify={notify} />
    if (page === 'profile') return <ProfilePage role={role} email={identity?.email || ''} notify={notify} />
    if (page === 'settings') return <SettingsPage notify={notify} />
    if (page === 'admin') return <AdminPage donations={donations} notify={notify} />
    return <Dashboard role={role} donations={donations} setPage={setPage} onAdd={() => setModal('add')} onPredict={showPrediction} onDetails={openDetails} onRequest={requestDonation} language={language} />
  }
  return <div className="app-shell"><Sidebar page={page} setPage={setPage} role={role} open={mobileSidebar} onClose={() => setMobileSidebar(false)} onLanding={() => setPage('landing')} onLogout={logout} language={language} onLanguageChange={setLanguage} userName={identity?.name} /><div className="main-column"><header className="topbar"><div className="topbar-left"><button className="icon-button mobile-menu dashboard-menu" aria-label="Open navigation" onClick={() => setMobileSidebar(true)}><Menu size={20} /></button><div className="breadcrumbs"><span>Workspace</span><ChevronRight size={14} /><strong>{titleMap[page] || 'Overview'}</strong></div></div><div className="topbar-right"><label className="global-search"><Search size={16} /><input value={globalSearch} onChange={(e) => { setGlobalSearch(e.target.value); if (e.target.value) setPage('marketplace') }} placeholder={titleMap.search} /><kbd>⌘ K</kbd>{globalSearch && <button aria-label="Clear search" onClick={() => setGlobalSearch('')}><X size={13} /></button>}</label><span className="topbar-divider" /><div className="notification-anchor"><button className={`icon-button notification-button ${notificationsOpen ? 'notification-active' : ''}`} aria-label="Notifications" onClick={() => setNotificationsOpen(!notificationsOpen)}><Bell size={18} /><i /></button>{notificationsOpen && <Notifications onClose={() => setNotificationsOpen(false)} notify={notify} />}</div><button className="topbar-profile" onClick={() => setPage('profile')}><span className="user-avatar">{(identity?.name || 'U').slice(0, 2).toUpperCase()}</span><ChevronDown size={14} /></button></div></header><main className="app-content" key={page}>{page === 'marketplace' ? <Marketplace donations={donations} onDetails={openDetails} onRequest={requestDonation} onReject={rejectDonation} onAssignBackup={assignBackup} globalQuery={globalSearch} role={role} /> : renderPage()}{page === 'analytics' && <AdvancedCharts donations={donations} />}<footer className="app-footer"><span>© 2025 Verdant <span>·</span> Made with care <Heart size={12} fill="currentColor" /></span><span>Demo workspace <i /> Data stays right here in your browser</span></footer></main></div>
    {modal === 'add' && <DonationModal onClose={() => setModal(null)} onSave={saveDonation} />}{modal === 'details' && selectedDonation && <DonationDetails donation={donations.find((donation) => donation.id === selectedDonation.id) || selectedDonation} onClose={() => setModal(null)} onRequest={requestDonation} onReject={rejectDonation} onAssignBackup={assignBackup} isOwner={role !== 'NGO / receiver'} canManage={role !== 'Food donor'} />}
    {toast && <div className="toast-message"><span className="toast-check"><Check size={16} /></span><div><strong>{toast.title}</strong><small>{toast.message}</small></div><button className="icon-button" aria-label="Dismiss notification" onClick={() => setToast(null)}><X size={16} /></button></div>}
  </div>
}

export default App
