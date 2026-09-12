import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Menu,
  MessageCircle,
  Phone,
  QrCode,
  ShieldCheck,
  Sparkles,
  UserRound,
  WalletCards,
  X,
} from 'lucide-react';

const CONTACT = {
  name: 'Mukkamalla Srivardhan Reddy',
  designation: 'LIC Development Officer',
  phone: '9490218555',
  whatsapp: '919490218555',
  email: '',
  website: 'https://your-final-website-url.com',
};

const OFFICIAL = {
  guidelines: 'https://licindia.in/guidelines',
  plans: 'https://licindia.in/insurance-plans',
  pension: 'https://licindia.in/pension-plan',
  unitLinked: 'https://licindia.in/unit-linked-plans',
};

type Language = 'en' | 'te';
type Page = 'home' | 'agent' | 'policies' | 'contact';

const copy = {
  en: {
    nav: { home: 'Home', about: 'About', agent: 'Become an Agent', policies: 'Explore Policies', contact: 'Contact' },
    call: 'Call now', whatsapp: 'WhatsApp', save: 'Save contact', explore: 'Explore policies', join: 'Become an agent',
    eyebrow: 'PERSONAL GUIDANCE. CLEARER DECISIONS.',
    heroTitle: 'Protection plans, explained with a human touch.',
    heroText: 'Helping individuals and families understand life insurance, financial protection and LIC solutions with personal guidance.',
    meet: 'Meet Srivardhan',
    trusted: 'A direct, approachable point of contact for your LIC questions.',
    journeyEyebrow: 'A PROFESSIONAL CONNECTION', journeyTitle: 'Guidance that starts with a conversation.',
    journeyText: 'Connect directly with Mukkamalla Srivardhan Reddy for guidance on LIC opportunities, insurance solutions and professional development.',
    journeyNote: 'Seen at a South Central Zone leadership event in Visakhapatnam.',
    quick: 'Quick contact', quickText: 'Have a question? Start with a call or WhatsApp message.',
    cardTitle: 'Your next step can be simple.', cardText: 'Discuss your priorities, understand your options, and make decisions at your own pace.',
    agentTitle: 'Build a career around meaningful conversations.', agentText: 'Explore what it takes to become an LIC agent, with official guidance and a personal point of contact.',
    policiesTitle: 'Insurance that fits the life you are planning.', policiesText: 'Start with the purpose, then explore the official information behind each category.',
    contactTitle: 'Let’s make your next step clearer.', contactText: 'Call or message directly for a conversation about LIC solutions or agent opportunities.',
    official: 'Official LIC information', disclaimer: 'Information on this website is provided for general guidance. LIC product features, premiums, benefits, eligibility, terms and conditions are subject to the applicable official policy documents, LIC guidelines and regulations in force at the time of application. Please refer to official LIC sources for the latest information.',
    independent: 'Independent professional website. Not the official LIC corporate website.',
  },
  te: {
    nav: { home: 'హోమ్', about: 'నా గురించి', agent: 'ఏజెంట్ అవ్వండి', policies: 'పాలసీలు', contact: 'సంప్రదించండి' },
    call: 'కాల్ చేయండి', whatsapp: 'వాట్సాప్', save: 'కాంటాక్ట్ సేవ్ చేయండి', explore: 'పాలసీలు చూడండి', join: 'ఏజెంట్ అవ్వండి',
    eyebrow: 'వ్యక్తిగత మార్గదర్శనం. స్పష్టమైన నిర్ణయాలు.',
    heroTitle: 'భీమా విషయాలను సులభంగా అర్థం చేసుకుందాం.',
    heroText: 'జీవిత భీమా, ఆర్థిక రక్షణ మరియు LIC పరిష్కారాలను అర్థం చేసుకోవడానికి వ్యక్తిగత మార్గదర్శనం.',
    meet: 'శ్రీవర్ధన్‌ను కలవండి', trusted: 'మీ LIC ప్రశ్నలకు సులభంగా చేరుకోగల వ్యక్తిగత పరిచయం.',
    journeyEyebrow: 'వృత్తిపరమైన పరిచయం', journeyTitle: 'మాట్లాడటం నుంచే మార్గదర్శనం మొదలవుతుంది.',
    journeyText: 'LIC అవకాశాలు, భీమా పరిష్కారాలు మరియు వృత్తి అభివృద్ధి గురించి నేరుగా మాట్లాడండి.', journeyNote: 'విశాఖపట్నంలో జరిగిన South Central Zone నాయకత్వ కార్యక్రమంలో.',
    quick: 'త్వరిత సంప్రదింపు', quickText: 'ప్రశ్న ఉందా? కాల్ లేదా వాట్సాప్ సందేశంతో మొదలుపెట్టండి.',
    cardTitle: 'మీ తదుపరి అడుగు సులభంగా ఉండవచ్చు.', cardText: 'మీ అవసరాలను పంచుకోండి, ఎంపికలను అర్థం చేసుకోండి, మీ వేగంతో నిర్ణయం తీసుకోండి.',
    agentTitle: 'అర్థవంతమైన సంభాషణలతో వృత్తిని నిర్మించుకోండి.', agentText: 'అధికారిక మార్గదర్శకంతో LIC ఏజెంట్ అవ్వడానికి అవసరమైన విషయాలను తెలుసుకోండి.',
    policiesTitle: 'మీ భవిష్యత్ ప్రణాళికకు సరిపోయే భీమా.', policiesText: 'ముందుగా మీ లక్ష్యాన్ని అర్థం చేసుకుని, ప్రతి విభాగానికి సంబంధించిన అధికారిక సమాచారాన్ని చూడండి.',
    contactTitle: 'మీ తదుపరి అడుగును స్పష్టంగా చేసుకుందాం.', contactText: 'LIC పరిష్కారాలు లేదా ఏజెంట్ అవకాశాల గురించి నేరుగా కాల్ లేదా సందేశం పంపండి.',
    official: 'అధికారిక LIC సమాచారం', disclaimer: 'ఈ వెబ్‌సైట్‌లోని సమాచారం సాధారణ మార్గదర్శనం కోసం మాత్రమే. పాలసీ ఫీచర్లు, ప్రీమియంలు, ప్రయోజనాలు, అర్హత మరియు నిబంధనలు దరఖాస్తు సమయంలో అమలులో ఉన్న అధికారిక పత్రాలు, LIC మార్గదర్శకాలు మరియు నిబంధనలకు లోబడి ఉంటాయి.', independent: 'ఇది స్వతంత్ర వృత్తిపరమైన వెబ్‌సైట్. అధికారిక LIC కార్పొరేట్ వెబ్‌సైట్ కాదు.',
  },
} as const;

