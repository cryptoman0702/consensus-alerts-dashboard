import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ArrowDown,
  BellRing,
  Check,
  CloudRain,
  Gamepad2,
  Landmark,
  Send,
  ShieldCheck,
  Sparkles,
  Trophy,
  TrendingUp,
  Zap
} from "lucide-react";
import "./styles.css";

const TAGLINE =
  "Consensus Signals identify moments when multiple high-performing traders independently take the same position in the same market.";

const TELEGRAM = {
  handle: "@polymarketconsensus",
  href: "https://t.me/polymarketconsensus",
  label: "Join Telegram Group"
};

const STATS = [
  { value: "51,842", label: "Signals Tracked" },
  { value: "86.4%", label: "Win Rate" },
  { value: "+18.7%", label: "Avg Return" },
  { value: "2384", label: "Closed Signals" }
];

const CATEGORIES = [
  { name: "Weather", icon: CloudRain },
  { name: "Esports", icon: Gamepad2 },
  { name: "Sports", icon: Trophy },
  { name: "Crypto", icon: TrendingUp },
  { name: "Politics", icon: Landmark }
];

const PREMIUM_BENEFITS = [
  "Instant signal notifications",
  "Consensus tracking",
  "Category performance analytics",
  "Wallet activity monitoring",
  "Historical signal database"
];

const WALLET_CRITERIA = [
  "Trade consistency",
  "Entry timing",
  "Market performance",
  "Sample size",
  "Market coverage"
];

function Section({ id, title, subtitle, children, className = "" }) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="section-intro">
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

function StatCard({ value, label }) {
  return (
    <motion.div
      className="stat-card glass"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
    >
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </motion.div>
  );
}

function CompareCard({ title, tone, children }) {
  return (
    <motion.div
      className={`compare-card glass ${tone}`}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
    >
      <h3>{title}</h3>
      {children}
    </motion.div>
  );
}

function FlowStep({ label, highlight = false }) {
  return (
    <div className={`flow-step ${highlight ? "highlight" : ""}`}>
      <span>{label}</span>
    </div>
  );
}

function StrengthCard({ title, text, note, featured = false }) {
  return (
    <div className={`strength-card glass ${featured ? "featured" : ""}`}>
      <h3>{title}</h3>
      <p>{text}</p>
      {note && <span className="strength-note">{note}</span>}
    </div>
  );
}

function ConfidenceBadge({ level, range, tone }) {
  return (
    <div className={`confidence-badge ${tone}`}>
      <b>{level} Confidence</b>
      <span>{range}</span>
    </div>
  );
}

