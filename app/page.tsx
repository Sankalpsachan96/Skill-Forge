"use client";

import { useEffect, useState } from "react";
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, BookOpen, BriefcaseBusiness, CalendarDays, Check, ChevronDown, CircleHelp, Compass, Flame, GraduationCap, Home, Layers3, MessageCircle, Plus, Search, Settings2, Sparkles, Sun, Moon, Monitor, Target, Users, WandSparkles, Zap } from "lucide-react";

const nav = [
  { label: "OVERVIEW", items: [{ name: "Campus home", icon: Home }, { name: "Discover people", icon: Compass }, { name: "Skill exchange", icon: ArrowDownRight }] },
  { label: "BUILD TOGETHER", items: [{ name: "Team Forge", icon: Users }, { name: "Project arena", icon: Layers3 }, { name: "Community", icon: MessageCircle }] },
  { label: "YOUR GROWTH", items: [{ name: "Skill passport", icon: GraduationCap }, { name: "Learning paths", icon: BookOpen }, { name: "Opportunities", icon: BriefcaseBusiness }] }
];
const people = [
  { initials: "AS", name: "Aarav Sharma", college: "PSIT · Computer Science", skills: ["React", "UI/UX", "Figma"], offer: "Can teach React", want: "Wants to learn Python", color: "mint" },
  { initials: "PM", name: "Priya Mishra", college: "PSIT · IT", skills: ["Python", "Machine Learning", "SQL"], offer: "Can teach Python", want: "Wants to learn UI/UX", color: "violet" },
  { initials: "RV", name: "Rohan Verma", college: "PSIT · Computer Science", skills: ["Node.js", "MongoDB", "Docker"], offer: "Can teach Backend", want: "Wants to learn DevOps", color: "orange" }
];
const activity = [
  { initials: "NK", name: "Neha Kapoor", action: "shared a new project", detail: "Campus Eats — a food discovery app", time: "12 min ago", color: "pink" },
  { initials: "AS", name: "Aarav Sharma", action: "is looking for a teammate", detail: "Building an AI-powered study buddy", time: "38 min ago", color: "mint" },
  { initials: "DG", name: "Dev Gupta", action: "completed a skill challenge", detail: "JavaScript · DOM Mastery", time: "1 hr ago", color: "blue" }
];

