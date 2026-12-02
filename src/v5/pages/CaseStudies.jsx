import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Seo from "../components/Seo";

/* Filter categories */
const FILTERS = [
  { cat: "all", label: "All" },
  { cat: "digestion", label: "Digestion" },
  { cat: "energy", label: "Energy" },
  { cat: "brain", label: "Gut-Brain" },
  { cat: "skin", label: "Skin" },
  { cat: "womens", label: "Women's health" },
];

/* Patient cards */
const CARDS = [
  {
    id: "aravind",
    cats: "digestion brain",
    av: "A",
    avStyle: undefined,
    name: "Aravind",
    meta: "46 · Male · 4 weeks",
    tags: ["Gas & bloating", "Nausea", "Fatigue"],
    stats: [
      { n: "44%", l: "Gas ↓" },
      { n: "42%", l: "Nausea ↓" },
      { n: "33%", l: "Bloating ↓" },
    ],
  },
  {
    id: "subashan",
    cats: "digestion energy",
    av: "S",
    avStyle: { background: "#4a7a52" },
    name: "Subashan",
    meta: "21 · Male · 3 weeks",
    tags: ["High-protein diet", "Bloating", "Energy"],
    stats: [
      { n: "~100%", l: "Energy ↑" },
      { n: "Gone", l: "Bloating" },
      { n: "Better", l: "Bowel" },
    ],
  },
  {
    id: "alex",
    cats: "digestion brain",
    av: "Al",
    avStyle: { background: "var(--green-br)" },
    name: "Alex",
    meta: "40 · Male · 1 month",
    tags: ["Gas & urgency", "Anxiety", "Sleep"],
    stats: [
      { n: "100%", l: "Pain gone" },
      { n: "100%", l: "Urgency gone" },
      { n: "71%", l: "Gas ↓" },
    ],
  },
  {
    id: "deepan",
    cats: "digestion skin brain",
    av: "D",
    avStyle: { background: "#385c40" },
    name: "Deepan",
    meta: "20 · Male · 3 weeks",
    tags: ["Urgency", "Sugar cravings", "Acne"],
    stats: [
      { n: "57%", l: "Cravings ↓" },
      { n: "50%", l: "Gas ↓" },
      { n: "Better", l: "Urgency" },
    ],
  },
  {
    id: "chakradhar",
    cats: "digestion brain energy",
    av: "C",
    avStyle: { background: "#234f2b" },
    name: "Chakradhar",
    meta: "25 · Male · 30 days",
    tags: ["Brain fog", "Bad breath", "Fatigue"],
    stats: [
      { n: "75%", l: "Oral health" },
      { n: "67%", l: "Fatigue ↓" },
      { n: "60%", l: "Brain fog ↓" },
    ],
  },
  {
    id: "karthikayan",
    cats: "digestion skin brain energy",
    av: "K",
    avStyle: { background: "var(--leaf)", color: "var(--forest)" },
    name: "Karthikayan",
    meta: "30 · Male · 30 days",
    tags: ["Bloating", "Cravings", "Acne"],
    stats: [
      { n: "100%", l: "Cravings gone" },
      { n: "90%", l: "Bloating ↓" },
      { n: "80%", l: "Mood ↑" },
    ],
  },
  {
    id: "shweta",
    cats: "digestion brain womens energy",
    av: "Sw",
    avStyle: { background: "rgba(95,163,67,.7)" },
    name: "Shweta",
    meta: "36 · Female · 30 days",
    tags: ["Constipation", "Headaches", "Mood"],
    stats: [
      { n: "80%", l: "Irritability ↓" },
      { n: "80%", l: "Fatigue ↓" },
      { n: "63%", l: "Constipation ↓" },
    ],
  },
  {
    id: "nimesh",
    cats: "digestion brain energy",
    av: "N",
    avStyle: { background: "#2e5e3b" },
    name: "Nimesh",
    meta: "35 · Male · 30 days",
    tags: ["Bloating", "High-protein diet", "Mood"],
    stats: [
      { n: "100%", l: "Bloating gone" },
      { n: "100%", l: "Mood ↑" },
      { n: "67%", l: "Fatigue ↓" },
    ],
  },
  {
    id: "shreya",
    cats: "digestion brain womens",
    av: "Sj",
    avStyle: { background: "#4e8a43" },
    name: "Shreya",
    meta: "31 · Female · 30 days",
    tags: ["Gas & bloating", "Headaches", "Constipation"],
    stats: [
      { n: "80%", l: "Gas ↓" },
      { n: "75%", l: "Headaches ↓" },
      { n: "67%", l: "Bloating ↓" },
    ],
  },
  {
    id: "prakriti",
    cats: "digestion brain energy womens",
    av: "Py",
    avStyle: { background: "#356844" },
    name: "Dr. Prakriti",
    meta: "24 · Female · 30 days",
    tags: ["Brain fog", "Fatigue", "Sugar cravings"],
    stats: [
      { n: "100%", l: "Brain fog gone" },
      { n: "100%", l: "Gas gone" },
      { n: "100%", l: "Mood ↑" },
    ],
  },
  {
    id: "ruchika",
    cats: "digestion brain womens",
    av: "R",
    avStyle: { background: "#3f7a53" },
    name: "Ruchika",
    meta: "41 · Female · 30 days",
    tags: ["Brain fog", "Mood", "Women's health"],
    stats: [
      { n: "20%", l: "Low mood ↓" },
      { n: "17%", l: "Brain fog ↓" },
      { n: "Lighter", l: "Menstrual comfort" },
    ],
  },
  {
    id: "kabir",
    cats: "digestion energy",
    av: "Km",
    avStyle: { background: "#2b593c" },
    name: "Kabir",
    meta: "23 · Male · 30 days",
    tags: ["Bloating", "Gas & burping", "Outside food"],
    stats: [
      { n: "40%", l: "Bloating ↓" },
      { n: "40%", l: "Gas ↓" },
      { n: "Better", l: "Energy" },
    ],
  },
  {
    id: "manish",
    cats: "digestion brain skin",
    av: "M",
    avStyle: { background: "#32643f" },
    name: "Manish",
    meta: "Male · 30 days · High-protein diet",
    tags: ["Bloating", "Sugar cravings", "Skin"],
    stats: [
      { n: "100%", l: "Bloating gone" },
      { n: "89%", l: "Cravings ↓" },
      { n: "86%", l: "Gas ↓" },
    ],
  },
  {
    id: "ashita",
    cats: "digestion brain energy skin womens",
    av: "As",
    avStyle: { background: "#437f52" },
    name: "Ashita",
    meta: "26 · Female · 500 mg",
    tags: ["Bloating", "Fatigue", "Sleep"],
    stats: [
      { n: "100%", l: "Bloating gone" },
      { n: "80%", l: "Mood ↑" },
      { n: "71%", l: "Fatigue ↓" },
    ],
  },
  {
    id: "divya",
    cats: "digestion energy womens",
    av: "Dc",
    avStyle: { background: "#295c48" },
    name: "Divya",
    meta: "Female · Postbiotic",
    tags: ["Gas & burping", "Incomplete evacuation", "Energy"],
    stats: [
      { n: "100%", l: "Gas gone" },
      { n: "71%", l: "Evacuation ↑" },
      { n: "71%", l: "Fatigue ↓" },
    ],
  },
  {
    id: "sahana",
    cats: "digestion brain energy womens",
    av: "Sa",
    avStyle: { background: "#3c7548" },
    name: "Sahana",
    meta: "31 · Female · Postbiotic",
    tags: ["Sugar cravings", "Evacuation", "Nausea"],
    stats: [
      { n: "89%", l: "Cravings ↓" },
      { n: "7→0", l: "Evacuation" },
      { n: "7→0", l: "Nausea" },
    ],
  },
  {
    id: "varshita",
    cats: "digestion brain skin womens",
    av: "V",
    avStyle: { background: "#41734d" },
    name: "Varshita",
    meta: "24 · Female · Postbiotic",
    tags: ["Stomach cramps", "Constipation", "Sleep"],
    stats: [
      { n: "100%", l: "Cramps gone" },
      { n: "63%", l: "Sleep ↑" },
      { n: "Better", l: "Constipation" },
    ],
  },
  {
    id: "manish",
    cats: "digestion brain skin",
    av: "M",
    avStyle: { background: "#32643f" },
    name: "Manish",
    meta: "Male · 30 days · High-protein diet",
    tags: ["Bloating", "Sugar cravings", "Skin"],
    stats: [
      { n: "100%", l: "Bloating gone" },
      { n: "89%", l: "Cravings ↓" },
      { n: "86%", l: "Gas ↓" },
    ],
  },
  {
    id: "ashita",
    cats: "digestion brain energy skin womens",
    av: "As",
    avStyle: { background: "#437f52" },
    name: "Ashita",
    meta: "26 · Female · 500 mg",
    tags: ["Bloating", "Fatigue", "Sleep"],
    stats: [
      { n: "100%", l: "Bloating gone" },
      { n: "80%", l: "Mood ↑" },
      { n: "71%", l: "Fatigue ↓" },
    ],
  },
  {
    id: "divya",
    cats: "digestion energy womens",
    av: "Dc",
    avStyle: { background: "#295c48" },
    name: "Divya",
    meta: "Female · Postbiotic",
    tags: ["Gas & burping", "Incomplete evacuation", "Energy"],
    stats: [
      { n: "100%", l: "Gas gone" },
      { n: "71%", l: "Evacuation ↑" },
      { n: "71%", l: "Fatigue ↓" },
    ],
  },
  {
    id: "sahana",
    cats: "digestion brain energy womens",
    av: "Sa",
    avStyle: { background: "#3c7548" },
    name: "Sahana",
    meta: "31 · Female · Postbiotic",
    tags: ["Sugar cravings", "Evacuation", "Nausea"],
    stats: [
      { n: "89%", l: "Cravings ↓" },
      { n: "7→0", l: "Evacuation" },
      { n: "7→0", l: "Nausea" },
    ],
  },
  {
    id: "varshita",
    cats: "digestion brain skin womens",
    av: "V",
    avStyle: { background: "#41734d" },
    name: "Varshita",
    meta: "24 · Female · Postbiotic",
    tags: ["Stomach cramps", "Constipation", "Sleep"],
    stats: [
      { n: "100%", l: "Cramps gone" },
      { n: "63%", l: "Sleep ↑" },
      { n: "Better", l: "Constipation" },
    ],
  },
];