const categories = [
  { icon: ShieldCheck, title: 'Life protection', telugu: 'జీవిత రక్షణ', text: 'Life insurance can help families prepare for financial responsibilities and protect the people who depend on them.', link: OFFICIAL.plans },
  { icon: WalletCards, title: 'Savings & planning', telugu: 'పొదుపు & ప్రణాళిక', text: 'Explore solutions designed around long-term saving and financial planning. Suitability depends on your needs and the official policy terms.', link: OFFICIAL.plans },
  { icon: HeartHandshake, title: 'Child & family planning', telugu: 'పిల్లలు & కుటుంబం', text: 'Some insurance solutions may support long-term family goals. A personal conversation can help you understand the options.', link: OFFICIAL.plans },
  { icon: Landmark, title: 'Retirement & pension', telugu: 'పదవీ విరమణ & పెన్షన్', text: 'Pension products are designed around planning for income and financial security in later years.', link: OFFICIAL.pension },
];

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [page, setPage] = useState<Page>(getPageFromHash());
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];

  useEffect(() => {
    const handleHash = () => {
      setPage(getPageFromHash());
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigate = (nextPage: Page) => {
    window.location.hash = nextPage === 'home' ? 'home' : nextPage;
    setMenuOpen(false);
  };

  const qrUrl = useMemo(() => `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=12&data=${encodeURIComponent(CONTACT.website)}`, []);
  const whatsappUrl = `https://wa.me/${CONTACT.whatsapp}`;

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" onClick={() => navigate('home')} aria-label="Mukkamalla Srivardhan Reddy home">
            <span className="brand-mark"><Sparkles size={17} /></span>
            <span><strong>SRIVARDHAN</strong><small>LIC Development Officer</small></span>
          </a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
            <NavLink active={page === 'home'} onClick={() => navigate('home')}>{t.nav.home}</NavLink>
            <NavLink active={page === 'home'} onClick={() => { navigate('home'); setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 50); }}>{t.nav.about}</NavLink>
            <NavLink active={page === 'agent'} onClick={() => navigate('agent')}>{t.nav.agent}</NavLink>
            <NavLink active={page === 'policies'} onClick={() => navigate('policies')}>{t.nav.policies}</NavLink>
            <NavLink active={page === 'contact'} onClick={() => navigate('contact')}>{t.nav.contact}</NavLink>
            <div className="language-switch" aria-label="Select language"><button className={language === 'en' ? 'selected' : ''} onClick={() => setLanguage('en')}>EN</button><span>/</span><button className={language === 'te' ? 'selected' : ''} onClick={() => setLanguage('te')}>తెలుగు</button></div>
          </nav>
        </div>
      </header>

      <main>
        {page === 'home' && <Home t={t} navigate={navigate} whatsappUrl={whatsappUrl} />}
        {page === 'agent' && <Agent t={t} whatsappUrl={whatsappUrl} />}
        {page === 'policies' && <Policies t={t} navigate={navigate} />}
        {page === 'contact' && <Contact t={t} qrUrl={qrUrl} whatsappUrl={whatsappUrl} />}
      </main>

      <Footer t={t} navigate={navigate} whatsappUrl={whatsappUrl} />
    </div>
  );
}

