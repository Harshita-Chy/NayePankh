import { useState, useEffect, useRef } from "react";

// updated name

const NAV_LINKS = ["Home", "About", "Impact", "Join Us", "Donate"];

const STATS = [
  { value: "2L+", label: "People Helped" },
  { value: "2021", label: "Founded" },
  { value: "12A & 80G", label: "Tax Certified" },
  { value: "Pan India", label: "Operations" },
];

const CAUSES = [
  {
    icon: "🍱",
    title: "Food Distribution",
    desc: "Fighting hunger by distributing meals to underprivileged communities and stray animals across our cities.",
    color: "#E1F5EE",
    accent: "#0F6E56",
  },
  {
    icon: "🩺",
    title: "Menstrual Hygiene",
    desc: "Distributing sanitary napkins and running awareness campaigns to end period poverty for women and girls.",
    color: "#FBEAF0",
    accent: "#993556",
  },
  {
    icon: "👕",
    title: "Clothing Drives",
    desc: "Collecting and distributing clothes to families living in poverty, especially during winter months.",
    color: "#E6F1FB",
    accent: "#185FA5",
  },
  {
    icon: "📚",
    title: "Education",
    desc: "Empowering underprivileged children and youth with access to free education and skill development.",
    color: "#FAEEDA",
    accent: "#854F0B",
  },
];