export default function HomePage() {
  const [active, setActive] = useState("Campus home");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [joined, setJoined] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");
  useEffect(() => {
    const saved = window.localStorage.getItem("skillforge-theme");
    if (saved === "light" || saved === "dark" || saved === "system") setTheme(saved);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    const resolved = theme === "system" ? (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : theme;
    root.dataset.theme = resolved;
    window.localStorage.setItem("skillforge-theme", theme);
  }, [theme]);
  const visiblePeople = people.filter(p => (p.name + p.skills.join(" ")).toLowerCase().includes(query.toLowerCase()));
  return <main className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark"><Flame size={20} fill="currentColor" /></span><span>skillforge<span className="brand-period">.</span><small>STUDENT NETWORK</small></span></a>
      <div className="campus-switch"><div className="campus-icon"><GraduationCap size={18}/></div><div><b>PSIT Kanpur</b><small>Verified campus</small></div><ChevronDown size={15}/></div>
      <div className="nav-scroll">{nav.map(group => <section className="nav-group" key={group.label}><p className="nav-label">{group.label}</p>{group.items.map(item => <button key={item.name} onClick={() => setActive(item.name)} className={active === item.name ? "nav-item selected" : "nav-item"}><item.icon size={17}/><span>{item.name}</span>{item.name === "Skill exchange" && <i className="nav-count">4</i>}</button>)}</section>)}</div>
      <div className="sidebar-bottom"><div className="forge-tip"><div className="tip-icon"><Sparkles size={16}/></div><b>Your next skill is one connection away.</b><p>Find someone who knows what you want to learn.</p><button onClick={() => setActive("Discover people")}>Explore campus <ArrowRight size={14}/></button></div><button className="nav-item"><Settings2 size={17}/>Settings</button><div className="profile-mini"><div className="avatar avatar-you">SS</div><div><b>Sankalp Sachan</b><small>Student account</small></div><ChevronDown size={15}/></div></div>
    </aside>
    <section className="main-area"><header className="topbar"><div className="breadcrumb">Campus <span>/</span> <b>{active}</b></div><div className="top-actions"><label className="theme-control" aria-label="Choose appearance">{theme === "light" ? <Sun size={15}/> : theme === "dark" ? <Moon size={15}/> : <Monitor size={15}/>}<select aria-label="Theme preference" value={theme} onChange={e => setTheme(e.target.value as "light" | "dark" | "system")}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select><ChevronDown size={12}/></label><div className="search-global"><Search size={16}/><input placeholder="Search anything..." value={query} onChange={e => setQuery(e.target.value)}/><kbd>⌘ K</kbd></div><button className="icon-button"><Bell size={18}/><i/></button><div className="top-avatar">SS</div></div></header>
      <div className={`content ${active === "Discover people" ? "dashboard-hidden" : ""}`}><div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> WEDNESDAY, 24 DECEMBER 2026</div><h1>Your campus.<br/><em>Your next big thing.</em></h1><p className="welcome-sub">Good morning, Sankalp. Here's what's happening in your network.</p></div><button className="primary-button" onClick={() => setActive("Skill passport")}><Plus size={17}/> Add a skill</button></div>
      <div className="hero-grid"><div className="hero-card"><div className="hero-copy"><span className="pill pill-lime"><Sparkles size={12}/> YOUR CAMPUS PULSE</span><h2>Great things happen<br/>when skills <i>connect.</i></h2><p>There are <b>128 students</b> building, learning and sharing at PSIT this week. Find your people.</p><button className="hero-button" onClick={() => setActive("Discover people")}>Explore your campus <ArrowUpRight size={16}/></button></div><div className="orbit-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><div className="orbit-core"><Flame size={31} fill="currentColor"/></div><span className="orbit-node node-a">UI</span><span className="orbit-node node-b">AI</span><span className="orbit-node node-c">DSA</span><span className="orbit-node node-d">✳</span><span className="orbit-node node-e">JS</span></div><div className="hero-index">01 <span>— CAMPUS NETWORK</span></div></div><div className="side-stat"><div className="stat-top"><span className="stat-icon"><Users size={17}/></span><span className="stat-trend"><ArrowUpRight size={13}/> 12%</span></div><p>ACTIVE STUDENTS</p><strong>128</strong><small>+14 joined this month</small><div className="mini-avatars"><span>AS</span><span>PM</span><span>RV</span><span>NK</span><i>+124</i></div><div className="stat-divider"/><div className="stat-bottom"><span>Campus connections</span><b>Growing <Activity size={14}/></b></div></div></div>
      <div className="section-heading"><div><div className="eyebrow">MAKE YOUR NEXT MOVE</div><h2>Pick up where you grow.</h2></div><button className="text-link" onClick={() => setActive("Skill passport")}>View your progress <ArrowRight size={15}/></button></div>
      <div className="metrics-grid"><div className="metric-card"><div className="metric-head"><span className="metric-icon lime"><Target size={17}/></span><span className="metric-kicker">YOUR SKILL PASSPORT</span><ArrowUpRight size={16}/></div><strong>06 <small>/ 10</small></strong><p>Skills on your passport</p><div className="progress-track"><i style={{width:"60%"}}/></div><div className="metric-foot"><span>60% profile strength</span><b>+2 this month</b></div></div><div className="metric-card"><div className="metric-head"><span className="metric-icon purple"><Zap size={17}/></span><span className="metric-kicker">FORGE SCORE</span><ArrowUpRight size={16}/></div><strong>740</strong><p>Your contribution score</p><div className="score-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="metric-foot"><span>Top 18% on campus</span><b>+85 this week</b></div></div><div className="metric-card"><div className="metric-head"><span className="metric-icon orange"><MessageCircle size={17}/></span><span className="metric-kicker">SKILL EXCHANGE</span><ArrowUpRight size={16}/></div><strong>04</strong><p>Open exchange requests</p><div className="exchange-chips"><span>2 teaching</span><span>2 learning</span></div><div className="metric-foot"><span>2 new matches</span><b>View requests <ArrowRight size={12}/></b></div></div></div>
      <div className="two-column"><section className="panel people-panel"><div className="panel-heading"><div><div className="eyebrow">PEOPLE TO KNOW</div><h2>Skill matches <span className="heading-count">03</span></h2></div><button className="icon-button subtle"><SlidersIcon/></button></div><p className="panel-desc">Students who can teach what you want to learn — and learn what you know.</p><div className="people-list">{visiblePeople.slice(0,showAll?3:3).map(person=><article className="person-row" key={person.name}><div className={`avatar avatar-${person.color}`}>{person.initials}</div><div className="person-main"><b>{person.name} <span className="verified"><Check size={10}/></span></b><small>{person.college}</small><div className="skill-tags">{person.skills.map(s=><span key={s}>{s}</span>)}</div><div className="exchange-lines"><span className="teach"><ArrowUpRight size={12}/>{person.offer}</span><span className="learn"><ArrowDownRight size={12}/>{person.want}</span></div></div><button className="connect-button" onClick={() => setJoined(true)}>{joined?"Requested":"Connect"} <ArrowUpRight size={13}/></button></article>)}</div><button className="panel-footer" onClick={()=>setActive("Discover people")}>Discover all students <ArrowRight size={15}/></button></section>
      <section className="panel activity-panel"><div className="panel-heading"><div><div className="eyebrow">HAPPENING AROUND YOU</div><h2>Campus pulse <span className="pulse-live">LIVE</span></h2></div><button className="text-link compact" onClick={()=>setActive("Community")}>See all <ArrowRight size={14}/></button></div><div className="activity-list">{activity.map((a,i)=><article className="activity-row" key={a.name}><div className={`avatar avatar-${a.color}`}>{a.initials}</div><div className="activity-copy"><p><b>{a.name}</b> {a.action}</p><strong>{a.detail}</strong><small>{a.time}</small></div><span className="activity-dot"/></article>)}</div><div className="challenge-card"><div className="challenge-symbol"><WandSparkles size={20}/></div><div><span>THIS WEEK'S CHALLENGE</span><b>Build something useful with AI</b><small>3 days left · 18 participants</small></div><button onClick={()=>setActive("Challenges")}><ArrowUpRight size={17}/></button></div></section></div>
      <footer className="footer"><span>SKILLFORGE <i>©</i> 2026</span><span>BUILT FOR STUDENTS, BY STUDENTS <span className="footer-heart">✳</span></span><a href="#">Need help? <CircleHelp size={12}/></a></footer>
      </div>{active === "Discover people" && <DiscoverPage query={query} />}</section>
  </main>;
}

type DiscoverProps = { query: string };
const discoverStudents = [
  { initials: "AS", name: "Aarav Sharma", college: "PSIT Kanpur", course: "B.Tech · Computer Science", year: "2nd Year", skills: ["React", "UI/UX", "Figma"], teaches: "React & UI design", learns: "Python", bio: "Building useful products and looking for people who love shipping ideas.", color: "mint", verified: true },
  { initials: "PM", name: "Priya Mishra", college: "PSIT Kanpur", course: "B.Tech · Information Technology", year: "3rd Year", skills: ["Python", "Machine Learning", "SQL"], teaches: "Python basics", learns: "UI/UX", bio: "Interested in practical AI projects, data and peer learning.", color: "violet", verified: true },
  { initials: "RV", name: "Rohan Verma", college: "PSIT Kanpur", course: "B.Tech · Computer Science", year: "2nd Year", skills: ["Node.js", "MongoDB", "Docker"], teaches: "Backend development", learns: "DevOps", bio: "Backend developer exploring cloud deployment and open source.", color: "orange", verified: true },
  { initials: "NK", name: "Neha Kapoor", college: "PSIT Kanpur", course: "BCA · Computer Applications", year: "1st Year", skills: ["Canva", "Content", "Research"], teaches: "Visual storytelling", learns: "Frontend development", bio: "I enjoy turning early ideas into clear stories and prototypes.", color: "pink", verified: true },
  { initials: "DG", name: "Dev Gupta", college: "PSIT Kanpur", course: "B.Tech · Computer Science", year: "4th Year", skills: ["Java", "DSA", "Spring Boot"], teaches: "DSA & Java", learns: "System design", bio: "Preparing for product engineering roles and mentoring juniors.", color: "blue", verified: true },
  { initials: "SI", name: "Sara Imam", college: "PSIT Kanpur", course: "BCA · Computer Applications", year: "2nd Year", skills: ["HTML", "CSS", "JavaScript"], teaches: "Web fundamentals", learns: "React", bio: "Learning by building small web experiences with friends.", color: "mint", verified: true }
];
function DiscoverPage({ query }: DiscoverProps) {
  const [skill, setSkill] = useState("All skills");
  const [year, setYear] = useState("All years");
  const [sort, setSort] = useState("Recommended");
  const [connected, setConnected] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const skills = ["All skills", "React", "Python", "UI/UX", "Java", "DSA", "Node.js", "Machine Learning"];
  const filtered = discoverStudents.filter(student => {
    const q = query.toLowerCase().trim();
    const matchesQuery = !q || [student.name, student.college, student.course, ...student.skills].join(" ").toLowerCase().includes(q);
    const matchesSkill = skill === "All skills" || student.skills.some(s => s.toLowerCase() === skill.toLowerCase());
    const matchesYear = year === "All years" || student.year === year;
    return matchesQuery && matchesSkill && matchesYear;
  }).sort((a,b) => sort === "Name A–Z" ? a.name.localeCompare(b.name) : 0);
  const toggleConnect = (name: string) => setConnected(current => current.includes(name) ? current.filter(x => x !== name) : [...current, name]);
  return <div className="content discover-page">
    <div className="discover-intro"><div><div className="eyebrow"><span className="live-dot"/> YOUR CAMPUS NETWORK</div><h1>Find your <em>people.</em></h1><p className="welcome-sub">Discover students who share your interests, complement your skills and want to build something together.</p></div><div className="discover-count"><Users size={17}/><b>128</b><span>students on campus</span></div></div>
    <div className="discover-toolbar"><div className="discover-search"><Search size={17}/><input aria-label="Search students" placeholder="Search by name, course or skill..." value={query} readOnly/><kbd>Use top search</kbd></div><button className={showFilters ? "filter-button active" : "filter-button"} onClick={()=>setShowFilters(v=>!v)}><Settings2 size={15}/> Filters <span>{(skill!=="All skills"?1:0)+(year!=="All years"?1:0)}</span></button><select className="sort-select" aria-label="Sort students" value={sort} onChange={e=>setSort(e.target.value)}><option>Recommended</option><option>Name A–Z</option></select></div>
    {showFilters && <div className="filter-panel"><label>SKILL INTEREST<select value={skill} onChange={e=>setSkill(e.target.value)}>{skills.map(x=><option key={x}>{x}</option>)}</select></label><label>ACADEMIC YEAR<select value={year} onChange={e=>setYear(e.target.value)}>{["All years","1st Year","2nd Year","3rd Year","4th Year"].map(x=><option key={x}>{x}</option>)}</select></label><button className="clear-filters" onClick={()=>{setSkill("All skills");setYear("All years")}}>Clear filters</button></div>}
    <div className="discover-subhead"><div><b>Students to discover</b><span>{filtered.length} profiles</span></div><div className="campus-only"><span className="live-dot"/> PSIT Kanpur · Verified campus</div></div>
    {filtered.length ? <div className="student-grid">{filtered.map(student=><article className="student-card" key={student.name}><div className="student-card-top"><div className={`avatar avatar-${student.color} student-avatar`}>{student.initials}</div><span className="verified-label"><Check size={11}/> Verified</span><button className="student-more" aria-label={`More about ${student.name}`}><ArrowUpRight size={16}/></button></div><h3>{student.name}</h3><p className="student-course">{student.course}</p><div className="student-college"><GraduationCap size={13}/>{student.college}<span>·</span>{student.year}</div><p className="student-bio">{student.bio}</p><div className="student-skills">{student.skills.map(tag=><span key={tag}>{tag}</span>)}</div><div className="student-exchange"><div><span className="exchange-label teach-label"><ArrowUpRight size={11}/> CAN TEACH</span><b>{student.teaches}</b></div><div><span className="exchange-label learn-label"><ArrowDownRight size={11}/> WANTS TO LEARN</span><b>{student.learns}</b></div></div><button className={connected.includes(student.name)?"student-connect requested":"student-connect"} onClick={()=>toggleConnect(student.name)}>{connected.includes(student.name) ? <><Check size={14}/> Request sent</> : <><Plus size={14}/> Connect <ArrowUpRight size={14}/></>}</button></article>)}</div> : <div className="empty-discover"><Search size={24}/><b>No students match these filters</b><p>Try another skill, year or search term.</p><button onClick={()=>{setSkill("All skills");setYear("All years")}}>Reset filters</button></div>}
    <div className="discover-note"><Sparkles size={15}/><span>Profiles shown here are sample UI data. Real verified student profiles will appear once authentication and the database are connected.</span></div>
  </div>;
}

function SlidersIcon(){return <Settings2 size={17}/>}