function NavLink({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return <button className={`nav-link ${active ? 'active' : ''}`} onClick={onClick}>{children}</button>;
}

function Home({ t, navigate, whatsappUrl }: { t: typeof copy.en; navigate: (p: Page) => void; whatsappUrl: string }) {
  return <>
    <section className="hero-section">
      <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span />{t.eyebrow}</p>
          <h1>{t.heroTitle}</h1>
          <p className="hero-lead">{t.heroText}</p>
          <div className="hero-actions"><a className="button button-primary" href="tel:9490218555"><Phone size={17} />{t.call}</a><a className="button button-outline" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} />{t.whatsapp}</a></div>
          <button className="text-link" onClick={() => navigate('contact')}>{t.meet} <ArrowRight size={16} /></button>
        </div>
        <div className="hero-portrait-wrap reveal delay-one"><div className="portrait-backdrop" /><img className="hero-portrait" src="/images/image copy.png" alt="Portrait of Mukkamalla Srivardhan Reddy" /><div className="portrait-badge"><span className="status-dot" />Available for a conversation</div><div className="hero-caption"><span>MSR</span><div><strong>Mukkamalla Srivardhan Reddy</strong><small>{CONTACT.designation}</small></div></div></div>
      </div>
      <div className="scroll-cue"><span /> Scroll to explore</div>
    </section>

    <section className="trust-strip"><div className="container trust-grid"><div className="trust-item"><ShieldCheck size={19} /><span>Clear, personal guidance</span></div><div className="trust-item"><HeartHandshake size={19} /><span>Approachable conversations</span></div><div className="trust-item"><BriefcaseBusiness size={19} /><span>LIC opportunities</span></div></div></section>

    <section className="section about-section" id="about"><div className="container about-grid"><div className="about-image-wrap"><img src="/images/image copy 2.png" alt="Mukkamalla Srivardhan Reddy at a South Central Zone leadership event in Visakhapatnam" /><div className="image-label"><span>01</span><span>Professional journey</span></div></div><div className="about-copy"><p className="eyebrow"><span />{t.journeyEyebrow}</p><h2>{t.journeyTitle}</h2><p className="body-large">{t.journeyText}</p><div className="quote-line"><span /> <p>{t.journeyNote}</p></div><button className="button button-dark" onClick={() => navigate('contact')}>{t.contactTitle.split('.')[0]} <ArrowRight size={16} /></button></div></div></section>

    <section className="section soft-section"><div className="container"><div className="section-heading centered"><p className="eyebrow"><span />A SIMPLE START</p><h2>{t.cardTitle}</h2><p>{t.cardText}</p></div><div className="feature-grid"><FeatureCard number="01" icon={ShieldCheck} title={t.policiesTitle} text={t.policiesText} action={t.explore} onClick={() => navigate('policies')} /><FeatureCard number="02" icon={GraduationCap} title={t.agentTitle} text={t.agentText} action={t.join} onClick={() => navigate('agent')} /><FeatureCard number="03" icon={MessageCircle} title={t.quick} text={t.quickText} action={t.whatsapp} href={whatsappUrl} /></div></div></section>

    <section className="section dark-cta"><div className="container cta-inner"><div><p className="eyebrow eyebrow-light"><span />{t.contact}</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p></div><div className="cta-actions"><a className="button button-gold" href="tel:9490218555"><Phone size={17} />{t.call}</a><a className="button button-light" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} />{t.whatsapp}</a></div></div></section>
  </>;
}