const TIMELINE = [
  { year: "2020", text: "Born during COVID-19 as a group of high schoolers committed to serving the needy during the pandemic." },
  { year: "Mar 2021", text: "Officially registered and launched ground operations to uplift underprivileged communities." },
  { year: "2022", text: "Expanded to Kanpur, Ghaziabad and multiple cities. Achieved 12A & 80G tax certification." },
  { year: "2023+", text: "Crossed 2 lakh people helped. Recognized in national newspapers. Growing stronger every day." },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimatedCounter({ target, duration = 1800 }) {
  const [count, setCount] = useState(0);
  const [ref, visible] = useInView();
  const isNum = !isNaN(parseInt(target));
  useEffect(() => {
    if (!visible || !isNum) return;
    const num = parseInt(target);
    let start = 0;
    const step = Math.ceil(num / (duration / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, num);
      setCount(start);
      if (start >= num) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [visible]);
  return <span ref={ref}>{isNum ? count.toLocaleString() : target}</span>;
}

export default function NayePankh() {
  const [activeSection, setActiveSection] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const sectionMap = { Home: "hero", About: "about", Impact: "impact", "Join Us": "join", Donate: "donate" };

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", color: "#1a1a2e", background: "#fff", minHeight: "100vh" }}>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #eee" : "none",
        transition: "all 0.3s ease",
        padding: "0 5%",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 68,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: "50%",
            background: "linear-gradient(135deg, #2E7D5E, #1D9E75)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, color: "#fff", fontWeight: 700,
          }}>N</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: scrolled ? "#1a1a2e" : "#fff", lineHeight: 1.2 }}>NayePankh</div>
            <div style={{ fontSize: 10, color: scrolled ? "#666" : "rgba(255,255,255,0.8)", letterSpacing: "0.05em", textTransform: "uppercase" }}>Foundation</div>
          </div>
        </div>

        {/* Desktop nav */}
        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {NAV_LINKS.filter(l => l !== "Donate").map(l => (
            <button key={l} onClick={() => scrollTo(sectionMap[l])} style={{
              background: "none", border: "none", cursor: "pointer",
              padding: "8px 14px", borderRadius: 8, fontSize: 14, fontWeight: 500,
              color: scrolled ? "#333" : "#fff",
              transition: "all 0.2s",
            }}
              onMouseEnter={e => e.target.style.background = scrolled ? "#f0f0f0" : "rgba(255,255,255,0.15)"}
              onMouseLeave={e => e.target.style.background = "none"}
            >{l}</button>
          ))}
          <button onClick={() => scrollTo("donate")} style={{
            background: "#1D9E75", color: "#fff", border: "none", cursor: "pointer",
            padding: "9px 20px", borderRadius: 24, fontSize: 14, fontWeight: 600,
            marginLeft: 8, transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.background = "#0F6E56"; e.target.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.target.style.background = "#1D9E75"; e.target.style.transform = "translateY(0)"; }}
          >Donate Now</button>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero" style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #0a2e1f 0%, #0F6E56 50%, #1D9E75 100%)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        textAlign: "center", padding: "100px 5% 60px", position: "relative", overflow: "hidden",
      }}>
        {/* Decorative circles */}
        {[...Array(5)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            width: `${[320, 200, 140, 80, 50][i]}px`,
            height: `${[320, 200, 140, 80, 50][i]}px`,
            borderRadius: "50%",
            border: `1px solid rgba(255,255,255,${[0.06, 0.08, 0.1, 0.12, 0.14][i]})`,
            top: `${[10, 60, 20, 70, 45][i]}%`,
            left: `${[75, 5, 85, 15, 50][i]}%`,
            transform: "translate(-50%, -50%)",
          }} />
        ))}

        <div style={{ position: "relative", zIndex: 2, maxWidth: 720 }}>
          <div style={{
            display: "inline-block", background: "rgba(255,255,255,0.12)",
            border: "1px solid rgba(255,255,255,0.25)", borderRadius: 24,
            padding: "6px 18px", fontSize: 12, fontWeight: 600,
            color: "#a8ffd8", letterSpacing: "0.1em", textTransform: "uppercase",
            marginBottom: 28,
          }}>UP Govt. · 80G & 12A Registered NGO</div>

          <h1 style={{
            fontSize: "clamp(2.4rem, 6vw, 4.2rem)", fontWeight: 800, color: "#fff",
            lineHeight: 1.15, marginBottom: 24, letterSpacing: "-0.02em",
          }}>
            Giving Wings to the<br />
            <span style={{ color: "#5DCAA5" }}>Underprivileged</span>
          </h1>

          <p style={{
            fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "rgba(255,255,255,0.8)",
            lineHeight: 1.7, maxWidth: 560, margin: "0 auto 40px",
          }}>
            We don't ask for much — just help us with what you can. Be it money, skill, or your time. Together, there is no problem we cannot solve.
          </p>

          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("donate")} style={{
              background: "#fff", color: "#0F6E56", border: "none", cursor: "pointer",
              padding: "14px 32px", borderRadius: 32, fontSize: 16, fontWeight: 700,
              boxShadow: "0 4px 24px rgba(0,0,0,0.2)", transition: "all 0.2s",
            }}
              onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
              onMouseLeave={e => e.target.style.transform = "translateY(0)"}
            >Donate Now →</button>
            <button onClick={() => scrollTo("about")} style={{
              background: "transparent", color: "#fff",
              border: "2px solid rgba(255,255,255,0.4)", cursor: "pointer",
              padding: "14px 32px", borderRadius: 32, fontSize: 16, fontWeight: 600,
              transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.target.style.borderColor = "#fff"; e.target.style.background = "rgba(255,255,255,0.1)"; }}
              onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.4)"; e.target.style.background = "transparent"; }}
            >Our Story</button>
          </div>
        </div>

        {/* Wave */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 80 }}>
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#fff" />
          </svg>
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{ background: "#fff", padding: "20px 5% 60px" }}>
        <div style={{
          maxWidth: 900, margin: "0 auto",
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 2, background: "#f0faf5", borderRadius: 20, overflow: "hidden",
          boxShadow: "0 8px 40px rgba(29,158,117,0.12)",
        }}>
          {STATS.map((s, i) => (
            <div key={i} style={{
              padding: "32px 20px", textAlign: "center",
              background: i % 2 === 0 ? "#fff" : "#f0faf5",
            }}>
              <div style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, color: "#0F6E56" }}>
                <AnimatedCounter target={s.value} />
              </div>
              <div style={{ fontSize: 13, color: "#666", marginTop: 6, fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "60px 5% 80px", background: "#f9fffe" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.15em", color: "#1D9E75", textTransform: "uppercase", marginBottom: 12 }}>About Us</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, color: "#0a2e1f", marginBottom: 16 }}>Think Global, Act Local</h2>
            <p style={{ fontSize: 17, color: "#555", lineHeight: 1.8, maxWidth: 680, margin: "0 auto" }}>
              NayePankh Foundation is a non-governmental organisation with a strong desire to help society and make it a better place for all. Service to mankind is service to god.
            </p>
          </div>

          {/* Story cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            <div style={{
              background: "#fff", borderRadius: 20, padding: "32px 28px",
              border: "1px solid #e0f5ed", boxShadow: "0 4px 20px rgba(29,158,117,0.06)",
            }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: "#e1f5ee", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 20 }}>🌱</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: "#0a2e1f", marginBottom: 12 }}>How It Started</h3>
              <p style={{ fontSize: 15, color: "#555", lineHeight: 1.8 }}>
                Born during COVID-19, we started as a group of high schoolers determined to make an impact. On 28th March 2021 we officially launched to serve the youth of India's most rapidly progressing nation.
              </p>
            </div>
            <div style={{
              background: "#0F6E56", borderRadius: 20, padding: "32px 28px",
              boxShadow: "0 4px 20px rgba(15,110,86,0.3)",
            }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 20 }}>🕊️</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 12 }}>What is NayePankh?</h3>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.85)", lineHeight: 1.8 }}>
                "NayePankh" means giving wings — uplifting the underprivileged sections of society. We are completely youth-led, with members still in colleges and schools, making us one of India's biggest student-led NGOs.
              </p>
            </div>
            <div style={{
              background: "#fff", borderRadius: 20, padding: "32px 28px",
              border: "1px solid #e0f5ed", boxShadow: "0 4px 20px rgba(29,158,117,0.06)",
            }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: "#e1f5ee", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 20 }}>📜</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: "#0a2e1f", marginBottom: 12 }}>Why Trust Us</h3>
              <p style={{ fontSize: 15, color: "#555", lineHeight: 1.8 }}>
                Registered with the UP Government, 80G & 12A certified. Donations are 50% tax-exempt under the Indian Income Tax Act. Recognized in national newspapers across India.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div style={{ marginTop: 72 }}>
            <h3 style={{ fontSize: 22, fontWeight: 700, color: "#0a2e1f", marginBottom: 40, textAlign: "center" }}>Our Journey</h3>
            <div style={{ position: "relative", maxWidth: 760, margin: "0 auto" }}>
              <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 2, background: "#e0f5ed", transform: "translateX(-50%)" }} />
              {TIMELINE.map((t, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "flex-start", gap: 24, marginBottom: 36,
                  flexDirection: i % 2 === 0 ? "row" : "row-reverse",
                }}>
                  <div style={{ flex: 1, textAlign: i % 2 === 0 ? "right" : "left" }}>
                    <div style={{ fontWeight: 800, color: "#1D9E75", fontSize: 15, marginBottom: 6 }}>{t.year}</div>
                    <p style={{ fontSize: 14, color: "#555", lineHeight: 1.7, margin: 0 }}>{t.text}</p>
                  </div>
                  <div style={{
                    width: 16, height: 16, borderRadius: "50%", background: "#1D9E75",
                    border: "3px solid #fff", boxShadow: "0 0 0 3px #1D9E75",
                    flexShrink: 0, marginTop: 4,
                  }} />
                  <div style={{ flex: 1 }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CAUSES / IMPACT */}
      <section id="impact" style={{ padding: "80px 5%", background: "#fff" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.15em", color: "#1D9E75", textTransform: "uppercase", marginBottom: 12 }}>What We Do</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, color: "#0a2e1f" }}>Our Causes</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
            {CAUSES.map((c, i) => (
              <div key={i} style={{
                borderRadius: 20, padding: "32px 24px",
                background: c.color,
                border: `1px solid ${c.accent}22`,
                transition: "transform 0.2s, box-shadow 0.2s",
                cursor: "default",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 12px 32px ${c.accent}22`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ fontSize: 36, marginBottom: 18 }}>{c.icon}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: c.accent, marginBottom: 10 }}>{c.title}</h3>
                <p style={{ fontSize: 14, color: "#444", lineHeight: 1.75, margin: 0 }}>{c.desc}</p>
              </div>
            ))}
          </div>

          {/* Quote */}
          <div style={{
            marginTop: 72, background: "linear-gradient(135deg, #0a2e1f, #0F6E56)",
            borderRadius: 24, padding: "52px 8%", textAlign: "center", position: "relative", overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: -30, right: -30, fontSize: 160, opacity: 0.06, lineHeight: 1 }}>"</div>
            <p style={{ fontSize: "clamp(1.2rem, 3vw, 1.6rem)", fontWeight: 600, color: "#fff", lineHeight: 1.6, marginBottom: 24, position: "relative" }}>
              "If we all do something, then together there is no problem that we cannot solve!"
            </p>
            <div>
              <div style={{ fontWeight: 700, color: "#5DCAA5", fontSize: 15 }}>Prashant Shukla</div>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, marginTop: 4 }}>Founder & President, NayePankh Foundation</div>
            </div>
          </div>
        </div>
      </section>

      {/* JOIN */}
      <section id="join" style={{ padding: "80px 5%", background: "#f9fffe" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.15em", color: "#1D9E75", textTransform: "uppercase", marginBottom: 12 }}>Get Involved</div>
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, color: "#0a2e1f", marginBottom: 20 }}>Join Our Team</h2>
          <p style={{ fontSize: 17, color: "#555", lineHeight: 1.8, maxWidth: 640, margin: "0 auto 48px" }}>
            Join our team and make a difference in the lives of those in need. Whether you're passionate about education, health, or community support — there's a place for you here.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20, marginBottom: 48 }}>
            {["Volunteer Your Time", "Share Your Skills", "Spread Awareness", "Lead a Drive"].map((item, i) => (
              <div key={i} style={{
                background: "#fff", border: "1px solid #e0f5ed", borderRadius: 16,
                padding: "24px 20px", display: "flex", alignItems: "center", gap: 14,
              }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "#e1f5ee", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                  {["⏰", "🛠️", "📣", "🚀"][i]}
                </div>
                <span style={{ fontSize: 15, fontWeight: 600, color: "#0a2e1f" }}>{item}</span>
              </div>
            ))}
          </div>
          <button onClick={() => scrollTo("donate")} style={{
            background: "#1D9E75", color: "#fff", border: "none", cursor: "pointer",
            padding: "16px 40px", borderRadius: 32, fontSize: 16, fontWeight: 700,
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.background = "#0F6E56"; e.target.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.target.style.background = "#1D9E75"; e.target.style.transform = "translateY(0)"; }}
          >Get Involved →</button>
        </div>
      </section>

      {/* DONATE */}
      <section id="donate" style={{ padding: "80px 5%", background: "#fff" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.15em", color: "#1D9E75", textTransform: "uppercase", marginBottom: 12 }}>Support Us</div>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, color: "#0a2e1f", marginBottom: 16 }}>It's That Easy to Bring a Smile</h2>
            <p style={{ fontSize: 16, color: "#666" }}>Your donations are 50% tax-exempt under 80G of the Indian Income Tax Act</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 28 }}>
            {[
              { amount: "₹500", label: "Feed 10 people", color: "#E1F5EE", accent: "#0F6E56" },
              { amount: "₹1,000", label: "Supply sanitary kits for 20 women", color: "#FBEAF0", accent: "#993556", featured: true },
              { amount: "₹2,500", label: "Clothe a family for the winter", color: "#E6F1FB", accent: "#185FA5" },
            ].map((tier, i) => (
              <div key={i} style={{
                borderRadius: 20, padding: "36px 28px", textAlign: "center",
                background: tier.featured ? tier.accent : "#fff",
                border: tier.featured ? "none" : `2px solid ${tier.color}`,
                boxShadow: tier.featured ? `0 8px 32px ${tier.accent}44` : "0 2px 12px rgba(0,0,0,0.04)",
                transform: tier.featured ? "scale(1.03)" : "scale(1)",
                position: "relative",
              }}>
                {tier.featured && (
                  <div style={{
                    position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                    background: "#fff", color: tier.accent, fontSize: 12, fontWeight: 700,
                    padding: "4px 16px", borderRadius: 12, whiteSpace: "nowrap",
                  }}>Most Impactful</div>
                )}
                <div style={{ fontSize: 36, fontWeight: 800, color: tier.featured ? "#fff" : tier.accent, marginBottom: 8 }}>{tier.amount}</div>
                <div style={{ fontSize: 15, color: tier.featured ? "rgba(255,255,255,0.85)" : "#555", marginBottom: 24 }}>{tier.label}</div>
                <a href="https://nayepankh.com/donate" target="_blank" rel="noopener noreferrer" style={{
                  display: "inline-block",
                  background: tier.featured ? "#fff" : tier.accent,
                  color: tier.featured ? tier.accent : "#fff",
                  padding: "11px 28px", borderRadius: 24, fontSize: 14, fontWeight: 700,
                  textDecoration: "none", transition: "all 0.2s",
                }}>Donate {tier.amount}</a>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 40 }}>
            <p style={{ color: "#888", fontSize: 14 }}>Or donate any amount at</p>
            <a href="https://nayepankh.com/donate" target="_blank" rel="noopener noreferrer" style={{
              color: "#1D9E75", fontWeight: 700, fontSize: 16, textDecoration: "none",
            }}>nayepankh.com/donate →</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#0a2e1f", padding: "60px 5% 32px", color: "rgba(255,255,255,0.7)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#1D9E75", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: "#fff", fontWeight: 700 }}>N</div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>NayePankh Foundation</div>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.75 }}>
                Uplifting the underprivileged through food, hygiene, clothes, and education. Youth-led. Government registered.
              </p>
            </div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, marginBottom: 16, fontSize: 15 }}>Contact</div>
              <div style={{ fontSize: 14, lineHeight: 2 }}>
                <div>📧 contact@nayepankh.com</div>
                <div>📞 +91-8318500748</div>
                <div style={{ marginTop: 8 }}>Kanpur · Ghaziabad · Pan India</div>
              </div>
            </div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, marginBottom: 16, fontSize: 15 }}>Follow Us</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { name: "Instagram", url: "http://www.instagram.com/nayepankhfoundation" },
                  { name: "LinkedIn", url: "https://www.linkedin.com/company/nayepankh" },
                  { name: "YouTube", url: "https://www.youtube.com/@nayepankhfoundation" },
                  { name: "Facebook", url: "http://www.facebook.com/nayepankhfoundation" },
                ].map(s => (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" style={{
                    color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: 14,
                    transition: "color 0.2s",
                  }}
                    onMouseEnter={e => e.target.style.color = "#5DCAA5"}
                    onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.7)"}
                  >→ {s.name}</a>
                ))}
              </div>
            </div>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, marginBottom: 16, fontSize: 15 }}>Legal</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {["Terms and Conditions", "Privacy Policy", "Cancellation & Refund"].map(l => (
                  <a key={l} href={`https://nayepankh.com/${l.toLowerCase().replace(/ &? /g, "-").replace(/[^a-z-]/g, "")}`} target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: 13 }}>{l}</a>
                ))}
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, textAlign: "center", fontSize: 13, color: "rgba(255,255,255,0.35)" }}>
            © 2024 NayePankh Foundation · UP Govt. Registered · <span style={{ color: "#5DCAA5" }}>BADALTE BHARAT KI NAYI TASVEER</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