function App() {
  return (
    <div className="app">
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <div className="grid-bg" />

      <header className="topbar glass">
        <div className="brand">
          <div className="brand-logo"><Sparkles size={22} /></div>
          <div>
            <b>PolyIntel</b>
            <span>Consensus Signals</span>
          </div>
        </div>
        <p className="header-tagline">{TAGLINE}</p>
        <a
          className="btn btn-primary btn-compact"
          href={TELEGRAM.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Send size={16} />
          {TELEGRAM.label}
        </a>
      </header>

      <main className="dashboard">
        <section className="hero">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="eyebrow"><BellRing size={16} /> {TAGLINE}</div>
            <h1>Follow Smart Money Consensus Signals</h1>
            <p className="hero-subtitle">
              We track high-performing Polymarket wallets and detect when multiple smart traders
              enter the same market and side within a short time window.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={TELEGRAM.href} target="_blank" rel="noopener noreferrer">
                <Send size={16} />
                {TELEGRAM.label}
              </a>
              <a className="btn btn-secondary" href="#premium">
                Get Real-Time Consensus Alerts
              </a>
            </div>
          </motion.div>
        </section>

        <section className="stats" aria-label="Stats">
          {STATS.map(stat => <StatCard key={stat.label} {...stat} />)}
        </section>

        <Section
          id="what-is"
          title="What Is A Consensus Signal?"
          subtitle="A consensus signal occurs when multiple proven traders independently take the same position on the same market within a short period of time."
        >
          <div className="prose-card glass">
            <p>
              Instead of following a single wallet, we look for agreement among several
              high-performing wallets.
            </p>
            <p>
              The more independent traders that reach the same conclusion, the stronger the signal
              becomes.
            </p>
          </div>
        </Section>

        <Section id="why-consensus" title="Why Consensus Matters">
          <div className="compare-grid">
            <CompareCard title="Single Wallet" tone="muted">
              <p className="compare-lead">One trader can be wrong.</p>
              <ul>
                <li>A single position may be a hedge,</li>
                <li>a test trade,</li>
                <li>or simply a mistake.</li>
              </ul>
            </CompareCard>
            <CompareCard title="Consensus" tone="accent">
              <p className="compare-lead">
                When multiple successful traders enter the same market and side, the probability of
                meaningful information increases.
              </p>
              <p>Consensus filters out noise and highlights stronger opportunities.</p>
            </CompareCard>
          </div>
        </Section>

        <Section id="how-generated" title="How Signals Are Generated">
          <div className="flow-panel glass">
            <FlowStep label="Smart Wallet A" />
            <ArrowDown size={20} className="flow-arrow" />
            <FlowStep label="Smart Wallet B" />
            <ArrowDown size={20} className="flow-arrow" />
            <FlowStep label="Smart Wallet C" />
            <ArrowDown size={20} className="flow-arrow" />
            <div className="flow-cluster">
              <FlowStep label="Same Market" />
              <FlowStep label="Same Side" />
              <FlowStep label="Within 30 Minutes" />
            </div>
            <ArrowDown size={20} className="flow-arrow" />
            <FlowStep label="Consensus Signal" highlight />
          </div>
        </Section>

        <Section id="signal-strength" title="Signal Strength">
          <div className="strength-grid">
            <StrengthCard
              featured
              title="3 Wallet Consensus"
              text="Three independent high-performing wallets entered the same market and side."
              note="Historically this is our most common signal type."
            />
            <StrengthCard
              title="4 Wallet Consensus"
              text="Four independent wallets aligned on the same market and side."
              note="Stronger agreement — less common, often higher conviction."
            />
            <StrengthCard
              title="5 Wallet Consensus"
              text="Five independent wallets aligned on the same market and side."
              note="Rare and typically the strongest consensus signal type."
            />
          </div>

          <div className="confidence-panel glass">
            <h3>Confidence Score</h3>
            <p>
              Confidence reflects how much historical data supports a signal type.
            </p>
            <div className="confidence-list">
              <ConfidenceBadge level="High" range="100+ historical examples" tone="high" />
              <ConfidenceBadge level="Medium" range="30–100 examples" tone="medium" />
              <ConfidenceBadge level="Low" range="Less than 30 examples" tone="low" />
            </div>
          </div>
        </Section>

        <Section
          id="categories"
          title="Why We Track Categories"
          subtitle="Not all markets behave the same. Some signal types perform better in specific categories."
        >
          <div className="category-tags">
            {CATEGORIES.map(({ name, icon: Icon }) => (
              <div key={name} className="category-tag glass">
                <Icon size={18} />
                <span>{name}</span>
              </div>
            ))}
          </div>
          <p className="section-footnote">
            Our system continuously measures performance across categories to identify where
            consensus works best.
          </p>
        </Section>

        <Section id="smart-wallets" title="What Makes A Wallet Smart?">
          <div className="wallet-panel glass">
            <p className="wallet-lead">
              Smart wallets are ranked using historical behavior including:
            </p>
            <ul className="criteria-list">
              {WALLET_CRITERIA.map(item => (
                <li key={item}><Check size={16} /> {item}</li>
              ))}
            </ul>
            <p className="wallet-note">
              Scores are used as one input, but consensus between multiple wallets is often a
              stronger indicator than any single wallet.
            </p>
          </div>
        </Section>

        <section id="disclaimer" className="section">
          <div className="disclaimer glass">
            <ShieldCheck size={22} />
            <div>
              <h3>Performance Disclaimer</h3>
              <p>Past performance does not guarantee future results.</p>
              <p>
                Consensus signals are generated from historical market activity and are intended for
                research and informational purposes.
              </p>
              <p>
                Users should conduct their own analysis before making trading decisions.
              </p>
            </div>
          </div>
        </section>

        <section id="premium" className="section premium-section">
          <div className="premium-panel glass">
            <div className="premium-copy">
              <div className="eyebrow"><Zap size={16} /> Real-time alerts</div>
              <h2>Get Real-Time Free Consensus Alerts</h2>
              <p className="premium-tagline">{TAGLINE}</p>
              <ul className="benefits-list">
                {PREMIUM_BENEFITS.map(item => (
                  <li key={item}><Check size={16} /> {item}</li>
                ))}
              </ul>
            </div>
            <div className="premium-cta">
              <a className="btn btn-primary btn-large" href={TELEGRAM.href} target="_blank" rel="noopener noreferrer">
                <Send size={18} />
                {TELEGRAM.label}
              </a>
              <span className="premium-handle">{TELEGRAM.handle}</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer glass">
        <div className="footer-brand">
          <b>PolyIntel</b>
          <span>{TAGLINE}</span>
        </div>
        <a
          className="btn btn-secondary btn-compact"
          href={TELEGRAM.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Send size={16} />
          {TELEGRAM.handle}
        </a>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