function FeatureCard({ number, icon: Icon, title, text, action, onClick, href }: { number: string; icon: typeof ShieldCheck; title: string; text: string; action: string; onClick?: () => void; href?: string }) {
  const inner = <><div className="feature-top"><span className="feature-number">{number}</span><Icon size={24} /></div><h3>{title}</h3><p>{text}</p><span className="card-link">{action}<ArrowRight size={15} /></span></>;
  return href ? <a className="feature-card" href={href} target="_blank" rel="noreferrer">{inner}</a> : <button className="feature-card" onClick={onClick}>{inner}</button>;
}

function Agent({ t, whatsappUrl }: { t: typeof copy.en; whatsappUrl: string }) {
  const steps = [{ n: '01', title: 'Who can apply', text: 'LIC looks for people who are service-oriented, good communicators and comfortable meeting new people.' }, { n: '02', title: 'Interview & selection', text: 'Contact a nearby LIC Branch Office and meet the Development Officer. The Branch Manager conducts an interview.' }, { n: '03', title: 'Training', text: 'Selected candidates are sent to a Divisional or Agency Training Centre for 25 hours of life insurance business training.' }, { n: '04', title: 'Examination & appointment', text: 'After training, candidates appear for the pre-recruitment examination conducted by IRDAI. Successful candidates receive an appointment letter and identity card.' }];
  return <><PageHero eyebrow="A NEW PROFESSIONAL DIRECTION" title="Become an LIC agent" text="A people-focused opportunity to learn, connect and help families understand their protection choices." icon={GraduationCap} /><section className="section"><div className="container two-column"><div><p className="eyebrow"><span />OFFICIAL PROCESS</p><h2>What the path looks like</h2><p className="body-large">The steps below are based on the current guidance published by LIC. Requirements and process may be subject to applicable regulations and official updates.</p><div className="steps-list">{steps.map((step) => <div className="step-item" key={step.n}><span className="step-number">{step.n}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></div>)}</div></div><aside className="info-panel"><div className="info-icon"><ShieldCheck /></div><p className="eyebrow">KEEP IN MIND</p><h3>Built on learning and service</h3><p>Being an agent involves understanding life insurance, meeting people, explaining options clearly and supporting clients within official policy terms.</p><ul className="check-list"><li><Check size={16} />No guaranteed income</li><li><Check size={16} />No guaranteed customers</li><li><Check size={16} />No guaranteed appointment</li></ul><a className="text-link" href={OFFICIAL.guidelines} target="_blank" rel="noreferrer">Read official LIC guidance <ExternalLink size={15} /></a></aside></div></section><section className="section soft-section"><div className="container cta-card"><div><p className="eyebrow"><span />PERSONAL GUIDANCE</p><h2>Interested in becoming an LIC agent?</h2><p>Start a conversation with Mukkamalla Srivardhan Reddy about the process and your questions.</p></div><div className="cta-actions"><a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} />{t.whatsapp}</a><a className="button button-outline" href="tel:9490218555"><Phone size={17} />{t.call}</a></div></div></section><section className="section slim-disclaimer"><div className="container"><p><strong>{t.official}:</strong> {t.disclaimer}</p></div></section></>;
}

function Policies({ t, navigate }: { t: typeof copy.en; navigate: (p: Page) => void }) {
  return <><PageHero eyebrow="EXPLORE WITH CLARITY" title="Find the right conversation before the right policy." text="Different life stages call for different questions. Start with the purpose, then review official LIC information before making a decision." icon={WalletCards} /><section className="section"><div className="container"><div className="section-heading centered"><p className="eyebrow"><span />FOUR WAYS TO THINK ABOUT IT</p><h2>Explore by purpose</h2><p>These are broad categories for understanding. Actual features, eligibility, premiums and benefits depend on the specific official policy documents.</p></div><div className="policy-grid">{categories.map(({ icon: Icon, title, text, link, telugu }) => <article className="policy-card" key={title}><div className="policy-icon"><Icon size={25} /></div><p className="policy-tag">{telugu}</p><h3>{title}</h3><p>{text}</p><div className="policy-bottom"><a className="text-link" href={link} target="_blank" rel="noreferrer">Official information <ExternalLink size={14} /></a><button className="round-arrow" onClick={() => navigate('contact')} aria-label={`Enquire about ${title}`}><ArrowRight size={17} /></button></div></article>)}</div></div></section><section className="section dark-cta"><div className="container cta-inner"><div><p className="eyebrow eyebrow-light"><span />A PERSONAL CONVERSATION</p><h2>Not sure where to begin?</h2><p>Talk through your goals and questions without pressure. Official terms always come first.</p></div><a className="button button-gold" onClick={() => navigate('contact')}>Enquire with Srivardhan <ArrowRight size={17} /></a></div></section><section className="section slim-disclaimer"><div className="container"><p>{t.disclaimer}</p></div></section></>;
}

