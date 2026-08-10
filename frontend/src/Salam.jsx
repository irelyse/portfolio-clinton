import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useParams,
  Link,
} from "react-router-dom";

const ADMIN_PASSWORD = "Khakhi@2025";

const INITIAL_NEWS = [
  {
    id: 1,
    category: "NEWSBEAT",
    read: "2 min read",
    title:
      "Google hit with record EU fine over Shopping service — Cyber Cell issues advisory",
    excerpt:
      "Cyber Cell ne fake shopping links ko lekar advisory jaari ki hai.",
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=900&h=600&fit=crop",
    author: "Salam Khakhi Bureau",
    date: "14 May 2025",
    views: 1272,
    content: [
      "Pune/Mumbai — European Union ne Google par Shopping service ko lekar record jurmana lagaya hai, jiske baad Maharashtra Cyber Cell ne ek advisory jaari ki hai.",
      "Police ke anusaar, pichle 30 dino mein fake Google Shopping clone websites se 42 shikayatein darj hui hain.",
      "Cyber Cell ke DCP ne kaha, 'Koi bhi link jo atyadhik discount dikhaye, uspar click karne se pehle URL ko verify karein.'",
    ],
  },
  {
    id: 2,
    category: "BUSINESS",
    read: "2 min read",
    title:
      "Business booming for giant cargo planes — Airport police tightens security",
    excerpt: "Cargo movement 34% badha, airport police ne grid tight kiya.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109db05?w=900&h=600&fit=crop",
    author: "R. Mehta",
    date: "13 May 2025",
    views: 890,
    content: [
      "Mumbai Air Cargo Complex par cargo movement 34% badha hai. CISF aur Local Police ne joint patrolling badha di hai.",
    ],
  },
  {
    id: 3,
    category: "CRIME",
    read: "2 min read",
    title:
      "'Somebody threatened to burn the school down' — Police cracks case in 6 hours",
    excerpt: "Dhamki bhara email bhejne wala student nikla.",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=900&h=600&fit=crop",
    author: "City Desk",
    date: "11 May 2025",
    views: 543,
    content: [
      "Nashik ke school ko dhamki bhara email milne ke baad police ne 6 ghante mein case solve kar diya.",
    ],
  },
];

// --- COMMON COMPONENTS ---
function TopBar() {
  const [d, setD] = useState("");
  useEffect(
    () =>
      setD(
        new Date().toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
      ),
    [],
  );
  return (
    <div className="top-bar">
      <div className="top-bar-inner">
        <span>{d}</span>
        <span style={{ color: "#e74c3c" }}>● LIVE Police News</span>
      </div>
    </div>
  );
}
function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div>
          <div className="logo">
            <img src="/assets/img/logo.jpeg" alt=""  style={{width:"200px", height:"100px"}}/>
          </div>
          <div className="logo-sub">
            India's Dedicated Police News Network — सलाम खाकी
          </div>
        </div>
        <div className="banner-ad">
          <div>
            <b>BANNER ADVERTISEMENT</b>
            <br />
            <small>930x110px</small>
          </div>
        </div>
      </div>
    </header>
  );
}
function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="nav">
      <div className="nav-inner">
        <button className="hamburger" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
        <ul className={"nav-links" + (open ? " open" : "")}>
          <li>
            <Link to="/" className="nav-link active">
              Home
            </Link>
          </li>
          <li>
            <a className="nav-link">Crime Beat</a>
          </li>
          <li>
            <a className="nav-link">Transfers</a>
          </li>
          <li>
            <Link
              to="/admin/login"
              className="nav-link"
              style={{ opacity: 0.6 }}
            >
              Admin
            </Link>
          </li>
        </ul>
        <div className="">
          <Link
          to="/"
          className="admin-btn hidden admin-home-btn me-5"
          style={{ padding: ".45rem .9rem", fontSize: ".75rem" }}
        >
          {" "}
          Home
        </Link>
          <Link
          to="/admin"
          className="admin-btn"
          style={{ padding: ".45rem .9rem", fontSize: ".75rem" }}
        >
          {" "}
          + Upload News
        </Link>

        </div>
      </div>
    </nav>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <h4>Salam Khakhi</h4>
          <p style={{ fontSize: ".85rem", color: "#aaa" }}>
            Verified police news network. Day by day updates.
          </p>
        </div>
        <div>
          <h4>Categories</h4>
          <ul>
            <li>
              <a href="#">Crime</a>
            </li>
            <li>
              <a href="#">Transfers</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Admin</h4>
          <ul>
            <li>
              <Link to="/admin/login">Upload News</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4>Legal</h4>
          <ul>
            <li>
              <a href="#">Privacy</a>
            </li>
          </ul>
        </div>
      </div>
      <div
        style={{
          textAlign: "center",
          padding: "1rem",
          borderTop: "1px solid #333",
          color: "#888",
          fontSize: ".78rem",
        }}
      >
        © {new Date().getFullYear()} Salam Khakhi
      </div>
    </footer>
  );
}

