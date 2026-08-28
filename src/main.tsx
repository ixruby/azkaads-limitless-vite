import React, { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'framer-motion'
import {
  Brush,
  CalendarDays,
  Check,
  FileText,
  Fingerprint,
  Gauge,
  Laptop,
  LineChart,
  Mail,
  Megaphone,
  MessageCircle,
  Monitor,
  MousePointerClick,
  Play,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Target,
  Trophy,
  Users,
  Video,
  WandSparkles,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import brandLockup from './assets/brand/azka-logo-fluid-lockup.png'
import brandMark from './assets/brand/azka-logo-fluid-mark.png'
import './styles.css'

const assets = {
  avatar1: 'https://framerusercontent.com/images/OeUMJwP5hOLQ8dVue2LqSYO5os.jpg?scale-down-to=512&width=2048&height=2048',
  avatar2: 'https://framerusercontent.com/images/HHIrh9QRgM5it7trAH7fcZcn2NI.jpg?width=730&height=634',
  avatar3: 'https://framerusercontent.com/images/gqUP80LGUOINQjhhLeYEzXe6G44.jpg?width=1024&height=683',
  work: [
    'https://framerusercontent.com/images/0DzYDI0BJ4hmv3ZFOEoKCHNRads.png?scale-down-to=512&width=3424&height=1982',
    'https://framerusercontent.com/images/UR1d2u9WH5HccJP03bKTSY1FDQ.png?scale-down-to=512&width=3426&height=1984',
    'https://framerusercontent.com/images/IHfks8oJ30AQUhgh03QgUwHIA.png?scale-down-to=512&width=3422&height=1914',
    'https://framerusercontent.com/images/M2aqRkcDBti4UtcNvjmYLwZUOfo.png?scale-down-to=512&width=3416&height=1910',
    'https://framerusercontent.com/images/jyNE2GeNnp9aMJcnE6tpf72YE.png?scale-down-to=512&width=5032&height=2634',
    'https://framerusercontent.com/images/3HdSKdJID82cm18YIfU2F5to.jpg?scale-down-to=512&width=840&height=500',
    'https://framerusercontent.com/images/aCNiceGIrEoe5X35haWm4Ar1uo.jpg?scale-down-to=512&width=884&height=500',
    'https://framerusercontent.com/images/v6Mszk3RrZhyQSqyf901fkxHDRg.jpg?scale-down-to=512&width=884&height=500',
    'https://framerusercontent.com/images/crpV6RKC6FWLT71lCtgSSST0.png?scale-down-to=512&width=2000&height=1500',
    'https://framerusercontent.com/images/JpaqrzL88okqjP21h9uM2ruGJ4A.png?scale-down-to=512&width=800&height=600',
    'https://framerusercontent.com/images/XyWulADII4hpinSHIR6UhpNubbo.jpg?scale-down-to=512&width=5040&height=2632',
    'https://framerusercontent.com/images/k2CV27IWDWGxHRdsQZnVNllkPW0.png?scale-down-to=512&width=5040&height=2634',
  ],
  abstractMotion: 'https://limitless-framer-template.s3.us-east-005.backblazeb2.com/Abstract+Objects.mp4',
  footerMotion: 'https://limitless-framer-template.s3.us-east-005.backblazeb2.com/Displacement.mp4',
  sphereMotion: 'https://limitless-framer-template.s3.us-east-005.backblazeb2.com/Sphere.mp4',
  tutorialMotion: 'https://limitless-framer-template.s3.us-east-005.backblazeb2.com/Limitless+Tutorial+Preview+(Square).mp4',
}

const nav = [
  ['Services', '#services'],
  ['Work', '#work'],
  ['Cases', '#case-studies'],
  ['Process', '#process'],
  ['Pricing', '#pricing'],
]
const contactConfig = {
  email: 'hello@azkaads.in',
  whatsappNumber: '',
  calendlyUrl: '',
}
const campaignBriefSubject = 'AZKA Ads campaign brief'
const bookingSubject = 'AZKA Ads strategy call request'
const whatsappMessage = 'Hi AZKA Ads, I want to discuss a digital marketing campaign.'
const whatsappHref = contactConfig.whatsappNumber
  ? `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
  : `mailto:${contactConfig.email}?subject=${encodeURIComponent('WhatsApp callback request')}&body=${encodeURIComponent(whatsappMessage)}`
const bookingHref = contactConfig.calendlyUrl
  || `mailto:${contactConfig.email}?subject=${encodeURIComponent(bookingSubject)}&body=${encodeURIComponent('Hi AZKA Ads, I would like to book a free strategy call.')}`
const brandStrip = ['Meta', 'Google', 'YouTube', 'SEO', 'Funnels', 'WhatsApp']
const process = [
  {
    title: 'Audit',
    body: 'Find the offer, audience, search intent, creative gaps, tracking issues, and funnel leaks before budget is scaled.',
    Icon: RefreshCw,
  },
  {
    title: 'Strategy',
    body: 'Choose the channels, message, campaign angle, landing path, and reporting structure before production starts.',
    Icon: Target,
  },
  {
    title: 'Creative',
    body: 'Turn the strategy into ads, reels, search copy, thumbnails, landing-page sections, and follow-up messages.',
    Icon: Brush,
  },
  {
    title: 'Launch',
    body: 'Connect traffic, tracking, landing pages, forms, and handoff points so the campaign can be measured cleanly.',
    Icon: Zap,
  },
  {
    title: 'Optimise',
    body: 'Review performance, improve the strongest angles, refresh creatives, and make the next campaign decision clear.',
    Icon: Gauge,
  },
  {
    title: 'Report',
    body: 'Translate campaign data into decisions: what to keep, what to pause, what to test, and what to scale next.',
    Icon: LineChart,
  },
]
const benefits = [
  ['One strategy across channels', 'Paid ads, creative, SEO, landing pages, and follow-up are planned together instead of pulling in different directions.'],
  ['Conversion-ready campaign assets', 'Every ad, page, reel, and message has a role: attract the right audience and move them toward an enquiry.'],
  ['Clear reporting and next actions', 'You see what shipped, what worked, what needs improving, and where the next rupee should go.'],
]
const features = [
  { title: 'Performance Ads', body: 'Meta, Google, YouTube, and retargeting campaigns built around clear offers, audiences, budgets, and lead goals.', Icon: Megaphone },
  { title: 'Social Creative', body: 'Reels, ad concepts, thumbnails, carousels, launch posts, and campaign visuals made to earn attention fast.', Icon: Brush },
  { title: 'SEO & Search', body: 'Keyword mapping, local search foundations, content direction, and technical checks to improve discovery over time.', Icon: Search },
  { title: 'Landing Pages', body: 'Campaign pages, funnels, forms, tracking points, and conversion copy that turn traffic into enquiries.', Icon: Monitor },
  { title: 'Brand Strategy', body: 'Positioning, offer clarity, messaging systems, visual direction, and campaign angles for stronger recall.', Icon: Fingerprint },
  { title: 'Film & Event Pushes', body: 'Trailer pushes, premiere pages, influencer angles, regional launch assets, and audience-building campaigns.', Icon: Video },
]
const solutionRows = [
  [
    { label: 'Real Estate', Icon: Laptop },
    { label: 'Education', Icon: Search },
    { label: 'Ecommerce', Icon: MousePointerClick },
    { label: 'Restaurants', Icon: Star },
    { label: 'Healthcare', Icon: Target },
  ],
  [
    { label: 'Creators', Icon: Smartphone },
    { label: 'Local Brands', Icon: Trophy },
    { label: 'Film Launches', Icon: Video },
    { label: 'Startups', Icon: Zap },
    { label: 'Personal Brands', Icon: WandSparkles },
  ],
]
const campaignPlays = [
  {
    tag: 'Lead Engine',
    title: 'Local business enquiry system',
    body: 'Offer clarity, Meta/Google campaign setup, landing page, WhatsApp/email lead path, and weekly improvement loop.',
    points: ['Search + paid traffic', 'Lead form or WhatsApp flow', 'Creative testing plan'],
  },
  {
    tag: 'Launch Sprint',
    title: 'New product or service campaign',
    body: 'Launch message, conversion page, social creatives, campaign calendar, tracking plan, and retargeting structure.',
    points: ['Launch assets', 'Landing page copy', 'Audience retargeting'],
  },
  {
    tag: 'Visibility Push',
    title: 'Film, event, or brand awareness',
    body: 'Audience mapping, trailer/reel cuts, creator angles, regional creatives, launch page, and measurable media plan.',
    points: ['Short-form creative', 'Regional audience plan', 'Premiere traffic path'],
  },
]
const caseStudies = [
  {
    sector: 'Local Services',
    title: 'Enquiry campaign foundation',
    problem: 'Traffic and enquiries were spread across social posts, calls, and DMs without a clear campaign path.',
    action: 'AZKA would connect an offer message, landing page, search intent, paid traffic, and WhatsApp/email follow-up into one enquiry flow.',
    channels: ['Meta Ads', 'Google Search', 'Landing Page', 'WhatsApp'],
    outcome: 'Ready to measure which creative, keyword, and follow-up path creates the best enquiry quality.',
    image: assets.work[2],
  },
  {
    sector: 'Education',
    title: 'Enrollment push structure',
    problem: 'The offer needed clearer proof, stronger parent/student messaging, and a page built around application intent.',
    action: 'AZKA would build the campaign angle, lead page, search/social creative set, tracking map, and nurture copy.',
    channels: ['Search SEO', 'Meta Leads', 'Campaign Page', 'Email'],
    outcome: 'A cleaner admissions funnel with channel-level visibility and stronger creative testing options.',
    image: assets.work[0],
  },
  {
    sector: 'Film & Events',
    title: 'Launch visibility system',
    problem: 'Awareness depended on scattered posters and reels without a measurable path from attention to attendance or interest.',
    action: 'AZKA would shape trailer cuts, launch assets, creator angles, regional targeting, and a central campaign page.',
    channels: ['Reels', 'YouTube', 'Creator Push', 'Landing Page'],
    outcome: 'A launch system that can track audience response, creative momentum, and regional demand signals.',
    image: assets.work[5],
  },
]
const trustProof = [
  { value: '6-step', label: 'audit-to-report campaign process' },
  { value: 'Full funnel', label: 'ads, SEO, pages, tracking, follow-up' },
  { value: 'Founder-led', label: 'strategy and creative direction' },
]
const pricingPackages = [
  {
    name: 'Starter Campaign Setup',
    fit: 'For brands that need a clean first campaign path.',
    scope: ['Offer and audience audit', 'Ad creative direction', 'Landing-page or lead-flow plan', 'Basic tracking checklist'],
    cta: 'Start setup',
  },
  {
    name: 'Launch Package',
    fit: 'For new products, events, films, or service launches.',
    scope: ['Launch message and campaign map', 'Creative asset plan', 'Landing page and conversion copy', 'Channel rollout checklist'],
    cta: 'Plan launch',
  },
  {
    name: 'Monthly Growth Retainer',
    fit: 'For teams that need ongoing ads, creative, SEO, and reporting.',
    scope: ['Monthly campaign priorities', 'Creative refresh cycle', 'Search and paid-media support', 'Reporting and optimisation review'],
    cta: 'Discuss retainer',
    featured: true,
  },
  {
    name: 'Custom Enterprise Plan',
    fit: 'For multi-channel campaigns with larger teams or multiple brands.',
    scope: ['Cross-channel campaign system', 'Stakeholder review workflow', 'Advanced reporting needs', 'Custom content and media cadence'],
    cta: 'Request proposal',
  },
]
const faqs = [
  ['Why would I not just hire separate freelancers?', 'AZKA keeps strategy, creative, landing pages, and media direction together, so campaign work does not break across disconnected handoffs.'],
  ['Can you manage ads and creatives together?', 'Yes. The strongest campaigns usually need offer strategy, ad creative, landing pages, tracking, and media decisions moving together.'],
  ['How fast will I receive campaign assets?', 'Simple creative updates can move quickly. Full campaign pages, brand systems, or launch bundles are scoped after the audit so timelines stay realistic.'],
  ['Do you work with small businesses?', 'Yes. AZKA can start with a focused launch, local lead campaign, or conversion page before expanding into a monthly growth retainer.'],
  ['Do you provide reports?', 'Yes. Reporting focuses on what happened, what changed, and what decision should be made next, not just a dashboard full of numbers.'],
  ['What if I do not like the first creative direction?', 'Revision rounds are built into the workflow. The goal is to use feedback and data to strengthen the idea, not just decorate it.'],
  ['Can AZKA help with film promotions?', 'Yes. The campaign system fits trailers, launch pages, premiere pushes, social cuts, creator angles, and regional audience planning.'],
]

const softEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 58, filter: 'blur(10px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 34, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const staggerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
}

const logoVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1 },
}

type ButtonProps = {
  children: React.ReactNode
  href?: string
  variant?: 'primary' | 'ghost'
  className?: string
}

type RevealSectionProps = {
  children: React.ReactNode
  className?: string
  id?: string
  ariaLabel?: string
  amount?: number
}

function revealTransition(delay = 0) {
  return { duration: 0.82, delay, ease: softEase }
}

function RevealSection({ children, className = '', id, ariaLabel, amount = 0.22 }: RevealSectionProps) {
  const reduceMotion = useReducedMotion()

  return <motion.section
    id={id}
    className={className}
    aria-label={ariaLabel}
    initial={reduceMotion ? false : 'hidden'}
    whileInView={reduceMotion ? undefined : 'visible'}
    viewport={{ once: true, amount }}
    variants={revealVariants}
    transition={revealTransition()}
  >
    {children}
  </motion.section>
}

function RevealArticle({ children, className = '', amount = 0.26 }: { children: React.ReactNode; className?: string; amount?: number }) {
  const reduceMotion = useReducedMotion()

  return <motion.article
    className={className}
    initial={reduceMotion ? false : 'hidden'}
    whileInView={reduceMotion ? undefined : 'visible'}
    viewport={{ once: true, amount }}
    variants={revealVariants}
    transition={revealTransition()}
  >
    {children}
  </motion.article>
}

function handleInternalAnchor(event: React.MouseEvent<HTMLAnchorElement>) {
  const href = event.currentTarget.getAttribute('href')
  if (!href?.startsWith('#') || href.length <= 1) return

  const section = document.querySelector(href) as HTMLElement | null
  if (!section) {
    event.preventDefault()
    window.location.href = `/${href}`
    return
  }

  event.preventDefault()
  const top = href === '#top' ? 0 : section.getBoundingClientRect().top + window.scrollY - 118
  window.history.pushState(null, '', href)
  window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' })
}

function Button({ children, href = '#contact', variant = 'primary', className = '' }: ButtonProps) {
  return <motion.a
    className={`btn ${variant} ${className}`.trim()}
    href={href}
    onClick={handleInternalAnchor}
    whileHover={{ y: -2, scale: 1.018 }}
    whileTap={{ scale: 0.982 }}
    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
  >
    {children}
  </motion.a>
}

function Pill({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <motion.div
    className={`pill ${className}`.trim()}
    whileHover={{ y: -1, borderColor: 'rgba(255, 255, 255, .2)' }}
    transition={{ type: 'spring', stiffness: 340, damping: 24 }}
  >
    <span className="dot" />{children}
  </motion.div>
}

function Header() {
  const reduceMotion = useReducedMotion()

  return <motion.header
    className="header"
    style={{ x: '-50%' }}
    initial={reduceMotion ? false : { opacity: 0, y: -18, scale: 0.98 }}
    animate={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.72, ease: softEase }}
  >
    <a className="brand" href="#top" onClick={handleInternalAnchor} aria-label="AZKA Ads home">
      <img src={brandMark} alt="" aria-hidden="true" />
      <span>AZKA Ads</span>
    </a>
    <nav>
      {nav.map(([label, href]) => <a key={label} href={href} onClick={handleInternalAnchor}>{label}</a>)}
    </nav>
    <div className="header-actions">
      <Button href={bookingHref}>Book a call</Button>
    </div>
  </motion.header>
}

function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const videoY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 120])
  const videoScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [1, 1.12])
  const contentY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -42])

  return <motion.section id="top" className="hero" ref={heroRef}>
    <motion.video
      className="hero-bg-video"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      src={assets.abstractMotion}
      style={{ y: videoY, scale: videoScale }}
    />
    <div className="hero-bg-shade" />
    <motion.div
      className="hero-content section"
      style={{ y: contentY }}
      initial={reduceMotion ? false : 'hidden'}
      animate={reduceMotion ? undefined : 'visible'}
      variants={staggerVariants}
    >
      <motion.div variants={itemVariants} transition={revealTransition(0.1)}><Pill>Digital marketing, ads & growth systems.</Pill></motion.div>
      <motion.h1 variants={itemVariants} transition={revealTransition(0.18)}>Marketing that makes your brand <em>impossible</em> to ignore.</motion.h1>
      <motion.p className="lede" variants={itemVariants} transition={revealTransition(0.26)}>AZKA Ads connects paid media, social creative, SEO, landing pages, and tracking into one campaign system built for enquiries, visibility, and growth.</motion.p>
      <motion.div className="actions" variants={itemVariants} transition={revealTransition(0.34)}>
        <Button>Get a campaign audit</Button>
        <Button href="#services" variant="ghost">View services</Button>
      </motion.div>
    </motion.div>
  </motion.section>
}

function LogoStrip({ pricing = false }: { pricing?: boolean }) {
  return <RevealSection className={`logo-strip section ${pricing ? 'logo-strip-pricing' : ''}`.trim()} amount={0.3}>
    <motion.p variants={itemVariants} transition={revealTransition()}>{pricing ? 'Services that plug into one growth system:' : 'Growth channels AZKA connects into one plan:'}</motion.p>
    <motion.div className="logo-row" variants={staggerVariants}>
      {brandStrip.map((item, index) => <motion.span
        className={`fake-logo l${index}`}
        key={item}
        variants={logoVariants}
        transition={revealTransition(index * 0.02)}
      >
        {item}
      </motion.span>)}
    </motion.div>
  </RevealSection>
}

function Stars() {
  return <div className="stars" aria-label="Five star rating">
    {Array.from({ length: 5 }).map((_, index) => <Star key={index} size={16} fill="currentColor" strokeWidth={1.5} />)}
  </div>
}

function Testimonial({ variant = 'wide' }: { variant?: 'wide' | 'compact' }) {
  const compact = variant === 'compact'
  return <RevealArticle className={`testimonial ${compact ? 'testimonial-compact' : ''}`.trim()}>
    <motion.div className="quote" variants={itemVariants} transition={revealTransition(0.08)}>
      <Stars />
      <p>{compact ? 'The best marketing systems make decisions obvious: what to publish, where to send traffic, and what should change next.' : 'AZKA Ads gives ambitious brands the missing middle: sharp strategy, premium creative, better pages, and campaign decisions that are easy to understand.'}</p>
      <strong>{compact ? 'Campaign Principle' : 'AZKA Method'}</strong>
      <small>{compact ? 'Creative + media + conversion' : 'Advertising system for launch and growth'}</small>
    </motion.div>
    <motion.img variants={itemVariants} transition={revealTransition(0.16)} src={compact ? assets.avatar3 : assets.avatar2} alt="Digital marketing strategy portrait" />
  </RevealArticle>
}

function ProcessSection() {
  return <RevealSection id="process" className="panel section process-panel">
    <Pill className="centered-pill">Process</Pill>
    <h2>From first audit to <em>measurable</em> growth.</h2>
    <p className="section-copy">AZKA turns disconnected marketing tasks into a clear operating rhythm: diagnose the opportunity, build the campaign, then improve what the data shows.</p>
    <motion.div className="process-grid" variants={staggerVariants}>
      {process.map(({ title, body, Icon }) => <IconCard key={title} title={title} body={body} Icon={Icon} />)}
    </motion.div>
    <Button className="wide-cta">Get campaign audit</Button>
  </RevealSection>
}

function IconCard({ title, body, Icon }: { title: string; body: string; Icon: LucideIcon }) {
  return <motion.div
    className="icon-card"
    variants={itemVariants}
    transition={revealTransition()}
    whileHover={{ y: -8, scale: 1.015 }}
  >
    <Icon size={58} strokeWidth={1.4} />
    <h3>{title}</h3>
    <p>{body}</p>
  </motion.div>
}

function WorkShowcase() {
  const first = assets.work.slice(0, 6)
  const second = assets.work.slice(6, 12)
  return <RevealSection id="work" className="work-showcase" ariaLabel="Campaign creative examples" amount={0.18}>
    <div className="work-rail rail-one">
      {first.map((src, index) => <WorkCard key={`${src}-a`} src={src} label={['Dashboards', 'Logo systems', 'Launch pages', 'Brand boards', 'Campaign pages', 'Product ads'][index]} />)}
    </div>
    <div className="work-rail rail-two">
      {second.map((src, index) => <WorkCard key={`${src}-b`} src={src} label={['SaaS ads', 'Mobile creatives', 'Mockups', 'Identity kits', 'Landing systems', 'Search pages'][index]} />)}
    </div>
  </RevealSection>
}

function CampaignPlays() {
  return <RevealSection className="campaign-plays section">
    <Pill className="centered-pill">Campaign Plays</Pill>
    <h2>Built for real <em>growth</em> moments.</h2>
    <p className="section-copy">These are the campaign systems AZKA can build around your business when real client goals, offers, and budgets are clear.</p>
    <motion.div className="case-grid" variants={staggerVariants}>
      {campaignPlays.map(({ tag, title, body, points }) => <motion.article
        className="case-card"
        key={title}
        variants={itemVariants}
        transition={revealTransition()}
        whileHover={{ y: -8, scale: 1.012 }}
      >
        <span>{tag}</span>
        <h3>{title}</h3>
        <p>{body}</p>
        <ul>
          {points.map((point) => <li key={point}><Check size={16} strokeWidth={2.2} />{point}</li>)}
        </ul>
      </motion.article>)}
    </motion.div>
  </RevealSection>
}

function WorkCard({ src, label }: { src: string; label: string }) {
  return <motion.figure className="work-card" whileHover={{ y: -10, scale: 1.015 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
    <img src={src} alt={`${label} example`} />
    <figcaption>{label}</figcaption>
  </motion.figure>
}

function CaseStudies() {
  return <RevealSection id="case-studies" className="case-study-section section">
    <Pill className="centered-pill">Case Studies</Pill>
    <h2>How AZKA would turn scattered marketing into a <em>campaign</em>.</h2>
    <p className="section-copy">These are representative campaign systems, written without fake client names or invented numbers. Real metrics can be added once approved client results are available.</p>
    <motion.div className="study-grid" variants={staggerVariants}>
      {caseStudies.map(({ sector, title, problem, action, channels, outcome, image }) => <motion.article
        className="study-card"
        key={title}
        variants={itemVariants}
        transition={revealTransition()}
        whileHover={{ y: -8, scale: 1.01 }}
      >
        <div className="study-media">
          <img src={image} alt={`${title} campaign example`} />
          <span><FileText size={15} strokeWidth={2} />{sector}</span>
        </div>
        <div className="study-body">
          <h3>{title}</h3>
          <div className="study-notes">
            <p><strong>Problem</strong>{problem}</p>
            <p><strong>AZKA plan</strong>{action}</p>
            <p><strong>Outcome</strong>{outcome}</p>
          </div>
          <div className="channel-list" aria-label={`${title} channels`}>
            {channels.map((channel) => <span key={channel}>{channel}</span>)}
          </div>
        </div>
      </motion.article>)}
    </motion.div>
  </RevealSection>
}

function Benefits() {
  return <RevealSection id="benefits" className="benefits section">
    <Pill className="centered-pill">Benefits</Pill>
    <h2>Fast, quality & <em>limitless.</em></h2>
    <p className="section-copy">AZKA replaces scattered design, media, and page production with one campaign system for sharper launches and cleaner growth.</p>
    <motion.div className="benefit-grid" variants={staggerVariants}>
      <Testimonial variant="compact" />
      <motion.div className="benefit-list" variants={staggerVariants}>
        {benefits.map(([title, body]) => <motion.div key={title} variants={itemVariants} transition={revealTransition()}>
          <h3>{title}</h3>
          <p>{body}</p>
        </motion.div>)}
      </motion.div>
    </motion.div>
  </RevealSection>
}

function TrustSection() {
  const trustCards = [
    {
      title: 'Proof before spend',
      body: 'Campaigns start with the offer, funnel, page, and tracking plan before media budget is pushed harder.',
      Icon: ShieldCheck,
    },
    {
      title: 'Built for real operators',
      body: 'The structure fits founders, local teams, launch crews, and growing brands that need clear action, not noise.',
      Icon: Users,
    },
    {
      title: 'Documented decisions',
      body: 'Reports focus on what shipped, what changed, what worked, and what AZKA recommends doing next.',
      Icon: FileText,
    },
  ]

  return <RevealSection className="trust-section section">
    <div className="trust-copy">
      <Pill>Trust & proof</Pill>
      <h2>Senior-level campaign thinking without vague agency theatre.</h2>
      <p>AZKA should only publish client logos, testimonials, and campaign metrics after approval. Until then, the website now shows the operating method clearly and honestly.</p>
    </div>
    <motion.div className="trust-proof-row" variants={staggerVariants}>
      {trustProof.map(({ value, label }) => <motion.div key={value} variants={itemVariants} transition={revealTransition()}>
        <strong>{value}</strong>
        <span>{label}</span>
      </motion.div>)}
    </motion.div>
    <motion.div className="trust-card-grid" variants={staggerVariants}>
      {trustCards.map(({ title, body, Icon }) => <motion.article
        className="trust-card"
        key={title}
        variants={itemVariants}
        transition={revealTransition()}
        whileHover={{ y: -6, scale: 1.012 }}
      >
        <Icon size={32} strokeWidth={1.5} />
        <h3>{title}</h3>
        <p>{body}</p>
      </motion.article>)}
    </motion.div>
  </RevealSection>
}

function Features() {
  return <RevealSection id="services" className="panel section features-panel">
    <Pill className="centered-pill">Services</Pill>
    <h2>Digital marketing services that <em>work</em> together.</h2>
    <p className="section-copy">A strong agency does more than run ads. AZKA connects the message, media, page, tracking, and follow-up path so every channel has a job.</p>
    <motion.div className="feature-grid" variants={staggerVariants}>
      {features.map(({ title, body, Icon }) => <IconCard key={title} title={title} body={body} Icon={Icon} />)}
    </motion.div>
    <Button className="wide-cta">Start your brief</Button>
  </RevealSection>
}

function Solutions() {
  return <RevealSection className="solutions section">
    <Pill className="centered-pill">Industries</Pill>
    <h2>Growth systems for <em>ambitious</em> teams.</h2>
    <p className="section-copy">The same campaign discipline can be adapted for local lead generation, product launches, visibility pushes, personal brands, and film promotions.</p>
    <div className="solution-rows">
      {solutionRows.map((row, rowIndex) => <div className={`solution-rail solution-rail-${rowIndex}`} key={rowIndex}>
        {[...row, ...row].map(({ label, Icon }, index) => <span key={`${label}-${index}`}><Icon size={24} strokeWidth={1.7} />{label}</span>)}
      </div>)}
    </div>
  </RevealSection>
}

function Pricing() {
  const reduceMotion = useReducedMotion()

  return <RevealSection id="pricing" className="pricing section">
    <Pill className="centered-pill">Engagements</Pill>
    <h2>Start focused, then <em>scale</em> cleanly.</h2>
    <p className="section-copy">Most brands should begin with a clear campaign audit or launch scope, then expand into monthly growth support once the path is proven.</p>
    <div className="pricing-system">
      <motion.video
        className="pricing-motion"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        src={assets.sphereMotion}
        animate={reduceMotion ? undefined : { y: [-8, 10, -8], rotate: [0, 3, 0] }}
        transition={reduceMotion ? undefined : { duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div className="pricing-grid" variants={staggerVariants}>
        {pricingPackages.map(({ name, fit, scope, cta, featured }) => <motion.article
          className={`package-card ${featured ? 'featured' : ''}`.trim()}
          key={name}
          variants={itemVariants}
          transition={revealTransition()}
          whileHover={{ y: -8, scale: 1.012 }}
        >
          <span className="package-tag">{featured ? 'Recommended' : 'Package'}</span>
          <h3>{name}</h3>
          <p>{fit}</p>
          <ul className="package-list">
            {scope.map((item) => <li key={item}><Sparkles size={16} fill="currentColor" strokeWidth={1.4} />{item}</li>)}
          </ul>
          <Button className="package-cta" variant={featured ? 'primary' : 'ghost'}>{cta}</Button>
        </motion.article>)}
      </motion.div>
    </div>
  </RevealSection>
}

function Tutorials() {
  return <RevealSection id="tutorials" className="tutorial-panel section">
    <div>
      <h2><em>AZKA</em> Process</h2>
      <p>Use the campaign map to see how strategy, creative, search, landing pages, tracking, and media planning connect before launch.</p>
      <div className="actions tutorial-actions">
        <Button>Request campaign map</Button>
        <Button href="#process" variant="ghost">See process</Button>
      </div>
    </div>
    <div className="tutorial-video">
      <video autoPlay muted loop playsInline preload="metadata" src={assets.tutorialMotion} />
      <button aria-label="Play process preview"><Play size={22} fill="currentColor" /></button>
    </div>
  </RevealSection>
}

function FAQ() {
  return <RevealSection className="faq section" ariaLabel="Frequently asked questions">
    {faqs.map(([question, answer]) => <motion.details key={question} variants={itemVariants} transition={revealTransition()} whileHover={{ y: -2 }}>
      <summary>{question}<Plus size={18} strokeWidth={2} /></summary>
      <p>{answer}</p>
    </motion.details>)}
  </RevealSection>
}

function LeadCapture() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const body = [
      `Name: ${form.get('name') || ''}`,
      `Email: ${form.get('email') || ''}`,
      `Business: ${form.get('business') || ''}`,
      `Service needed: ${form.get('service') || ''}`,
      `Monthly ad budget: ${form.get('budget') || ''}`,
      '',
      `Goal: ${form.get('goal') || ''}`,
    ].join('\n')

    setSent(true)
    window.location.href = `mailto:${contactConfig.email}?subject=${encodeURIComponent(campaignBriefSubject)}&body=${encodeURIComponent(body)}`
  }

  return <RevealSection id="contact" className="lead-section section">
    <motion.div className="lead-copy" variants={itemVariants} transition={revealTransition(0.08)}>
      <Pill>Start with a campaign brief</Pill>
      <h2>Tell us what you want to <em>grow.</em></h2>
      <p>Share your business, campaign goal, and channels you care about. AZKA will use it to shape the right audit, launch plan, or monthly growth scope.</p>
      <div className="lead-points">
        <span><Mail size={18} strokeWidth={2} /> hello@azkaads.in</span>
        <span><Target size={18} strokeWidth={2} /> Audit, launch, or retainer</span>
      </div>
      <div className="lead-actions">
        <Button href={bookingHref}><CalendarDays size={18} strokeWidth={2} />Request strategy call</Button>
        <Button href={whatsappHref} variant="ghost"><MessageCircle size={18} strokeWidth={2} />WhatsApp callback</Button>
      </div>
    </motion.div>
    <motion.form className="lead-form" variants={itemVariants} transition={revealTransition(0.16)} onSubmit={handleSubmit}>
      <label>
        Your name
        <input name="name" type="text" placeholder="Name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" placeholder="you@company.com" required />
      </label>
      <label>
        Business / brand
        <input name="business" type="text" placeholder="Brand name" required />
      </label>
      <label>
        Service needed
        <select name="service" defaultValue="Performance ads">
          <option>Performance ads</option>
          <option>Social media creative</option>
          <option>SEO and search visibility</option>
          <option>Landing page or funnel</option>
          <option>Film or event promotion</option>
          <option>Full campaign system</option>
        </select>
      </label>
      <label>
        Monthly ad budget
        <select name="budget" defaultValue="Not sure yet">
          <option>Not sure yet</option>
          <option>Under Rs. 50,000</option>
          <option>Rs. 50,000 - Rs. 2 lakh</option>
          <option>Rs. 2 lakh - Rs. 10 lakh</option>
          <option>Rs. 10 lakh+</option>
        </select>
      </label>
      <label className="wide-field">
        Campaign goal
        <textarea name="goal" placeholder="Leads, bookings, product launch, film promotion, SEO growth..." rows={4} required />
      </label>
      <motion.button className="btn lead-submit" type="submit" whileHover={{ y: -2, scale: 1.018 }} whileTap={{ scale: 0.982 }}>
        Send campaign brief
      </motion.button>
      {sent && <p className="form-note">Your email app should open with the campaign brief ready to send.</p>}
    </motion.form>
  </RevealSection>
}

function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy'

  return <RevealSection id="top" className="legal-page section">
    <Pill>{isPrivacy ? 'Privacy Policy' : 'Terms'}</Pill>
    <h1>{isPrivacy ? 'Privacy Policy' : 'Terms of Service'}</h1>
    <p className="legal-updated">Last updated June 12, 2026</p>
    {isPrivacy ? <>
      <div className="legal-block">
        <h2>Information AZKA Receives</h2>
        <p>This website uses email links for campaign briefs and callback requests. When you submit the brief form, your email app opens with the details you entered. The website itself does not store those form submissions.</p>
      </div>
      <div className="legal-block">
        <h2>How Information Is Used</h2>
        <p>Details you choose to send are used to reply, scope campaign work, prepare audits, and discuss services. Standard hosting logs may also be created by the website infrastructure for security and reliability.</p>
      </div>
      <div className="legal-block">
        <h2>Cookies And Tracking</h2>
        <p>The current site does not intentionally add custom analytics pixels or advertising cookies. If AZKA later adds Google Analytics, Meta Pixel, or conversion tracking, this policy should be updated before those tools go live.</p>
      </div>
      <div className="legal-block">
        <h2>Contact</h2>
        <p>For privacy requests or corrections, email <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>.</p>
      </div>
    </> : <>
      <div className="legal-block">
        <h2>Service Scope</h2>
        <p>AZKA Ads provides digital marketing, advertising, creative, landing page, SEO, and campaign strategy services. Final deliverables, timelines, revisions, approvals, and pricing should be agreed in writing for each project.</p>
      </div>
      <div className="legal-block">
        <h2>Campaign Results</h2>
        <p>Marketing results depend on offer quality, budget, audience, market conditions, platform behavior, tracking accuracy, and client-side follow-up. AZKA can plan and optimise campaigns, but does not guarantee a specific revenue result.</p>
      </div>
      <div className="legal-block">
        <h2>Client Materials</h2>
        <p>Clients are responsible for making sure any supplied logos, footage, claims, testimonials, offers, and business information are accurate and authorised for use in campaigns.</p>
      </div>
      <div className="legal-block">
        <h2>Third-Party Platforms</h2>
        <p>Ad accounts, analytics tools, social platforms, booking tools, and payment providers are controlled by their own terms and policies. AZKA is not responsible for outages, policy decisions, or platform-side restrictions.</p>
      </div>
      <div className="legal-block">
        <h2>Contact</h2>
        <p>For terms, proposals, or service questions, email <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>.</p>
      </div>
    </>}
    <div className="actions legal-actions">
      <Button href="#contact">Start a campaign brief</Button>
      <Button href="/" variant="ghost">Back to home</Button>
    </div>
  </RevealSection>
}

function Contact() {
  const reduceMotion = useReducedMotion()

  return <motion.footer
    id="footer"
    className="footer-cta"
    initial={reduceMotion ? false : 'hidden'}
    whileInView={reduceMotion ? undefined : 'visible'}
    viewport={{ once: true, amount: 0.24 }}
    variants={revealVariants}
    transition={revealTransition()}
  >
    <motion.video
      className="footer-video"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      src={assets.footerMotion}
      animate={reduceMotion ? undefined : { scale: [1, 1.035, 1], y: [0, -12, 0] }}
      transition={reduceMotion ? undefined : { duration: 11, repeat: Infinity, ease: 'easeInOut' }}
    />
    <div className="footer-overlay" />
    <div className="footer-content">
      <motion.img
        className="footer-brand-logo"
        src={brandLockup}
        alt="AZKA Ads"
        variants={itemVariants}
        transition={revealTransition(0.04)}
      />
      <Pill className="centered-pill">Ready to make the market notice?</Pill>
      <h2>Are you <em>ready?</em></h2>
      <p>This could be the start of a sharper campaign.</p>
      <div className="actions">
        <Button>Start your brief</Button>
        <Button href="#pricing" variant="ghost">See plans</Button>
      </div>
    </div>
    <div className="footer-bottom">
      <div>
        <a href="#services" onClick={handleInternalAnchor}>Services</a>
        <a href="#work" onClick={handleInternalAnchor}>Work</a>
        <a href="#case-studies" onClick={handleInternalAnchor}>Cases</a>
        <a href="#process" onClick={handleInternalAnchor}>Process</a>
        <a href="#pricing" onClick={handleInternalAnchor}>Pricing</a>
        <a href="/privacy">Privacy</a>
        <a href="/terms">Terms</a>
      </div>
      <span>Created by <strong>9RUBY</strong></span>
    </div>
  </motion.footer>
}

function App() {
  const path = window.location.pathname
  if (path === '/privacy' || path === '/terms') {
    return <>
      <Header />
      <main>
        <LegalPage type={path === '/privacy' ? 'privacy' : 'terms'} />
      </main>
      <Contact />
    </>
  }

  return <>
    <Header />
    <main>
      <Hero />
      <LogoStrip />
      <Testimonial />
      <Features />
      <WorkShowcase />
      <CampaignPlays />
      <CaseStudies />
      <ProcessSection />
      <Benefits />
      <TrustSection />
      <Solutions />
      <Pricing />
      <LogoStrip pricing />
      <Tutorials />
      <FAQ />
      <LeadCapture />
      <Contact />
    </main>
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