function Contact({ t, qrUrl, whatsappUrl }: { t: typeof copy.en; qrUrl: string; whatsappUrl: string }) {
  return <><PageHero eyebrow="DIRECT CONNECTION" title={t.contactTitle} text={t.contactText} icon={MessageCircle} /><section className="section contact-section"><div className="container contact-grid"><div className="contact-details"><div className="profile-mini"><img src="/images/image copy.png" alt="Mukkamalla Srivardhan Reddy" /><div><strong>{CONTACT.name}</strong><span>{CONTACT.designation}</span></div></div><div className="contact-number"><span>Phone</span><a href="tel:9490218555">{CONTACT.phone}</a></div><div className="contact-actions"><a className="button button-primary" href="tel:9490218555"><Phone size={17} />{t.call}</a><a className="button button-outline" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} />{t.whatsapp}</a><button className="button button-soft" onClick={downloadContact}><UserRound size={17} />{t.save}</button></div><p className="contact-note">For email, please use WhatsApp or call directly. No email address has been provided.</p></div><div className="qr-grid"><div className="qr-card"><p className="eyebrow"><span />WHATSAPP BUSINESS</p><h3>Connect on WhatsApp</h3><p>Scan the QR code to start a WhatsApp conversation with Mukkamalla Srivardhan Reddy.</p><img src="/images/image.png" alt="WhatsApp Business QR code for Mukkamalla Srivardhan Reddy" /><a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">Open WhatsApp <ArrowRight size={15} /></a></div><div className="digital-card"><div className="digital-top"><QrCode size={22} /><span>Digital visiting card</span></div><h3>Carry this profile with you.</h3><p>Save this page to your phone or scan the QR code on the physical visiting card or keychain to access this profile.</p><div className="website-qr"><img src={qrUrl} alt="QR code linking to this website" /></div><small>Website QR · editable in the site settings</small></div></div></div></section><section className="section slim-disclaimer"><div className="container"><p>{t.disclaimer}</p></div></section></>;
}

function PageHero({ eyebrow, title, text, icon: Icon }: { eyebrow: string; title: string; text: string; icon: typeof GraduationCap }) {
  return <section className="page-hero"><div className="container page-hero-inner"><div><p className="eyebrow eyebrow-light"><span />{eyebrow}</p><h1>{title}</h1><p>{text}</p></div><div className="page-hero-icon"><Icon size={42} strokeWidth={1.4} /></div></div></section>;
}

function Footer({ t, navigate, whatsappUrl }: { t: typeof copy.en; navigate: (p: Page) => void; whatsappUrl: string }) {
  return <footer className="site-footer"><div className="container footer-main"><div className="footer-brand"><a className="brand brand-light" href="#home"><span className="brand-mark"><Sparkles size={17} /></span><span><strong>SRIVARDHAN</strong><small>{CONTACT.designation}</small></span></a><p>{t.independent}</p></div><div className="footer-links"><h4>Explore</h4><button onClick={() => navigate('home')}>{t.nav.home}</button><button onClick={() => navigate('agent')}>{t.nav.agent}</button><button onClick={() => navigate('policies')}>{t.nav.policies}</button><button onClick={() => navigate('contact')}>{t.nav.contact}</button></div><div className="footer-contact"><h4>Connect</h4><a href="tel:9490218555"><Phone size={15} />{t.call}</a><a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={15} />{t.whatsapp}</a><button onClick={() => navigate('contact')}><ArrowRight size={15} />{t.nav.contact}</button></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {CONTACT.name}</span><span>Independent professional website · LIC information subject to official documents</span></div></footer>;
}

function getPageFromHash(): Page {
  const hash = window.location.hash.replace('#', '');
  return hash === 'agent' || hash === 'policies' || hash === 'contact' ? hash : 'home';
}

function downloadContact() {
  const vcard = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${CONTACT.name}`, 'ORG:LIC', `TITLE:${CONTACT.designation}`, `TEL;TYPE=CELL:${CONTACT.phone}`, `URL:${CONTACT.website}`, 'END:VCARD'].join('\r\n');
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'mukkamalla-srivardhan-reddy.vcf';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export default App;