// --- HOME ---
function HomePage({ newsList }) {
  const navigate = useNavigate();
  const go = (id) => {
    window.scrollTo(0, 0);
    navigate(`/news/${id}`);
  };
  const hero = newsList[0];
  if (!hero)
    return (
      <div style={{ padding: "3rem", textAlign: "center" }}>
        Koi news nahi hai. Admin se upload karo.
      </div>
    );
  return (
    <div className="main-wrap">
      <div className="top-grid">
        <div>
          <h2 className="section-title">Editor's Picks</h2>
          {newsList.slice(1, 4).map((n) => (
            <article key={n.id} className="pick-card" onClick={() => go(n.id)}>
              <div
                className="pick-img"
                style={{ backgroundImage: `url(${n.image})` }}
              />
              <div className="pick-body">
                <span className="pick-tag">{n.category}</span>
                <h3 className="pick-title">{n.title}</h3>
              </div>
            </article>
          ))}
        </div>
        <article className="hero-news" onClick={() => go(hero.id)}>
          <div
            className="hero-news-img"
            style={{ backgroundImage: `url(${hero.image})` }}
          /> 
          <div className="hero-news-overlay">
            <span className="hero-tag">{hero.category}</span>
            <h2 className="hero-title">{hero.title}</h2>
            <div className="hero-meta">
              <span>{hero.author}</span>
              <span>·</span>
              <span>{hero.views} views</span>
            </div>
          </div>
        </article>
        <div>
          <h2 className="section-title">Trending Now</h2>
          {newsList.map((n, i) => (
            <div key={n.id} className="trend-item" onClick={() => go(n.id)}>
              <span className="trend-num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div
                className="trend-thumb"
                style={{ backgroundImage: `url(${n.image})` }}
              />
              <div className="trend-title">{n.title.slice(0, 55)}...</div>
            </div>
          ))}
        </div>
      </div>
      <h2 className="section-title">Featured Posts</h2>
      <div className="featured-grid" style={{ marginBottom: "2.5rem" }}>
        {newsList.map((n) => (
          <article key={n.id} className="feat-card" onClick={() => go(n.id)}>
            <div
              className="feat-img"
              style={{ backgroundImage: `url(${n.image})` }}
            >
              <span className="read-badge">{n.read}</span>
            </div>
            <div className="feat-body">
              <span className="pick-tag">{n.category}</span>
              <h3 className="feat-title">{n.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

// --- DETAIL ---
function NewsDetail({ newsList }) {
  const { id } = useParams();
  const news = newsList.find((n) => String(n.id) === String(id));
  useEffect(() => window.scrollTo(0, 0), [id]);
  if (!news)
    return (
      <div style={{ padding: "4rem", textAlign: "center" }}>
        <h2>News not found</h2>
        <Link to="/" style={{ color: "#c0392b" }}>
          ← Back
        </Link>
      </div>
    );
  return (
    <div className="single-wrap">
      <article>
        <div
          style={{ fontSize: ".78rem", color: "#888", marginBottom: "1rem" }}
        >
          <Link to="/">Home</Link> / {news.category}
        </div>
        <span className="single-cat">{news.category}</span>
        <h1 className="single-title">{news.title}</h1>
        <div className="single-meta">
          <span>
            By <b>{news.author}</b>
          </span>
          <span>{news.date}</span>
          <span>👁 {news.views}</span>
        </div>
        <img src={news.image} alt="" className="single-img" />
        <div className="single-content">
          {news.content.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div style={{ marginTop: "1.5rem" }}>
          <Link to="/" className="admin-btn">
            ← Back to Home
          </Link>
        </div>
      </article>
      <aside>
        <div
          style={{
            background: "#fff",
            padding: "1rem",
            boxShadow: "0 1px 4px rgba(0,0,0,.08)",
          }}
        >
          <h2 className="section-title">Trending</h2>
          {newsList.slice(0, 4).map((n, i) => (
            <div key={n.id} className="trend-item">
              <span className="trend-num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="trend-title">{n.title}</div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

// --- ADMIN LOGIN ---
function AdminLogin() {
  const [pwd, setPwd] = useState("");
  const navigate = useNavigate();
  const submit = (e) => {
    e.preventDefault();
    if (pwd === ADMIN_PASSWORD) {
      sessionStorage.setItem("sk_admin", "true");
      navigate("/admin");
    } else alert("Invalid Password!");
  };
  return (
    <div className="admin-wrap" style={{ maxWidth: 400, marginTop: "4rem" }}>
      <h2 style={{ fontFamily: "Oswald", marginBottom: "1rem" }}>
        Admin Login
      </h2>
      <p style={{ fontSize: ".85rem", color: "#777", marginBottom: "1rem" }}>
        Sirf aap hi login kar sakte ho. User ko ye page nahi dikhega jab tak
        link pata na ho.
      </p>
      <form onSubmit={submit}>
        <label className="admin-label">Password</label>
        <input
          className="admin-input"
          type="password"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          placeholder="Khakhi@2025"
        />
        <button className="admin-btn" style={{ width: "100%" }}>
          Login
        </button>
      </form>
    </div>
  );
}

// --- ADMIN DASHBOARD ---
function AdminDashboard({ newsList, setNewsList }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    category: "CRIME",
    image: "",
    excerpt: "",
    content: "",
    author: "Salam Khakhi Bureau",
  });
  const [filePreview, setFilePreview] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem("sk_admin") !== "true") navigate("/admin/login");
  }, []);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setFilePreview(reader.result);
      setForm({ ...form, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const publish = (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return alert("Title aur Content bharo");
    const newNews = {
      id: Date.now(),
      category: form.category,
      read: "2 min read",
      title: form.title,
      excerpt: form.excerpt,
      image:
        form.image ||
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=900&h=600&fit=crop",
      author: form.author,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      views: Math.floor(Math.random() * 1000),
      content: form.content.split("\n").filter(Boolean),
    };
    const updated = [newNews, ...newsList];
    setNewsList(updated);
    alert("News Published");
    setForm({
      title: "",
      category: "CRIME",
      image: "",
      excerpt: "",
      content: "",
      author: "Salam Khakhi Bureau",
    });
    setFilePreview("");
  };

  const del = (id) => {
    if (confirm("Do you want to delete?"))
      setNewsList(newsList.filter((n) => n.id !== id));
  };

  return (
    <div className="admin-wrap">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem",
        }}
      >
        <h2 style={{ fontFamily: "Oswald" }}>Upload News — Day by Day</h2>
        <button
          onClick={() => {
            sessionStorage.removeItem("sk_admin");
            navigate("/");
          }}
          style={{
            background: "#111",
            color: "#fff",
            border: "none",
            padding: ".5rem .8rem",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      <form
        onSubmit={publish}
        style={{
          border: "1px solid #eee",
          padding: "1.2rem",
          borderRadius: "6px",
          background: "#fafafa",
        }}
      >
        <label className="admin-label">News Title *</label>
        <input
          className="admin-input"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Pune mein bada operation..."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1rem",
          }}
        >
          <div>
            <label className="admin-label">Category</label>
            <select
              className="admin-input"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option>CRIME</option>
              <option>NEWSBEAT</option>
              <option>BUSINESS</option>
              <option>NATIONAL</option>
              <option>TECH</option>
              <option>SPORTS</option>
            </select>
          </div>
          <div>
            <label className="admin-label">Author</label>
            <input
              className="admin-input"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
            />
          </div>
        </div>

        <label className="admin-label">Image Upload (File se ya Link se)</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          style={{ marginBottom: ".6rem" }}
        />
        <input
          className="admin-input"
          value={form.image.startsWith("data:") ? "" : form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          placeholder="Paste image link here.. (https://...)"
        />
        {filePreview && (
          <img
            src={filePreview}
            style={{
              width: "100%",
              height: 200,
              objectFit: "cover",
              borderRadius: 4,
              marginBottom: "1rem",
            }}
            alt="preview"
          />
        )}

        <label className="admin-label">Short Excerpt</label>
        <input
          className="admin-input"
          value={form.excerpt}
          onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          placeholder="2 Line shot content"
        />

        <label className="admin-label">
          Full Content * (Har paragraph new line par)
        </label>
        <textarea
          className="admin-input"
          rows="6"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          placeholder="write content here & press enter to start new paragraph"
        ></textarea>

        <button
          className="admin-btn"
          type="submit"
          style={{ width: "100%", fontSize: "1rem" }}
        >
          Publish News
        </button>
      </form>

      <h3 style={{ fontFamily: "Oswald", margin: "2rem 0 1rem" }}>
        Aapki Upload ki hui News ({newsList.length})
      </h3>
      {newsList.map((n) => (
        <div
          key={n.id}
          style={{
            display: "flex",
            gap: "1rem",
            background: "#fff",
            border: "1px solid #eee",
            padding: ".7rem",
            marginBottom: ".6rem",
            alignItems: "center",
          }}
        >
          <img
            src={n.image}
            style={{
              width: 70,
              height: 70,
              objectFit: "cover",
              borderRadius: 4,
            }}
            alt=""
          />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: ".9rem" }}>{n.title}</div>
            <div style={{ fontSize: ".75rem", color: "#888" }}>
              {n.category} · {n.date}
            </div>
          </div>
          <button
            onClick={() => del(n.id)}
            style={{
              background: "#c0392b",
              color: "#fff",
              border: "none",
              padding: ".4rem .7rem",
              cursor: "pointer",
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [newsList, setNewsList] = useState(() => {
    const saved = localStorage.getItem("sk_news_v2");
    return saved ? JSON.parse(saved) : INITIAL_NEWS;
  });
  useEffect(() => {
    localStorage.setItem("sk_news_v2", JSON.stringify(newsList));
  }, [newsList]);

  return (
    <BrowserRouter>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="sk-portal">
        <TopBar />
        <Header />
        <Nav />
        <div style={{ background: "#fff", borderBottom: "1px solid #eee" }}>
          <div className="main-wrap" style={{ padding: "0 1rem" }}>
            <div className="breaking-inner" style={{ padding: ".6rem 0" }}>
              <span
                style={{
                  background: "#c0392b",
                  color: "#fff",
                  padding: ".2rem .5rem",
                  fontSize: ".7rem",
                  fontWeight: 700,
                }}
              >
                BREAKING
              </span>
              <marquee style={{ fontSize: ".82rem", marginLeft: ".8rem" }}>
                {newsList.map((n) => n.title).join("  •  ")}
              </marquee>
            </div>
          </div>
        </div>
        <Routes>
          <Route path="/" element={<HomePage newsList={newsList} />} />
          <Route
            path="/news/:id"
            element={<NewsDetail newsList={newsList} />}
          />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <AdminDashboard newsList={newsList} setNewsList={setNewsList} />
            }
          />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