/* Expandable case detail item (.v5-cs-item), max-height accordion */
function CsItem({ id, open, onToggle, itemRef, av, avStyle, title, meta, children }) {
  const body = useRef(null);
  useEffect(() => {
    const el = body.current;
    if (!el) return;
    el.style.maxHeight = open ? el.scrollHeight + "px" : "0px";
  }, [open]);
  return (
    <div className={`v5-cs-item${open ? " open" : ""}`} id={`v5-${id}`} ref={itemRef}>
      <div className="v5-cs-item__head" onClick={onToggle}>
        <div className="v5-cs-item__l">
          <span className="v5-cscard__av" style={avStyle}>{av}</span>
          <div>
            <div className="v5-cs-item__title">{title}</div>
            <div className="v5-cs-item__meta">{meta}</div>
          </div>
        </div>
        <span className="v5-cs-item__ic">+</span>
      </div>
      <div className="v5-cs-item__body" ref={body}>
        <div className="v5-cs-item__content">{children}</div>
      </div>
    </div>
  );
}

export function CaseStudyCards({ onOpenCase }) {
  const [cat, setCat] = useState("all");
  const navigate = useNavigate();
  const handleOpen = onOpenCase || ((id) => navigate(`#${id}`));

  return (
    <>
      {/* Filter */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "clamp(22px,3vw,36px)" }}>
        {FILTERS.map((f, i) => (
          <button
            key={f.cat}
            className={i === 0 ? "btn btn--dark" : "btn"}
            onClick={() => setCat(f.cat)}
            style={
              cat === f.cat
                ? { fontSize: ".72rem", background: "var(--ink)", color: "#fff" }
                : { fontSize: ".72rem" }
            }
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="v5-csgrid">
        {CARDS.map((c) => (
          <div
            key={c.id}
            className="v5-cscard"
            data-cats={c.cats}
            style={cat === "all" || c.cats.includes(cat) ? undefined : { display: "none" }}
          >
            <div className="v5-cscard__head">
              <span className="v5-cscard__av" style={c.avStyle}>{c.av}</span>
              <div>
                <div className="v5-cscard__name">{c.name}</div>
                <div className="v5-cscard__meta">{c.meta}</div>
              </div>
            </div>
            <div className="v5-cscard__tags">
              {c.tags.map((t) => <span key={t} className="v5-cscard__tag">{t}</span>)}
            </div>
            <div className="v5-cscard__stats">
              {c.stats.map((s) => (
                <div key={s.l} className="v5-cscard__stat"><div className="n">{s.n}</div><div className="l">{s.l}</div></div>
              ))}
            </div>
            <button className="v5-cscard__link" onClick={() => handleOpen(c.id)}>View full case →</button>
          </div>
        ))}
      </div>
    </>
  );
}

export function CaseStudyBrowser({ syncHash = false }) {
  const [open, setOpen] = useState({ aravind: true });
  const itemRefs = useRef({});
  const location = useLocation();

  const toggle = (id) => setOpen((o) => ({ ...o, [id]: !o[id] }));

  const openCase = (id) => {
    setOpen((o) => ({ ...o, [id]: true }));
    const el = itemRefs.current[id];
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 80);
  };

  /* Deep-link: #v5-aravind or #aravind opens + scrolls to that case */
  useEffect(() => {
    if (!syncHash) return;
    const hash = location.hash.replace(/^#/, "").replace(/^v5-/, "");
    if (!hash || !CARDS.some((c) => c.id === hash)) return;
    setOpen((o) => ({ ...o, [hash]: true }));
    const t = setTimeout(() => {
      const el = itemRefs.current[hash];
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 80);
    }, 100);
    return () => clearTimeout(t);
  }, [location.hash, syncHash]);

  return (
    <>
      <CaseStudyCards onOpenCase={openCase} />

      {/* Detail accordions */}
      <div className="v5-cs-detail">

            <CsItem
              id="aravind"
              open={!!open.aravind}
              onToggle={() => toggle("aravind")}
              itemRef={(el) => (itemRefs.current.aravind = el)}
              av="A"
              title="Aravind, Gas, Bloating & Gut-Brain"
              meta="46 · Male · 4 weeks · no dietary changes"
            >
              <div className="v5-cs-quote">"Strongest improvements in upper GI, particularly gas, nausea, and bloating, indicating reduced fermentation and improved digestive efficiency."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">44%</div><div className="l">Gas / Burping (9→5)</div></div>
                <div className="v5-cs-top"><div className="n">42%</div><div className="l">Nausea (7→4)</div></div>
                <div className="v5-cs-top"><div className="n">33%</div><div className="l">Bloating (9→6)</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Gas / Burping</td><td>9</td><td>5</td><td className="pct">44%</td></tr>
                <tr><td>Nausea</td><td>7</td><td>4</td><td className="pct">42%</td></tr>
                <tr><td>Cold Sensitivity</td><td>7</td><td>4</td><td className="pct">42%</td></tr>
                <tr><td>Bloating</td><td>9</td><td>6</td><td className="pct">33%</td></tr>
                <tr><td>Fatigue</td><td>7</td><td>5</td><td className="pct">28%</td></tr>
                <tr><td>Abdominal Pain</td><td>8</td><td>6</td><td className="pct">25%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> Most useful for individuals with high baseline upper GI distress combined with secondary gut-brain symptoms, especially when lifestyle modification is limited.</div>
              <p className="v5-cs-disc">Single participant · self-reported · no biomarker validation · no dietary control</p>
            </CsItem>

            <CsItem
              id="subashan"
              open={!!open.subashan}
              onToggle={() => toggle("subashan")}
              itemRef={(el) => (itemRefs.current.subashan = el)}
              av="S"
              avStyle={{ background: "#4a7a52", width: "40px", height: "40px", fontSize: ".9rem" }}
              title="Subashan, Bloating & Energy on High-Protein Diet"
              meta="21 · Male · 3 weeks · high-protein diet"
            >
              <div className="v5-cs-quote">"Resolution of bloating suggests improved digestive processing. The substantial increase in perceived energy is likely secondary to improved digestion and nutrient assimilation."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">~100%</div><div className="l">Energy (5→~10)</div></div>
                <div className="v5-cs-top"><div className="n">Resolved</div><div className="l">Persistent bloating</div></div>
                <div className="v5-cs-top"><div className="n">Better</div><div className="l">Bowel evacuation</div></div>
              </div>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> Most useful for individuals on high-protein diets who experience bloating, incomplete bowel movements, and associated fatigue.</div>
              <p className="v5-cs-disc">Single participant · partial qualitative data · 3-week duration</p>
            </CsItem>

            <CsItem
              id="alex"
              open={!!open.alex}
              onToggle={() => toggle("alex")}
              itemRef={(el) => (itemRefs.current.alex = el)}
              av="Al"
              avStyle={{ background: "var(--green-br)", width: "40px", height: "40px", fontSize: ".9rem" }}
              title="Alex, Gas, Urgency & Gut-Brain"
              meta="40 · Male · 1 month · no changes"
            >
              <div className="v5-cs-quote">"Resolution of abdominal pain and urgency, combined with strong reduction in gas. Mood, anxiety and sleep improvements consistent with secondary gut-brain axis effects."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Stomach pain (4→0)</div></div>
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Urgency (4→0)</div></div>
                <div className="v5-cs-top"><div className="n">71%</div><div className="l">Gas (7→2)</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Stomach Pain</td><td>4</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Urgency</td><td>4</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Gas / Burping</td><td>7</td><td>2</td><td className="pct">71%</td></tr>
                <tr><td>Mood Irritability</td><td>4</td><td>1</td><td className="pct">75%</td></tr>
                <tr><td>Anxiety</td><td>5</td><td>2</td><td className="pct">60%</td></tr>
                <tr><td>Incomplete Evacuation</td><td>6</td><td>2</td><td className="pct">67%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> Most useful for moderate digestive dysfunction with gas, bowel irregularity, urgency, and associated mood and sleep disturbances.</div>
              <p className="v5-cs-disc">Single participant · self-reported · no biomarker validation</p>
            </CsItem>

            <CsItem
              id="deepan"
              open={!!open.deepan}
              onToggle={() => toggle("deepan")}
              itemRef={(el) => (itemRefs.current.deepan = el)}
              av="D"
              avStyle={{ background: "#385c40", width: "40px", height: "40px", fontSize: ".9rem" }}
              title="Deepan, Urgency, Cravings & Multi-System"
              meta="20 · Male · 3 weeks · guided lifestyle protocol"
            >
              <div className="v5-cs-quote">"The significant drop in sugar cravings points toward modulation of gut-derived appetite signaling. Acne improvement aligns with gut-skin pathway effects."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">57%</div><div className="l">Sugar Cravings (7→3)</div></div>
                <div className="v5-cs-top"><div className="n">50%</div><div className="l">Gas (4→2)</div></div>
                <div className="v5-cs-top"><div className="n">Better</div><div className="l">Bowel urgency</div></div>
              </div>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> Useful for moderate gut instability with urgency, cravings, and digestion-linked emotional disturbance, especially with structured lifestyle guidance.</div>
              <p className="v5-cs-disc">Single participant · combined intervention · partial qualitative data</p>
            </CsItem>

            <CsItem
              id="chakradhar"
              open={!!open.chakradhar}
              onToggle={() => toggle("chakradhar")}
              itemRef={(el) => (itemRefs.current.chakradhar = el)}
              av="C"
              avStyle={{ background: "#234f2b", width: "40px", height: "40px", fontSize: ".9rem" }}
              title="Chakradhar, Brain Fog, Oral Health & Fatigue"
              meta="25 · Male · 30 days · no changes"
            >
              <div className="v5-cs-quote">"Substantial reduction in bad breath may indicate favorable changes within the oral-gut microbial environment. Complete resolution of bloating, gas, and incomplete evacuation."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">75%</div><div className="l">Bad Breath (8→2)</div></div>
                <div className="v5-cs-top"><div className="n">67%</div><div className="l">Fatigue (6→2)</div></div>
                <div className="v5-cs-top"><div className="n">60%</div><div className="l">Brain Fog (5→2)</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Bad Breath / Coated Tongue</td><td>8</td><td>2</td><td className="pct">75%</td></tr>
                <tr><td>Fatigue After Rest</td><td>6</td><td>2</td><td className="pct">67%</td></tr>
                <tr><td>Brain Fog</td><td>5</td><td>2</td><td className="pct">60%</td></tr>
                <tr><td>Stomach Aches</td><td>5</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Incomplete Evacuation</td><td>5</td><td>0</td><td className="pct">100%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> Particularly beneficial for mild-to-moderate digestive symptoms, incomplete bowel evacuation, fatigue, brain fog, and oral health concerns.</div>
              <p className="v5-cs-disc">Single participant · self-reported · no dietary controls</p>
            </CsItem>

            <CsItem
              id="karthikayan"
              open={!!open.karthikayan}
              onToggle={() => toggle("karthikayan")}
              itemRef={(el) => (itemRefs.current.karthikayan = el)}
              av="K"
              avStyle={{ background: "var(--leaf)", color: "var(--forest)", width: "40px", height: "40px", fontSize: ".9rem" }}
              title="Karthikayan, Severe Bloating, Cravings & Acne"
              meta="30 · Male · 30 days · no changes · ~90% compliance"
            >
              <div className="v5-cs-quote">"Complete resolution of sugar cravings. Bloating improved from 10/10 to 1/10, one of the most substantial improvements observed in any case."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Sugar Cravings (10→0)</div></div>
                <div className="v5-cs-top"><div className="n">90%</div><div className="l">Bloating (10→1)</div></div>
                <div className="v5-cs-top"><div className="n">80%</div><div className="l">Mood (5→1)</div></div>
              </div>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> Broad systemic impact, digestive comfort, food tolerance, sugar cravings, mood, cognitive clarity, and skin health, without dietary changes.</div>
              <p className="v5-cs-disc">Single participant · self-reported · ~90% compliance · no weekly tracking</p>
            </CsItem>

            <CsItem
              id="shweta"
              open={!!open.shweta}
              onToggle={() => toggle("shweta")}
              itemRef={(el) => (itemRefs.current.shweta = el)}
              av="Sw"
              avStyle={{ background: "rgba(95,163,67,.7)", width: "40px", height: "40px", fontSize: ".8rem" }}
              title="Shweta, Constipation, Headaches & Mood"
              meta="36 · Female · 30 days · no changes"
            >
              <div className="v5-cs-quote">"Fasting, which had previously triggered severe headaches, was no longer associated with headache episodes during supplementation. A particularly noteworthy observation."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">80%</div><div className="l">Irritability (10→2)</div></div>
                <div className="v5-cs-top"><div className="n">80%</div><div className="l">Fatigue (5→1)</div></div>
                <div className="v5-cs-top"><div className="n">63%</div><div className="l">Constipation (8→3)</div></div>
              </div>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> May benefit individuals experiencing constipation, gut-associated fatigue, irritability, and fasting-related headaches.</div>
              <p className="v5-cs-disc">Single participant · self-reported · causality cannot be established</p>
            </CsItem>

            <CsItem
              id="nimesh"
              open={!!open.nimesh}
              onToggle={() => toggle("nimesh")}
              itemRef={(el) => (itemRefs.current.nimesh = el)}
              av="N"
              avStyle={{ background: "#2e5e3b", width: "40px", height: "40px", fontSize: ".9rem" }}
              title="Nimesh, Bloating, Mood & Gut-Brain"
              meta="35 · Male · 30 days · high-protein diet (~100 g/day) · no lifestyle changes"
            >
              <div className="v5-cs-quote">"Complete resolution of bloating and mood-related symptoms, with independent confirmation of improved mood by his partner."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Bloating (4→0)</div></div>
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Mood / Irritability (3→0)</div></div>
                <div className="v5-cs-top"><div className="n">67%</div><div className="l">Fatigue After Rest (3→1)</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Mood Changes / Irritability</td><td>3</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Bloating</td><td>4</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Anxiety / Low Mood</td><td>5</td><td>2</td><td className="pct">60%</td></tr>
                <tr><td>Feeling Tired After Rest</td><td>3</td><td>1</td><td className="pct">67%</td></tr>
                <tr><td>Brain Fog</td><td>6</td><td>4</td><td className="pct">33%</td></tr>
                <tr><td>Incomplete Evacuation</td><td>6</td><td>4</td><td className="pct">33%</td></tr>
                <tr><td>Gas</td><td>4</td><td>4</td><td className="pct">No Change</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> May benefit individuals with bloating, incomplete evacuation, and gut-related mood or cognitive symptoms, including those on high-protein diets.</div>
              <p className="v5-cs-disc">Single participant · self-reported · no biomarker validation · no dietary control</p>
            </CsItem>

            <CsItem
              id="shreya"
              open={!!open.shreya}
              onToggle={() => toggle("shreya")}
              itemRef={(el) => (itemRefs.current.shreya = el)}
              av="Sj"
              avStyle={{ background: "#4e8a43", width: "40px", height: "40px", fontSize: ".8rem" }}
              title="Shreya, Gas, Headaches & Bowel Regularity"
              meta="31 · Female · 30 days · no dietary or lifestyle changes"
            >
              <div className="v5-cs-quote">"Bowel movements became regular in the morning, with marked reductions in headaches, gas, bloating, and stress intolerance."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">80%</div><div className="l">Gas / Burping (5→1)</div></div>
                <div className="v5-cs-top"><div className="n">75%</div><div className="l">Headaches / Migraines (8→2)</div></div>
                <div className="v5-cs-top"><div className="n">67%</div><div className="l">Bloating (6→2)</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Headaches / Migraines</td><td>8</td><td>2</td><td className="pct">75%</td></tr>
                <tr><td>Stress Handling Difficulty</td><td>7</td><td>3</td><td className="pct">57%</td></tr>
                <tr><td>Gas / Burping</td><td>5</td><td>1</td><td className="pct">80%</td></tr>
                <tr><td>Bloating</td><td>6</td><td>2</td><td className="pct">67%</td></tr>
                <tr><td>Anxiety / Low Mood</td><td>6</td><td>3</td><td className="pct">50%</td></tr>
                <tr><td>Brain Fog</td><td>7</td><td>4</td><td className="pct">43%</td></tr>
                <tr><td>Incomplete Evacuation</td><td>8</td><td>4</td><td className="pct">50%</td></tr>
                <tr><td>Bad Breath / Coated Tongue</td><td>4</td><td>2</td><td className="pct">50%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> May benefit individuals experiencing constipation, bloating, headaches, and gut-related mood or stress symptoms.</div>
              <p className="v5-cs-disc">Single participant · self-reported · no biomarker validation · no dietary control</p>
            </CsItem>

            <CsItem
              id="prakriti"
              open={!!open.prakriti}
              onToggle={() => toggle("prakriti")}
              itemRef={(el) => (itemRefs.current.prakriti = el)}
              av="Py"
              avStyle={{ background: "#356844", width: "40px", height: "40px", fontSize: ".8rem" }}
              title="Dr. Prakriti, Brain Fog, Fatigue & Gut-Brain"
              meta="24 · Female · 30 days · MBBS intern · no lifestyle changes"
            >
              <div className="v5-cs-quote">"Complete resolution of brain fog, gas, and digestion-related mood changes, with friends noting she appeared noticeably calmer and happier."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Brain Fog (6→0)</div></div>
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Gas / Burping (4→0)</div></div>
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Mood / Irritability (5→0)</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Brain Fog</td><td>6</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Mood Changes / Irritability</td><td>5</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Gas / Burping</td><td>4</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Fatigue</td><td>7</td><td>2</td><td className="pct">71%</td></tr>
                <tr><td>Bloating</td><td>4</td><td>1</td><td className="pct">75%</td></tr>
                <tr><td>Sugar Cravings</td><td>9</td><td>3</td><td className="pct">67%</td></tr>
                <tr><td>Stress Handling Difficulty</td><td>5</td><td>2</td><td className="pct">60%</td></tr>
                <tr><td>Bad Breath / Coated Tongue</td><td>3</td><td>1</td><td className="pct">67%</td></tr>
                <tr><td>Headaches / Migraines</td><td>6</td><td>3</td><td className="pct">50%</td></tr>
                <tr><td>Stomach Aches / Cramps</td><td>2</td><td>1</td><td className="pct">50%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> May provide benefits extending beyond digestive health, with meaningful improvements in energy, cognitive function, cravings, and stress tolerance.</div>
              <p className="v5-cs-disc">Single participant · self-reported · no biomarker validation · no dietary control</p>
            </CsItem>

            <CsItem
              id="ruchika"
              open={!!open.ruchika}
              onToggle={() => toggle("ruchika")}
              itemRef={(el) => (itemRefs.current.ruchika = el)}
              av="R"
              avStyle={{ background: "#3f7a53", width: "40px", height: "40px", fontSize: ".9rem" }}
              title="Ruchika, Brain Fog, Mood & Digestive Wellbeing"
              meta="41 · Female · 30 days · ~80 g protein/day · concurrent Vitamin D3 & Omega-3"
            >
              <div className="v5-cs-quote">"Felt her gut was getting cleaner and metabolism boosted, with no heaviness during menstruation and friends noting she appeared lighter and happier."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">20%</div><div className="l">Anxiety / Low Mood (5→4)</div></div>
                <div className="v5-cs-top"><div className="n">17%</div><div className="l">Brain Fog (6→5)</div></div>
                <div className="v5-cs-top"><div className="n">Lighter</div><div className="l">Menstrual comfort</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Anxiety / Low Mood (Digestion)</td><td>5</td><td>4</td><td className="pct">20%</td></tr>
                <tr><td>Brain Fog</td><td>6</td><td>5</td><td className="pct">17%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> May contribute to improvements in perceived digestive wellbeing, menstrual comfort, and gut-related mood symptoms, even when score changes are modest.</div>
              <p className="v5-cs-disc">Single participant · self-reported · concurrent Vitamin D3 &amp; Omega-3 · no biomarker validation</p>
            </CsItem>

            <CsItem
              id="kabir"
              open={!!open.kabir}
              onToggle={() => toggle("kabir")}
              itemRef={(el) => (itemRefs.current.kabir = el)}
              av="Km"
              avStyle={{ background: "#2b593c", width: "40px", height: "40px", fontSize: ".8rem" }}
              title="Kabir, Bloating, Gas & Fatigue"
              meta="23 · Male · 30 days · frequent outside food · no lifestyle changes"
            >
              <div className="v5-cs-quote">"Moderate improvements in bloating, gas, and perceived energy levels despite continuing to consume predominantly outside food."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">40%</div><div className="l">Bloating (10→6)</div></div>
                <div className="v5-cs-top"><div className="n">40%</div><div className="l">Gas / Burping (10→6)</div></div>
                <div className="v5-cs-top"><div className="n">Better</div><div className="l">Energy (qualitative)</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Bloating</td><td>10</td><td>6</td><td className="pct">40%</td></tr>
                <tr><td>Gas / Burping</td><td>10</td><td>6</td><td className="pct">40%</td></tr>
                <tr><td>Fatigue</td><td>Reported</td><td>Improved</td><td className="pct">Qualitative</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> May help reduce digestive discomfort and improve perceived energy levels in individuals who frequently consume outside food, even without dietary changes.</div>
              <p className="v5-cs-disc">Single participant · self-reported · no biomarker validation · no dietary control</p>
            </CsItem>

            <CsItem
              id="manish"
              open={!!open.manish}
              onToggle={() => toggle("manish")}
              itemRef={(el) => (itemRefs.current.manish = el)}
              av="M"
              avStyle={{ background: "#32643f", width: "40px", height: "40px", fontSize: ".9rem" }}
              title="Manish, Bloating, Cravings & High-Protein Diet"
              meta="Male · 30 days · 80–100 g protein/day · no lifestyle changes"
            >
              <div className="v5-cs-quote">"Complete resolution of bloating and constipation, with marked reductions in sugar cravings, gas, and mood disturbances while maintaining a high-protein diet."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Bloating (6→0)</div></div>
                <div className="v5-cs-top"><div className="n">89%</div><div className="l">Sugar Cravings (9→1)</div></div>
                <div className="v5-cs-top"><div className="n">86%</div><div className="l">Gas / Burping (7→1)</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Bloating</td><td>6</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Sugar / Refined Carb Cravings</td><td>9</td><td>1</td><td className="pct">89%</td></tr>
                <tr><td>Mood Changes / Irritability</td><td>7</td><td>1</td><td className="pct">86%</td></tr>
                <tr><td>Gas / Burping</td><td>7</td><td>1</td><td className="pct">86%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> May provide comprehensive digestive support for individuals on higher-protein diets, with benefits extending to cravings, mood, bowel regularity, and perceived skin health.</div>
              <p className="v5-cs-disc">Single participant · self-reported · no biomarker validation · no dietary control</p>
            </CsItem>

            <CsItem
              id="ashita"
              open={!!open.ashita}
              onToggle={() => toggle("ashita")}
              itemRef={(el) => (itemRefs.current.ashita = el)}
              av="As"
              avStyle={{ background: "#437f52", width: "40px", height: "40px", fontSize: ".8rem" }}
              title="Ashita, Bloating, Energy, Sleep & Gut-Brain"
              meta="26 · Female · 500 mg · concurrent gym, clean diet, Vitamin D & Calcium"
            >
              <div className="v5-cs-quote">"Complete resolution of bloating alongside substantial reductions in fatigue, brain fog, gas, and difficulty falling asleep during postbiotic use with lifestyle changes."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Bloating (7→0)</div></div>
                <div className="v5-cs-top"><div className="n">80%</div><div className="l">Mood / Irritability (5→1)</div></div>
                <div className="v5-cs-top"><div className="n">71%</div><div className="l">Fatigue &amp; Sleep (7→2)</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Bloating</td><td>7</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Mood Changes / Irritability</td><td>5</td><td>1</td><td className="pct">80%</td></tr>
                <tr><td>Headaches</td><td>4</td><td>1</td><td className="pct">75%</td></tr>
                <tr><td>Gas / Burping</td><td>7</td><td>2</td><td className="pct">71%</td></tr>
                <tr><td>Fatigue</td><td>7</td><td>2</td><td className="pct">71%</td></tr>
                <tr><td>Brain Fog</td><td>7</td><td>2</td><td className="pct">71%</td></tr>
                <tr><td>Difficulty Falling Asleep</td><td>7</td><td>2</td><td className="pct">71%</td></tr>
                <tr><td>Sugar Cravings</td><td>8</td><td>3</td><td className="pct">63%</td></tr>
                <tr><td>Incomplete Evacuation</td><td>8</td><td>4</td><td className="pct">50%</td></tr>
                <tr><td>Acne</td><td>6</td><td>3</td><td className="pct">50%</td></tr>
                <tr><td>Anxiety / Low Mood</td><td>7</td><td>4</td><td className="pct">43%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> Broad improvements across digestive, cognitive, emotional, sleep, and skin domains observed during postbiotic use alongside exercise and cleaner eating.</div>
              <p className="v5-cs-disc">Single participant · self-reported · concurrent gym, clean diet, Vitamin D &amp; Calcium · association, not causation</p>
            </CsItem>

            <CsItem
              id="divya"
              open={!!open.divya}
              onToggle={() => toggle("divya")}
              itemRef={(el) => (itemRefs.current.divya = el)}
              av="Dc"
              avStyle={{ background: "#295c48", width: "40px", height: "40px", fontSize: ".8rem" }}
              title="Divya, Bowel Evacuation, Food Tolerance & Energy"
              meta="Female · Postbiotic · self-reported outcomes"
            >
              <div className="v5-cs-quote">"Complete resolution of gas and burping, substantial improvement in bowel emptying and energy, plus reduced burning after spicy meals."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Gas / Burping (2→0)</div></div>
                <div className="v5-cs-top"><div className="n">71%</div><div className="l">Incomplete Evacuation (7→2)</div></div>
                <div className="v5-cs-top"><div className="n">71%</div><div className="l">Fatigue / Low Energy (7→2)</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Gas / Burping</td><td>2</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Incomplete Evacuation</td><td>7</td><td>2</td><td className="pct">71%</td></tr>
                <tr><td>Fatigue / Low Energy</td><td>7</td><td>2</td><td className="pct">71%</td></tr>
                <tr><td>Constipation with Regular Foods</td><td>6</td><td>4</td><td className="pct">33%</td></tr>
                <tr><td>Bad Breath</td><td>6</td><td>4</td><td className="pct">33%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> Meaningful improvements across digestive function, bowel evacuation, food tolerance, oral symptoms, and perceived energy.</div>
              <p className="v5-cs-disc">Single participant · self-reported · duration/dosage not provided · no biomarker validation</p>
            </CsItem>

            <CsItem
              id="sahana"
              open={!!open.sahana}
              onToggle={() => toggle("sahana")}
              itemRef={(el) => (itemRefs.current.sahana = el)}
              av="Sa"
              avStyle={{ background: "#3c7548", width: "40px", height: "40px", fontSize: ".8rem" }}
              title="Sahana, Cravings, Evacuation, Nausea & Gut-Brain"
              meta="31 · Female · Postbiotic · self-reported outcomes"
            >
              <div className="v5-cs-quote">"Complete resolution of incomplete evacuation, post-meal nausea, and headaches alongside marked reductions in sugar cravings, bloating, and fatigue."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">89%</div><div className="l">Sugar Cravings (9→1)</div></div>
                <div className="v5-cs-top"><div className="n">7→0</div><div className="l">Incomplete Evacuation</div></div>
                <div className="v5-cs-top"><div className="n">7→0</div><div className="l">Post-Meal Nausea</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Headaches / Migraines</td><td>8</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Incomplete Evacuation</td><td>7</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Post-Meal Nausea</td><td>7</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Cold Hands / Feet</td><td>6</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Stomach Aches / Cramps</td><td>4</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Sugar Cravings</td><td>9</td><td>1</td><td className="pct">89%</td></tr>
                <tr><td>Bloating</td><td>7</td><td>1</td><td className="pct">86%</td></tr>
                <tr><td>Stress Handling Difficulty</td><td>7</td><td>1</td><td className="pct">86%</td></tr>
                <tr><td>Gas / Burping</td><td>6</td><td>1</td><td className="pct">83%</td></tr>
                <tr><td>Low Mood with Digestive Issues</td><td>9</td><td>2</td><td className="pct">78%</td></tr>
                <tr><td>Brain Fog</td><td>8</td><td>2</td><td className="pct">75%</td></tr>
                <tr><td>Fatigue</td><td>8</td><td>3</td><td className="pct">63%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> Illustrates how improvements in digestive and bowel comfort may coincide with broader changes in energy, cognitive clarity, cravings, mood, and perceived wellbeing.</div>
              <p className="v5-cs-disc">Single participant · self-reported · duration/dosage not provided · no biomarker validation</p>
            </CsItem>

            <CsItem
              id="varshita"
              open={!!open.varshita}
              onToggle={() => toggle("varshita")}
              itemRef={(el) => (itemRefs.current.varshita = el)}
              av="V"
              avStyle={{ background: "#41734d", width: "40px", height: "40px", fontSize: ".9rem" }}
              title="Varshita, Stomach Cramps, Constipation & Sleep"
              meta="24 · Female · Postbiotic · self-reported outcomes"
            >
              <div className="v5-cs-quote">"Complete resolution of stomach aches and cramps (7/10 → 0/10) with drastic improvement in severe constipation, better sleep initiation, and clearer skin."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Stomach Aches / Cramps (7→0)</div></div>
                <div className="v5-cs-top"><div className="n">63%</div><div className="l">Trouble Falling Asleep (8→3)</div></div>
                <div className="v5-cs-top"><div className="n">Better</div><div className="l">Severe Constipation</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Stomach Aches / Cramps</td><td>7</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Trouble Falling Asleep</td><td>8</td><td>3</td><td className="pct">63%</td></tr>
                <tr><td>Sugar Cravings</td><td>7</td><td>5</td><td className="pct">29%</td></tr>
                <tr><td>Brain Fog</td><td>8</td><td>6</td><td className="pct">25%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> Broad participant-reported improvement spanning digestive comfort, bowel function, sleep initiation, cognitive clarity, cravings, and skin.</div>
              <p className="v5-cs-disc">Single participant · self-reported · duration/dosage not provided · no biomarker validation</p>
            </CsItem>

            <CsItem
              id="manish"
              open={!!open.manish}
              onToggle={() => toggle("manish")}
              itemRef={(el) => (itemRefs.current.manish = el)}
              av="M"
              avStyle={{ background: "#32643f", width: "40px", height: "40px", fontSize: ".9rem" }}
              title="Manish, Bloating, Cravings & High-Protein Diet"
              meta="Male · 30 days · 80–100 g protein/day · no lifestyle changes"
            >
              <div className="v5-cs-quote">"Complete resolution of bloating and constipation, with marked reductions in sugar cravings, gas, and mood disturbances while maintaining a high-protein diet."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Bloating (6→0)</div></div>
                <div className="v5-cs-top"><div className="n">89%</div><div className="l">Sugar Cravings (9→1)</div></div>
                <div className="v5-cs-top"><div className="n">86%</div><div className="l">Gas / Burping (7→1)</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Bloating</td><td>6</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Sugar / Refined Carb Cravings</td><td>9</td><td>1</td><td className="pct">89%</td></tr>
                <tr><td>Mood Changes / Irritability</td><td>7</td><td>1</td><td className="pct">86%</td></tr>
                <tr><td>Gas / Burping</td><td>7</td><td>1</td><td className="pct">86%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> May provide comprehensive digestive support for individuals on higher-protein diets, with benefits extending to cravings, mood, bowel regularity, and perceived skin health.</div>
              <p className="v5-cs-disc">Single participant · self-reported · no biomarker validation · no dietary control</p>
            </CsItem>

            <CsItem
              id="ashita"
              open={!!open.ashita}
              onToggle={() => toggle("ashita")}
              itemRef={(el) => (itemRefs.current.ashita = el)}
              av="As"
              avStyle={{ background: "#437f52", width: "40px", height: "40px", fontSize: ".8rem" }}
              title="Ashita, Bloating, Energy, Sleep & Gut-Brain"
              meta="26 · Female · 500 mg · concurrent gym, clean diet, Vitamin D & Calcium"
            >
              <div className="v5-cs-quote">"Complete resolution of bloating alongside substantial reductions in fatigue, brain fog, gas, and difficulty falling asleep during postbiotic use with lifestyle changes."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Bloating (7→0)</div></div>
                <div className="v5-cs-top"><div className="n">80%</div><div className="l">Mood / Irritability (5→1)</div></div>
                <div className="v5-cs-top"><div className="n">71%</div><div className="l">Fatigue &amp; Sleep (7→2)</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Bloating</td><td>7</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Mood Changes / Irritability</td><td>5</td><td>1</td><td className="pct">80%</td></tr>
                <tr><td>Headaches</td><td>4</td><td>1</td><td className="pct">75%</td></tr>
                <tr><td>Gas / Burping</td><td>7</td><td>2</td><td className="pct">71%</td></tr>
                <tr><td>Fatigue</td><td>7</td><td>2</td><td className="pct">71%</td></tr>
                <tr><td>Brain Fog</td><td>7</td><td>2</td><td className="pct">71%</td></tr>
                <tr><td>Difficulty Falling Asleep</td><td>7</td><td>2</td><td className="pct">71%</td></tr>
                <tr><td>Sugar Cravings</td><td>8</td><td>3</td><td className="pct">63%</td></tr>
                <tr><td>Incomplete Evacuation</td><td>8</td><td>4</td><td className="pct">50%</td></tr>
                <tr><td>Acne</td><td>6</td><td>3</td><td className="pct">50%</td></tr>
                <tr><td>Anxiety / Low Mood</td><td>7</td><td>4</td><td className="pct">43%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> Broad improvements across digestive, cognitive, emotional, sleep, and skin domains observed during postbiotic use alongside exercise and cleaner eating.</div>
              <p className="v5-cs-disc">Single participant · self-reported · concurrent gym, clean diet, Vitamin D &amp; Calcium · association, not causation</p>
            </CsItem>

            <CsItem
              id="divya"
              open={!!open.divya}
              onToggle={() => toggle("divya")}
              itemRef={(el) => (itemRefs.current.divya = el)}
              av="Dc"
              avStyle={{ background: "#295c48", width: "40px", height: "40px", fontSize: ".8rem" }}
              title="Divya, Bowel Evacuation, Food Tolerance & Energy"
              meta="Female · Postbiotic · self-reported outcomes"
            >
              <div className="v5-cs-quote">"Complete resolution of gas and burping, substantial improvement in bowel emptying and energy, plus reduced burning after spicy meals."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Gas / Burping (2→0)</div></div>
                <div className="v5-cs-top"><div className="n">71%</div><div className="l">Incomplete Evacuation (7→2)</div></div>
                <div className="v5-cs-top"><div className="n">71%</div><div className="l">Fatigue / Low Energy (7→2)</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Gas / Burping</td><td>2</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Incomplete Evacuation</td><td>7</td><td>2</td><td className="pct">71%</td></tr>
                <tr><td>Fatigue / Low Energy</td><td>7</td><td>2</td><td className="pct">71%</td></tr>
                <tr><td>Constipation with Regular Foods</td><td>6</td><td>4</td><td className="pct">33%</td></tr>
                <tr><td>Bad Breath</td><td>6</td><td>4</td><td className="pct">33%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> Meaningful improvements across digestive function, bowel evacuation, food tolerance, oral symptoms, and perceived energy.</div>
              <p className="v5-cs-disc">Single participant · self-reported · duration/dosage not provided · no biomarker validation</p>
            </CsItem>

            <CsItem
              id="sahana"
              open={!!open.sahana}
              onToggle={() => toggle("sahana")}
              itemRef={(el) => (itemRefs.current.sahana = el)}
              av="Sa"
              avStyle={{ background: "#3c7548", width: "40px", height: "40px", fontSize: ".8rem" }}
              title="Sahana, Cravings, Evacuation, Nausea & Gut-Brain"
              meta="31 · Female · Postbiotic · self-reported outcomes"
            >
              <div className="v5-cs-quote">"Complete resolution of incomplete evacuation, post-meal nausea, and headaches alongside marked reductions in sugar cravings, bloating, and fatigue."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">89%</div><div className="l">Sugar Cravings (9→1)</div></div>
                <div className="v5-cs-top"><div className="n">7→0</div><div className="l">Incomplete Evacuation</div></div>
                <div className="v5-cs-top"><div className="n">7→0</div><div className="l">Post-Meal Nausea</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Headaches / Migraines</td><td>8</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Incomplete Evacuation</td><td>7</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Post-Meal Nausea</td><td>7</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Cold Hands / Feet</td><td>6</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Stomach Aches / Cramps</td><td>4</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Sugar Cravings</td><td>9</td><td>1</td><td className="pct">89%</td></tr>
                <tr><td>Bloating</td><td>7</td><td>1</td><td className="pct">86%</td></tr>
                <tr><td>Stress Handling Difficulty</td><td>7</td><td>1</td><td className="pct">86%</td></tr>
                <tr><td>Gas / Burping</td><td>6</td><td>1</td><td className="pct">83%</td></tr>
                <tr><td>Low Mood with Digestive Issues</td><td>9</td><td>2</td><td className="pct">78%</td></tr>
                <tr><td>Brain Fog</td><td>8</td><td>2</td><td className="pct">75%</td></tr>
                <tr><td>Fatigue</td><td>8</td><td>3</td><td className="pct">63%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> Illustrates how improvements in digestive and bowel comfort may coincide with broader changes in energy, cognitive clarity, cravings, mood, and perceived wellbeing.</div>
              <p className="v5-cs-disc">Single participant · self-reported · duration/dosage not provided · no biomarker validation</p>
            </CsItem>

            <CsItem
              id="varshita"
              open={!!open.varshita}
              onToggle={() => toggle("varshita")}
              itemRef={(el) => (itemRefs.current.varshita = el)}
              av="V"
              avStyle={{ background: "#41734d", width: "40px", height: "40px", fontSize: ".9rem" }}
              title="Varshita, Stomach Cramps, Constipation & Sleep"
              meta="24 · Female · Postbiotic · self-reported outcomes"
            >
              <div className="v5-cs-quote">"Complete resolution of stomach aches and cramps (7/10 → 0/10) with drastic improvement in severe constipation, better sleep initiation, and clearer skin."</div>
              <div className="v5-cs-top3">
                <div className="v5-cs-top"><div className="n">100%</div><div className="l">Stomach Aches / Cramps (7→0)</div></div>
                <div className="v5-cs-top"><div className="n">63%</div><div className="l">Trouble Falling Asleep (8→3)</div></div>
                <div className="v5-cs-top"><div className="n">Better</div><div className="l">Severe Constipation</div></div>
              </div>
              <table className="v5-cs-table"><thead><tr><th>Symptom</th><th>Before</th><th>After</th><th>%</th></tr></thead><tbody>
                <tr><td>Stomach Aches / Cramps</td><td>7</td><td>0</td><td className="pct">100%</td></tr>
                <tr><td>Trouble Falling Asleep</td><td>8</td><td>3</td><td className="pct">63%</td></tr>
                <tr><td>Sugar Cravings</td><td>7</td><td>5</td><td className="pct">29%</td></tr>
                <tr><td>Brain Fog</td><td>8</td><td>6</td><td className="pct">25%</td></tr>
              </tbody></table>
              <div className="v5-cs-takeaway"><b>Key takeaway:</b> Broad participant-reported improvement spanning digestive comfort, bowel function, sleep initiation, cognitive clarity, cravings, and skin.</div>
              <p className="v5-cs-disc">Single participant · self-reported · duration/dosage not provided · no biomarker validation</p>
            </CsItem>

          </div>

    </>
  );
}

export default function CaseStudies() {
  return (
    <>
      <Seo
        title="Case Studies"
        description="Seven documented Biome Balance cases across bloating, brain fog, energy, skin, and constipation, tracked week by week with no dietary changes."
      />
      {/* Hero */}
      <section className="sheet sheet--pad v5-page" id="case-studies" style={{ scrollMarginTop: "90px" }}>
        <div className="wrap">
          <span className="eyebrow">Real people · Real results</span>
          <h1>How we helped <em>patients.</em></h1>
          <p>Cases across bloating, brain fog, energy, skin, and constipation, tracked week by week, no dietary changes required.</p>
        </div>
      </section>

      {/* Stats strip */}
      <section className="sheet sheet--pad" style={{ paddingTop: 0, paddingBottom: 0 }}>
        <div className="wrap" style={{ paddingBlock: 0 }}>
          <div className="v5-rwe-strip v5-rwe-strip--3" style={{ borderRadius: "var(--r)" }}>
            <div className="v5-rwe-cell"><span className="n">500mg</span><span className="l">GTB™ daily · no lifestyle changes</span></div>
            <div className="v5-rwe-cell"><span className="n">6</span><span className="l">symptom domains tracked</span></div>
            <div className="v5-rwe-cell"><span className="n">100%</span><span className="l">satisfaction across all cases</span></div>
          </div>
        </div>
      </section>

      <section className="sheet sheet--pad v5-page-body">
        <div className="wrap">
          <CaseStudyBrowser syncHash />
        </div>
      </section>
    </>
  );
}
