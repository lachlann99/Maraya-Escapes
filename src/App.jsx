import { useState, useEffect } from "react";
import { Analytics } from "@vercel/analytics/react";

/* ═══════════════════════════════════════════
   MARAYA ESCAPES
   Sun, sea and everything sorted.
   ═══════════════════════════════════════════ */

const WA = "https://wa.me/34694286619?text=" + encodeURIComponent("Hi! I'd love to find out more about Maraya Escapes.");
const EMAIL = "hello@marayaescapes.com";
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnjwjowe";

/* ── TRIP TYPES ── */
const TRIPS = [
  { id: "hen", label: "Hen Party", desc: "Prosecco, pampering and party nights tailored to the bride-to-be and her crew." },
  { id: "stag", label: "Stag Do", desc: "Adrenaline, banter and legendary nights — we'll make it one to remember." },
  { id: "couples", label: "Couples", desc: "Romantic escapes with sunset sails, vineyard dinners and secret beaches." },
  { id: "family", label: "Family", desc: "Sun-soaked adventures the whole family will treasure." },
  { id: "friends", label: "Friends", desc: "Group getaways packed with unforgettable moments and zero planning stress." },
  { id: "corporate", label: "Corporate", desc: "Team building, retreats and company events with a Mediterranean twist." },
];

/* ── REAL ACTIVITIES (from your links) ── */
const ACTIVITIES = {
  hen: [
    { id: "h1", title: "Alicante Wine Tasting & Tapas Club", sub: "Traditional tapas paired with local wines in the heart of Alicante", img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&h=340&fit=crop", url: "https://alicantetastingclub.com/alicante-wine-tasting-tapas-club/" },
    { id: "h2", title: "Paella Cooking Class", sub: "Learn to cook authentic Valencian paella with a local chef", img: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=500&h=340&fit=crop", url: "https://alicantetastingclub.com/alicante-paella-cooking-class/" },
    { id: "h3", title: "Art Party — Paint, Sip & Fun", sub: "Unleash your creativity with drinks, art and music", img: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicante-art-party-paint-sip-fun-t977452/" },
    { id: "h4", title: "Santa Barbara Castle Wine Tasting", sub: "Panoramic views with a wine tasting session at the historic castle", img: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicante-santa-barbara-castle-wine-tasting-t487547/" },
    { id: "h5", title: "Coastal Catamaran Cruise with Snorkeling", sub: "Three-hour sail along the coast with swimming and snorkeling stops", img: "https://images.unsplash.com/photo-1500514966906-fe245eea9344?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicante-3-hour-coastal-catamaran-cruise-with-snorkeling-t373959/" },
    { id: "h6", title: "Enrique Mendoza Winery Tour", sub: "Vineyard tour with wine tasting and cheese pairings", img: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=500&h=340&fit=crop", url: "https://winetourismspain.com/650/enrique-mendoza-winery-tour-in-alicante/" },
    { id: "h7", title: "Private Group Pilates Session", sub: "Morning flow on the beach or at a private studio — perfect for wellness-focused hen dos", img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=340&fit=crop", url: "https://nalapilates.es/" },
    { id: "h8", title: "Beach Club Entry & Drinks Package", sub: "VIP beds, cocktails and DJ sets at a premium Costa Blanca beach club", img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=500&h=340&fit=crop", url: "#" },
    { id: "h9", title: "Alicante Tuk Tuk Tour", sub: "Explore the city's hidden gems in a private tuk tuk with a local guide", img: "https://images.unsplash.com/photo-1558862107-d49ef2a04d72?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/alicante-l414/alicante-tuk-tuk-tour-t1065433/" },
    { id: "h10", title: "Personalised Merch Package", sub: "Custom tumblers, tote bags, sashes and more — handmade for your group", img: "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=500&h=340&fit=crop", url: "#" },
  ],
  stag: [
    { id: "s1", title: "Guided Pub Crawl with Shots & Beer", sub: "Five bars, VIP club entry and free shots at every stop", img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicante-guided-pub-crawl-with-shots-and-beer-t387132/" },
    { id: "s2", title: "Go-Karting — Alacant", sub: "Competitive racing with timed laps and podium ceremony", img: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=340&fit=crop", url: "https://www.kartingalacant.es/grupos/" },
    { id: "s3", title: "Go-Karting 932 — Benidorm", sub: "High-speed karting near Benidorm with group packages available", img: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=340&fit=crop", url: "https://www.karting932.es/" },
    { id: "s4", title: "Paintball — Titanes Alicante", sub: "Full gear, mountain arena and 500 rounds each", img: "https://images.unsplash.com/photo-1565799466528-29da498bb63c?w=500&h=340&fit=crop", url: "https://www.tripadvisor.es/Attraction_Review-g1064230-d21013977-Reviews-Paintball_Titanes-Alicante_Costa_Blanca_Province_of_Alicante_Valencian_Communit.html" },
    { id: "s5", title: "Benidorm Buggy Adventure", sub: "One-hour off-road buggy tour with mountain views", img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/benidorm-l2317/benidorm-1-hour-buggy-adventure-with-mountain-views-t896242/" },
    { id: "s6", title: "Two-Seater Quad Tour — Jungle & Mountains", sub: "1.5-hour jungle and mountain quad adventure near Benidorm", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/la-nucia-l137008/benidorm-15-hour-two-seater-quad-tour-through-the-jungle-and-mountains-t1024296/" },
    { id: "s7", title: "Parasailing Adventure", sub: "Soar above the Mediterranean with stunning coastal views", img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/parasailing-t612007/" },
    { id: "s8", title: "Fishing & Cruising Trip with Drinks", sub: "Relax on the water with fishing gear, drinks and coastline views", img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicante-fishing-and-cruising-trip-with-drinks-t1198862/" },
    { id: "s9", title: "Private Chef at Your Villa", sub: "Professional BBQ, paella or Mediterranean feast prepared at your villa", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=500&h=340&fit=crop", url: "https://www.takeachef.com/en-es/private-chef/alicante" },
    { id: "s10", title: "Coastal Catamaran Cruise with Snorkeling", sub: "Three-hour sail with swimming and drinks", img: "https://images.unsplash.com/photo-1500514966906-fe245eea9344?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicante-3-hour-coastal-catamaran-cruise-with-snorkeling-t373959/" },
  ],
  couples: [
    { id: "c1", title: "Coastal Catamaran Cruise with Snorkeling", sub: "Private three-hour sail with cava and swimming stops", img: "https://images.unsplash.com/photo-1500514966906-fe245eea9344?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicante-3-hour-coastal-catamaran-cruise-with-snorkeling-t373959/" },
    { id: "c2", title: "Enrique Mendoza Winery Tour", sub: "Romantic vineyard tour with wine tasting and sunset views", img: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=500&h=340&fit=crop", url: "https://winetourismspain.com/650/enrique-mendoza-winery-tour-in-alicante/" },
    { id: "c3", title: "Alicante Wine Tasting & Tapas Club", sub: "Traditional tapas paired with local wines in an intimate setting", img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&h=340&fit=crop", url: "https://alicantetastingclub.com/alicante-wine-tasting-tapas-club/" },
    { id: "c4", title: "Santa Barbara Castle Wine Tasting", sub: "Panoramic views with a wine tasting session at the historic castle", img: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicante-santa-barbara-castle-wine-tasting-t487547/" },
    { id: "c5", title: "Private Chef at Your Villa", sub: "Multi-course Mediterranean dinner with wine pairings", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=500&h=340&fit=crop", url: "https://www.takeachef.com/en-es/private-chef/alicante" },
    { id: "c6", title: "Paddle Surfing Tour", sub: "Explore hidden coves and beaches by paddleboard", img: "https://images.unsplash.com/photo-1502933691298-84fc14542831?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicantepaddle-surfing-tour-t628196/" },
    { id: "c7", title: "Alicante Tuk Tuk Tour", sub: "Discover the city's hidden gems in a private tuk tuk", img: "https://images.unsplash.com/photo-1558862107-d49ef2a04d72?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/alicante-l414/alicante-tuk-tuk-tour-t1065433/" },
  ],
  family: [
    { id: "f1", title: "Roundtrip to Tabarca Island", sub: "Boat ride, snorkelling and island lunch — perfect for all ages", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/from-alicante-roundtrip-to-tabarca-island-t449685/" },
    { id: "f2", title: "Benidorm, Guadalest & Algar Waterfalls", sub: "Full-day tour through charming villages and waterfalls", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/from-alicante-benidorm-guadalest-and-algar-waterfalls-t598177/" },
    { id: "f3", title: "Alicante City Bike Tour", sub: "Small group cycling tour through the city's highlights", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/alicante-l414/alicante-city-bike-tour-only-small-groups-t694165/" },
    { id: "f4", title: "Paddle Surfing Tour", sub: "Family-friendly paddleboard tour along the coast", img: "https://images.unsplash.com/photo-1502933691298-84fc14542831?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicantepaddle-surfing-tour-t628196/" },
    { id: "f5", title: "Paella Cooking Class", sub: "Learn to cook together as a family with a local chef", img: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=500&h=340&fit=crop", url: "https://alicantetastingclub.com/alicante-paella-cooking-class/" },
    { id: "f6", title: "Coastal Catamaran Cruise with Snorkeling", sub: "Three-hour family sail with swimming and snorkeling", img: "https://images.unsplash.com/photo-1500514966906-fe245eea9344?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicante-3-hour-coastal-catamaran-cruise-with-snorkeling-t373959/" },
    { id: "f7", title: "Beach Club Entry & Drinks Package", sub: "Family-friendly beach club with pool and kids menu", img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=500&h=340&fit=crop", url: "#" },
  ],
  friends: [
    { id: "fr1", title: "Guided Pub Crawl with Shots & Beer", sub: "Five bars, VIP club entry and free shots", img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicante-guided-pub-crawl-with-shots-and-beer-t387132/" },
    { id: "fr2", title: "Alicante Wine Tasting & Tapas Club", sub: "Traditional tapas paired with local wines", img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&h=340&fit=crop", url: "https://alicantetastingclub.com/alicante-wine-tasting-tapas-club/" },
    { id: "fr3", title: "Beach Club Entry & Drinks Package", sub: "VIP beds, cocktails and DJ sets", img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=500&h=340&fit=crop", url: "#" },
    { id: "fr4", title: "Coastal Catamaran Cruise with Snorkeling", sub: "Three-hour sail with swimming and drinks", img: "https://images.unsplash.com/photo-1500514966906-fe245eea9344?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicante-3-hour-coastal-catamaran-cruise-with-snorkeling-t373959/" },
    { id: "fr5", title: "Two-Seater Quad Tour — Jungle & Mountains", sub: "1.5-hour jungle and mountain quad adventure", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/la-nucia-l137008/benidorm-15-hour-two-seater-quad-tour-through-the-jungle-and-mountains-t1024296/" },
    { id: "fr6", title: "Art Party — Paint, Sip & Fun", sub: "Unleash creativity with drinks, art and music", img: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicante-art-party-paint-sip-fun-t977452/" },
    { id: "fr7", title: "Go-Karting — Alacant", sub: "Competitive racing with bragging rights", img: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=340&fit=crop", url: "https://www.kartingalacant.es/grupos/" },
    { id: "fr8", title: "Private Chef at Your Villa", sub: "Paella masterclass or BBQ feast at your villa", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=500&h=340&fit=crop", url: "https://www.takeachef.com/en-es/private-chef/alicante" },
    { id: "fr9", title: "Benidorm, Guadalest & Algar Waterfalls", sub: "Full-day tour through charming villages and waterfalls", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/from-alicante-benidorm-guadalest-and-algar-waterfalls-t598177/" },
  ],
  corporate: [
    { id: "co1", title: "Paella Cooking Class", sub: "Team building through cooking — learn to make authentic paella together", img: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=500&h=340&fit=crop", url: "https://alicantetastingclub.com/alicante-paella-cooking-class/" },
    { id: "co2", title: "Alicante Wine Tasting & Tapas Club", sub: "Networking over local wines and traditional tapas", img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500&h=340&fit=crop", url: "https://alicantetastingclub.com/alicante-wine-tasting-tapas-club/" },
    { id: "co3", title: "Coastal Catamaran Cruise", sub: "Three-hour team sail with snorkeling and catering options", img: "https://images.unsplash.com/photo-1500514966906-fe245eea9344?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/alicante-l414/alicante-3-hour-coastal-catamaran-cruise-with-snorkeling-t373959/" },
    { id: "co4", title: "Two-Seater Quad Tour — Jungle & Mountains", sub: "Adrenaline-fueled team building through off-road trails", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/en-gb/la-nucia-l137008/benidorm-15-hour-two-seater-quad-tour-through-the-jungle-and-mountains-t1024296/" },
    { id: "co5", title: "Go-Karting Team Challenge", sub: "Competitive team racing with timed laps and awards", img: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=340&fit=crop", url: "https://www.kartingalacant.es/grupos/" },
    { id: "co6", title: "Private Chef at Your Venue", sub: "On-site catering for meetings, retreats or celebrations", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=500&h=340&fit=crop", url: "https://www.takeachef.com/en-es/private-chef/alicante" },
    { id: "co7", title: "Alicante City Bike Tour", sub: "Explore the city together in a small group cycling tour", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=340&fit=crop", url: "https://www.getyourguide.com/alicante-l414/alicante-city-bike-tour-only-small-groups-t694165/" },
    { id: "co8", title: "Paintball Team Challenge", sub: "Strategy, communication and teamwork in a mountain arena", img: "https://images.unsplash.com/photo-1565799466528-29da498bb63c?w=500&h=340&fit=crop", url: "https://www.tripadvisor.es/Attraction_Review-g1064230-d21013977-Reviews-Paintball_Titanes-Alicante_Costa_Blanca_Province_of_Alicante_Valencian_Communit.html" },
  ],
};

/* ── ADD-ONS ── */
const ADDONS = [
  { id: "merch", label: "Personalised Merch", desc: "Custom tumblers, tote bags, t-shirts, sashes — handmade for your group", icon: "Custom Items" },
  { id: "transfer", label: "Airport Transfers", desc: "Private minibus or car from Alicante airport to your door", icon: "Transport" },
];

/* ── TESTIMONIALS ── */
const TESTIMONIALS = [
  { name: "Sophie T.", type: "Hen Party", text: "Everything was sorted — boat trip, brunch, matching tumblers, even our airport transfers. Best hen do ever. We just turned up and had the time of our lives." },
  { name: "James M.", type: "Stag Weekend", text: "The lads were buzzing. Jet skis, paintball, and a pub crawl that was actually well organised. Nothing was too much trouble." },
  { name: "The Carter Family", type: "Family Holiday", text: "We had a toddler and a teenager and somehow they found activities that worked for both. The Tabarca Island trip was the highlight of our summer." },
  { name: "Emily & Dan", type: "Couples Getaway", text: "The sunset catamaran was pure magic. They booked us a private chef at our Airbnb too. Already planning the next one." },
];

/* ═══ PAGES ═══ */
const PAGE_HOME = "home";
const PAGE_BUILDER = "builder";

/* ═══ COMPONENTS ═══ */

const ActivityCard = ({ a, inCart, onToggle, idx }) => {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        borderRadius: "14px", overflow: "hidden", background: "#fff", position: "relative",
        boxShadow: h ? "0 14px 36px rgba(139,100,69,0.12)" : "0 1px 3px rgba(0,0,0,0.04)",
        transition: "all 0.4s cubic-bezier(.22,1,.36,1)", transform: h ? "translateY(-4px)" : "none",
        animation: `fu 0.5s ${idx * 0.04}s both ease-out`,
        border: inCart ? "2px solid var(--tc)" : "2px solid transparent", cursor: "pointer",
      }}
      onClick={onToggle}
    >
      {inCart && (
        <div style={{
          position: "absolute", top: 10, right: 10, zIndex: 2,
          background: "var(--tc)", color: "#fff", width: "28px", height: "28px",
          borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "14px", fontWeight: 700, fontFamily: "var(--b)",
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
      )}
      <div style={{ height: "180px", overflow: "hidden", background: "#f0ebe3" }}>
        <img src={a.img} alt={a.title} loading="lazy" style={{
          width: "100%", height: "100%", objectFit: "cover",
          transition: "transform 0.6s ease", transform: h ? "scale(1.06)" : "scale(1)",
        }} />
      </div>
      <div style={{ padding: "16px 18px 18px" }}>
        <h3 style={{ margin: "0 0 5px", fontSize: "16px", fontWeight: 400, fontFamily: "var(--d)", color: "var(--br)", lineHeight: 1.25 }}>{a.title}</h3>
        <p style={{ margin: "0 0 14px", fontSize: "12.5px", color: "var(--mt)", lineHeight: 1.45 }}>{a.sub}</p>
        <div style={{
          display: "inline-block", padding: "7px 18px", borderRadius: "24px", fontSize: "11px", fontWeight: 600,
          fontFamily: "var(--b)", letterSpacing: "0.5px", textTransform: "uppercase",
          background: inCart ? "var(--sand)" : "var(--br)", color: inCart ? "var(--tc)" : "var(--sand)",
          transition: "all 0.2s",
        }}>
          {inCart ? "Added to Trip" : "Add to Trip"}
        </div>
      </div>
    </div>
  );
};

/* ═══ MAIN APP ═══ */
export default function MarayaEscapes() {
  const [page, setPage] = useState(PAGE_HOME);
  const [scrolled, setScrolled] = useState(false);
  const [tripType, setTripType] = useState(null);
  const [cart, setCart] = useState([]);
  const [addons, setAddons] = useState([]);
  const [ti, setTi] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", dates: "", groupSize: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { const f = () => setScrolled(window.scrollY > 60); window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => { const t = setInterval(() => setTi(i => (i + 1) % TESTIMONIALS.length), 5500); return () => clearInterval(t); }, []);

  const goToBuild = (type) => { setTripType(type); setCart([]); setAddons([]); setShowForm(false); setSubmitted(false); setPage(PAGE_BUILDER); window.scrollTo(0, 0); };
  const goHome = () => { setPage(PAGE_HOME); setTripType(null); setCart([]); setAddons([]); window.scrollTo(0, 0); };
  const toggleCart = (a) => setCart(prev => prev.find(x => x.id === a.id) ? prev.filter(x => x.id !== a.id) : [...prev, a]);
  const toggleAddon = (id) => setAddons(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const up = (k, v) => setForm({ ...form, [k]: v });
  const tripLabel = TRIPS.find(t => t.id === tripType)?.label || "";
  const activities = ACTIVITIES[tripType] || [];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSubmitting(true);

    const formData = {
      tripType: tripLabel,
      name: form.name,
      email: form.email,
      phone: form.phone,
      dates: form.dates,
      groupSize: form.groupSize,
      notes: form.notes,
      activities: cart.map(c => c.title).join(", "),
      addons: addons.map(a => ADDONS.find(x => x.id === a)?.label).filter(Boolean).join(", "),
    };

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setSubmitted(true);
      } else {
        alert("Something went wrong. Please try again or email us directly at " + EMAIL);
      }
    } catch (err) {
      alert("Something went wrong. Please try again or email us directly at " + EMAIL);
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle = {
    width: "100%", padding: "14px 16px", borderRadius: "10px",
    border: "1.5px solid #e0d8cf", fontSize: "14px", outline: "none",
    background: "#fdf5ee", boxSizing: "border-box", fontFamily: "var(--b)",
    transition: "border 0.2s", color: "var(--br)",
  };

  return (
    <div style={{ fontFamily: "var(--b)", background: "var(--bg)", minHeight: "100vh", color: "var(--br)", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&display=swap');
        :root {
          --d: 'Cooper BT', 'Cooper', 'Palatino Linotype', 'Book Antiqua', 'Palatino', Georgia, serif;
          --b: 'Quicksand', sans-serif;
          --bg: #fadcc9;
          --sand: #fdf5ee;
          --tc: #b37540;
          --tcd: #9a6235;
          --br: #8b5e3c;
          --brm: #6b4830;
          --mt: #a08068;
          --cream: #fef0e2;
        }
        @font-face { font-family: 'Cooper BT'; src: local('Cooper BT'), local('Cooper-Black'), local('CooperBT-Medium'); font-weight: normal; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { margin: 0; background: var(--bg); }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: var(--tc); border-radius: 3px; }
        @keyframes fu { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
        @keyframes si { from { opacity:0; transform:scale(0.96); } to { opacity:1; transform:scale(1); } }
        @keyframes pulse { 0%,100% { transform:scale(1); } 50% { transform:scale(1.04); } }
        input::placeholder, textarea::placeholder { color: #c9b8a6; }
      `}</style>

      {/* ══════ NAV ══════ */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 300,
        background: scrolled || page === PAGE_BUILDER ? "rgba(250,220,201,0.96)" : "transparent",
        backdropFilter: scrolled || page === PAGE_BUILDER ? "blur(14px)" : "none",
        borderBottom: scrolled || page === PAGE_BUILDER ? "1px solid rgba(179,117,64,0.1)" : "none",
        transition: "all 0.5s ease",
      }}>
        <div style={{ maxWidth: "1140px", margin: "0 auto", padding: "0 28px", height: "80px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a onClick={goHome} style={{ cursor: "pointer" }}>
            <img src="/MARAYAlogo.png" alt="Maraya Escapes" style={{ height: "100px", objectFit: "contain", transition: "opacity 0.3s" }} />
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            {page === PAGE_BUILDER && cart.length > 0 && (
              <button onClick={() => setShowForm(true)} style={{
                padding: "9px 20px", borderRadius: "24px", fontSize: "12px", fontWeight: 700,
                background: "var(--tc)", color: "#fff", border: "none", cursor: "pointer",
                fontFamily: "var(--b)", letterSpacing: "0.3px",
              }}>
                {cart.length} in trip — Submit
              </button>
            )}
            {["About", "Contact"].map(l => (
              <a key={l} href={l === "Contact" ? `mailto:${EMAIL}` : "#about"}
                style={{ textDecoration: "none", fontSize: "13px", fontWeight: 600, color: "var(--br)", letterSpacing: "0.3px", transition: "opacity 0.2s", opacity: 0.7 }}
                onMouseEnter={e => e.currentTarget.style.opacity = "1"}
                onMouseLeave={e => e.currentTarget.style.opacity = "0.7"}
              >{l}</a>
            ))}
            <a href={WA} target="_blank" rel="noopener noreferrer" style={{
              padding: "9px 20px", borderRadius: "24px", fontSize: "12px", fontWeight: 700,
              background: "var(--br)", color: "var(--sand)", textDecoration: "none",
              fontFamily: "var(--b)", letterSpacing: "0.3px",
            }}>WhatsApp Us</a>
          </div>
        </div>
      </nav>

      {/* ══════════════════════════════════
          HOME PAGE
         ══════════════════════════════════ */}
      {page === PAGE_HOME && (
        <>
          {/* HERO */}
          <header style={{ padding: "160px 28px 80px", textAlign: "center", background: "var(--bg)", position: "relative" }}>
            <div style={{ animation: "fu 0.6s 0.2s both ease-out", marginBottom: "-90px" }}>
              <img src="/MARAYAlogo.png" alt="Maraya Escapes" style={{ height: "340px", objectFit: "contain" }} />
            </div>
            <p style={{ fontFamily: "var(--b)", fontSize: "17px", fontWeight: 400, color: "var(--mt)", letterSpacing: "1px", margin: "0 0 40px", animation: "fu 0.6s 0.4s both ease-out" }}>
              Sun, sea and everything sorted.
            </p>
            <a href="#plan" style={{
              display: "inline-block", padding: "16px 36px", borderRadius: "30px", fontSize: "13px", fontWeight: 700, fontFamily: "var(--b)",
              background: "var(--br)", color: "var(--sand)", textDecoration: "none", letterSpacing: "0.6px", textTransform: "uppercase",
              transition: "transform 0.2s, box-shadow 0.2s", boxShadow: "0 4px 16px rgba(139,94,60,0.2)", animation: "fu 0.6s 0.55s both ease-out",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(139,94,60,0.3)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(139,94,60,0.2)"; }}
            >Start Planning</a>
          </header>

          {/* HOW IT WORKS */}
          <section style={{ padding: "60px 28px 70px", background: "var(--cream)" }}>
            <div style={{ maxWidth: "860px", margin: "0 auto", textAlign: "center" }}>
              <p style={{ fontSize: "11px", fontWeight: 700, color: "var(--tc)", textTransform: "uppercase", letterSpacing: "2.5px", margin: "0 0 10px" }}>How It Works</p>
              <h2 style={{ fontFamily: "var(--d)", fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 400, margin: "0 0 40px", color: "var(--br)" }}>Three steps to your perfect trip</h2>
              <div style={{ display: "flex", gap: "28px", justifyContent: "center", flexWrap: "wrap" }}>
                {[
                  { n: "01", t: "Choose Your Trip", d: "Select the type of getaway — hen, stag, couples, family, friends or corporate." },
                  { n: "02", t: "Build Your Itinerary", d: "Browse curated activities and add them to your trip." },
                  { n: "03", t: "We Do The Rest", d: "Submit your request and receive a full bespoke itinerary within 24 hours." },
                ].map((s, i) => (
                  <div key={i} style={{ flex: "1 1 200px", maxWidth: "240px", animation: `fu 0.5s ${0.1+i*0.1}s both ease-out` }}>
                    <div style={{
                      width: "40px", height: "40px", borderRadius: "50%", margin: "0 auto 12px",
                      background: "var(--br)", color: "var(--sand)", display: "flex", alignItems: "center", justifyContent: "center",
                      fontFamily: "var(--b)", fontSize: "12px", fontWeight: 700, letterSpacing: "0.5px",
                    }}>{s.n}</div>
                    <p style={{ margin: "0 0 6px", fontSize: "16px", fontWeight: 400, fontFamily: "var(--d)", color: "var(--br)" }}>{s.t}</p>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--mt)", lineHeight: 1.5 }}>{s.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* PLAN YOUR TRIP */}
          <section id="plan" style={{ padding: "70px 28px 80px", background: "var(--bg)" }}>
            <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
              <p style={{ fontSize: "11px", fontWeight: 700, color: "var(--tc)", textTransform: "uppercase", letterSpacing: "2.5px", margin: "0 0 10px" }}>Plan Your Trip</p>
              <h2 style={{ fontFamily: "var(--d)", fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 400, margin: "0 0 14px", color: "var(--br)" }}>What are you planning?</h2>
              <p style={{ fontSize: "14px", color: "var(--mt)", margin: "0 0 36px", lineHeight: 1.6 }}>Choose your trip type and we'll show you our curated experiences.</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "14px" }}>
                {TRIPS.map((t, i) => (
                  <button key={t.id} onClick={() => goToBuild(t.id)}
                    style={{
                      padding: "28px 20px", borderRadius: "16px", cursor: "pointer",
                      border: "2px solid rgba(179,117,64,0.15)", background: "#fff",
                      transition: "all 0.3s", fontFamily: "var(--b)", textAlign: "center",
                      animation: `fu 0.5s ${0.08*i}s both ease-out`,
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--tc)"; e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(139,94,60,0.1)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(179,117,64,0.15)"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    <p style={{ fontSize: "18px", fontFamily: "var(--d)", fontWeight: 400, color: "var(--br)", margin: "0 0 6px" }}>{t.label}</p>
                    <p style={{ fontSize: "12px", color: "var(--mt)", lineHeight: 1.45, margin: 0 }}>{t.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* TESTIMONIALS */}
          <section style={{ padding: "70px 28px", background: "var(--br)", position: "relative", overflow: "hidden" }}>
            <div style={{ maxWidth: "650px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
              <p style={{ fontSize: "11px", fontWeight: 700, color: "var(--tc)", textTransform: "uppercase", letterSpacing: "2.5px", margin: "0 0 10px" }}>Testimonials</p>
              <h2 style={{ fontFamily: "var(--d)", fontSize: "clamp(24px, 3.5vw, 34px)", fontWeight: 400, margin: "0 0 32px", color: "#fff" }}>What our guests say</h2>
              <div style={{ position: "relative", minHeight: "180px" }}>
                {TESTIMONIALS.map((t, i) => (
                  <div key={i} style={{ position: i === ti ? "relative" : "absolute", top: 0, left: 0, right: 0, opacity: i === ti ? 1 : 0, transform: i === ti ? "none" : "translateY(10px)", transition: "all 0.5s ease", pointerEvents: i === ti ? "auto" : "none" }}>
                    <p style={{ fontFamily: "var(--d)", fontSize: "18px", fontWeight: 400, color: "rgba(255,255,255,0.85)", lineHeight: 1.6, fontStyle: "italic", margin: "0 0 20px" }}>"{t.text}"</p>
                    <p style={{ fontSize: "13px", fontWeight: 700, color: "var(--tc)", margin: "0 0 2px", fontFamily: "var(--b)" }}>{t.name}</p>
                    <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)", fontFamily: "var(--b)" }}>{t.type}</p>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: "8px", justifyContent: "center", marginTop: "20px" }}>
                {TESTIMONIALS.map((_, i) => <button key={i} onClick={() => setTi(i)} style={{ width: i === ti ? "22px" : "8px", height: "8px", borderRadius: "4px", border: "none", cursor: "pointer", background: i === ti ? "var(--tc)" : "rgba(255,255,255,0.2)", transition: "all 0.3s" }} />)}
              </div>
            </div>
          </section>

          {/* ABOUT */}
          <section id="about" style={{ padding: "70px 28px", background: "var(--cream)" }}>
            <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
              <p style={{ fontSize: "11px", fontWeight: 700, color: "var(--tc)", textTransform: "uppercase", letterSpacing: "2.5px", margin: "0 0 10px" }}>About Us</p>
              <h2 style={{ fontFamily: "var(--d)", fontSize: "clamp(24px, 3.5vw, 34px)", fontWeight: 400, margin: "0 0 24px", color: "var(--br)" }}>About Maraya Escapes</h2>
              <div style={{ background: "#fff", borderRadius: "18px", padding: "36px 32px", border: "1px solid #ebe0d3", textAlign: "left" }}>
                <p style={{ fontSize: "14.5px", color: "var(--mt)", lineHeight: 1.8, margin: "0 0 16px" }}>
                  Maraya Escapes is a boutique service that takes the stress out of group holidays. We know the best local spots, we've vetted every partner, and we personally make sure every trip is unforgettable.
                </p>
                <p style={{ fontSize: "14.5px", color: "var(--mt)", lineHeight: 1.8, margin: 0 }}>
                  We also run our personalised merch service: designs and custom cups, bags, t-shirts and more. It's the little details that make a trip special.
                </p>
              </div>
            </div>
          </section>

          {/* PARTNER */}
          <section style={{ padding: "50px 28px", background: "var(--bg)" }}>
            <div style={{ maxWidth: "900px", margin: "0 auto" }}>
              <div style={{ background: "var(--br)", borderRadius: "18px", padding: "40px 36px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px" }}>
                <div>
                  <p style={{ fontSize: "11px", fontWeight: 700, color: "var(--tc)", textTransform: "uppercase", letterSpacing: "1.5px", margin: "0 0 6px" }}>For Local Businesses</p>
                  <h3 style={{ fontFamily: "var(--d)", fontSize: "22px", fontWeight: 400, color: "#fff", margin: "0 0 6px" }}>Partner with Maraya Escapes</h3>
                  <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.45)", maxWidth: "380px", lineHeight: 1.6, margin: 0 }}>If you run an experience in Alicante province, we'd love to feature you and send groups your way.</p>
                </div>
                <a href={`mailto:${EMAIL}?subject=Partnership Enquiry`} style={{ padding: "14px 28px", background: "var(--tc)", color: "#fff", borderRadius: "28px", fontSize: "12px", fontWeight: 700, textDecoration: "none", fontFamily: "var(--b)", letterSpacing: "0.5px", textTransform: "uppercase" }}>Get in Touch</a>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ══════════════════════════════════
          TRIP BUILDER PAGE
         ══════════════════════════════════ */}
      {page === PAGE_BUILDER && (
        <div style={{ paddingTop: "68px" }}>
          {/* Header */}
          <div style={{ padding: "40px 28px 30px", background: "var(--bg)", textAlign: "center" }}>
            <button onClick={goHome} style={{
              background: "none", border: "none", cursor: "pointer", color: "var(--mt)",
              fontSize: "13px", fontWeight: 600, fontFamily: "var(--b)", marginBottom: "14px",
              display: "inline-flex", alignItems: "center", gap: "6px",
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
              Back to trip types
            </button>
            <h1 style={{ fontFamily: "var(--d)", fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 400, color: "var(--br)", margin: "0 0 8px" }}>
              Build Your {tripLabel}
            </h1>
            <p style={{ fontSize: "14px", color: "var(--mt)", margin: 0 }}>
              Select the activities you'd like and we'll build your bespoke itinerary.
            </p>
          </div>

          {/* Grid + Sidebar */}
          <div style={{ maxWidth: "1140px", margin: "0 auto", padding: "20px 28px 80px", display: "grid", gridTemplateColumns: "1fr 300px", gap: "28px", alignItems: "start" }}>
            {/* Activities */}
            <div>
              <p style={{ margin: "0 0 16px", fontSize: "13px", color: "var(--mt)", fontWeight: 500 }}>{activities.length} experiences available</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "16px" }}>
                {activities.map((a, i) => (
                  <ActivityCard key={a.id} a={a} idx={i} inCart={!!cart.find(c => c.id === a.id)} onToggle={() => toggleCart(a)} />
                ))}
              </div>
            </div>

            {/* Sidebar Cart */}
            <div style={{
              background: "#fff", borderRadius: "16px", padding: "22px",
              boxShadow: "0 1px 8px rgba(0,0,0,0.04)", border: "1px solid #ebe0d3",
              position: "sticky", top: "86px",
            }}>
              <h3 style={{ margin: "0 0 4px", fontSize: "19px", fontFamily: "var(--d)", fontWeight: 400, color: "var(--br)" }}>Your Itinerary</h3>
              <p style={{ margin: "0 0 16px", fontSize: "12px", color: "var(--mt)" }}>
                {cart.length === 0 ? "Add activities to get started" : `${cart.length} activit${cart.length === 1 ? "y" : "ies"} selected`}
              </p>

              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "28px 10px" }}>
                  <p style={{ fontSize: "13px", color: "var(--mt)", lineHeight: 1.5 }}>Browse activities and tap to add them to your trip.</p>
                </div>
              ) : (
                <>
                  {cart.map((item, i) => (
                    <div key={item.id} style={{
                      display: "flex", alignItems: "center", gap: "10px",
                      padding: "10px 0", borderBottom: i < cart.length - 1 ? "1px solid #f5ede4" : "none",
                    }}>
                      <img src={item.img} alt="" style={{ width: "42px", height: "42px", borderRadius: "8px", objectFit: "cover" }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "var(--br)", fontFamily: "var(--b)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.title}</p>
                      </div>
                      <button onClick={() => toggleCart(item)} style={{ background: "none", border: "none", color: "#ccc", cursor: "pointer", fontSize: "16px", padding: "4px" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                      </button>
                    </div>
                  ))}
                  <button onClick={() => setShowForm(true)} style={{
                    width: "100%", padding: "15px", marginTop: "18px", borderRadius: "28px",
                    border: "none", cursor: "pointer", fontSize: "13px", fontWeight: 700,
                    fontFamily: "var(--b)", letterSpacing: "0.5px", textTransform: "uppercase",
                    background: "var(--br)", color: "var(--sand)",
                    boxShadow: "0 4px 14px rgba(139,94,60,0.15)", transition: "transform 0.2s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.transform = "translateY(-1px)"}
                    onMouseLeave={e => e.currentTarget.style.transform = "none"}
                  >Submit Itinerary Request</button>
                  <p style={{ textAlign: "center", fontSize: "11px", color: "#c9b8a6", marginTop: "8px" }}>
                    We'll reply within 24 hours with full pricing.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ══════ FOOTER ══════ */}
      <footer style={{ background: "var(--br)", padding: "44px 28px 32px", textAlign: "center" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <img src="/MARAYAlogo.png" alt="Maraya Escapes" style={{ height: "100px", objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.6, marginBottom: "-20px" }} />
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.3)", margin: "0 0 4px" }}>Bespoke Costa Blanca holidays, crafted with care.</p>
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.2)", margin: "0 0 20px" }}>Alicante / Benidorm / Costa Blanca</p>
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", marginBottom: "20px" }}>
            {["About", "Contact", "Partner With Us", "Privacy", "Terms"].map(l => (
              <a key={l} href={l === "Contact" ? `mailto:${EMAIL}` : "#"} style={{ color: "rgba(255,255,255,0.3)", textDecoration: "none", fontSize: "12px", fontWeight: 500, transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "var(--tc)"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.3)"}
              >{l}</a>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "16px" }}>
            <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.15)" }}>2026 Maraya Escapes. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* ══════ SUBMIT FORM MODAL ══════ */}
      {showForm && (
        <div onClick={() => { if (!submitted && !submitting) setShowForm(false); }} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(107,72,48,0.5)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: "20px", maxWidth: "500px", width: "100%", maxHeight: "90vh", overflow: "auto", animation: "si 0.3s cubic-bezier(.22,1,.36,1)", boxShadow: "0 25px 60px rgba(107,72,48,0.25)" }}>
            {submitted ? (
              <div style={{ padding: "50px 36px", textAlign: "center" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "var(--tc)", margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h2 style={{ fontFamily: "var(--d)", fontSize: "26px", fontWeight: 400, margin: "0 0 10px", color: "var(--br)" }}>Request Sent</h2>
                <p style={{ color: "var(--mt)", fontSize: "14px", lineHeight: 1.6, margin: "0 0 24px" }}>
                  We'll craft your bespoke {tripLabel.toLowerCase()} itinerary and be in touch at <strong style={{ color: "var(--br)" }}>{form.email}</strong> within 24 hours.
                </p>
                <button type="button" onClick={() => { setShowForm(false); goHome(); }} style={{ padding: "14px 32px", borderRadius: "28px", border: "none", cursor: "pointer", background: "var(--br)", color: "var(--sand)", fontSize: "13px", fontWeight: 700, fontFamily: "var(--b)", letterSpacing: "0.5px", textTransform: "uppercase" }}>Back to Home</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ padding: "26px 28px 0" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <h2 style={{ fontFamily: "var(--d)", fontSize: "24px", fontWeight: 400, color: "var(--br)", margin: 0 }}>Submit Your Itinerary</h2>
                    <button type="button" onClick={() => setShowForm(false)} style={{ background: "var(--sand)", border: "none", width: "32px", height: "32px", borderRadius: "50%", cursor: "pointer", fontSize: "14px", color: "var(--mt)" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                  </div>
                  <p style={{ color: "var(--mt)", fontSize: "12px", margin: "4px 0 16px" }}>{tripLabel} / {cart.length} activities selected</p>
                </div>

                <div style={{ background: "var(--sand)", margin: "0 14px", borderRadius: "12px", padding: "12px 14px", display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {cart.map(c => (
                    <div key={c.id} style={{ display: "flex", alignItems: "center", gap: "6px", background: "#fff", borderRadius: "20px", padding: "3px 10px 3px 3px", border: "1px solid #ebe0d3" }}>
                      <img src={c.img} alt="" style={{ width: "22px", height: "22px", borderRadius: "50%", objectFit: "cover" }} />
                      <span style={{ fontSize: "11px", fontWeight: 600, color: "var(--br)" }}>{c.title}</span>
                    </div>
                  ))}
                </div>

                <div style={{ padding: "18px 28px 10px" }}>
                  {/* Add-ons Section */}
                  <div style={{ marginBottom: "16px" }}>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "var(--mt)", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "8px" }}>Add-Ons (Optional)</label>
                    {ADDONS.map(ex => (
                      <div key={ex.id} onClick={() => toggleAddon(ex.id)}
                        style={{
                          display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px",
                          borderRadius: "10px", cursor: "pointer", marginBottom: "6px",
                          background: addons.includes(ex.id) ? "#fdf5ee" : "#faf5f0",
                          border: addons.includes(ex.id) ? "1px solid var(--tc)" : "1px solid transparent",
                          transition: "all 0.2s",
                        }}>
                        <div style={{ flex: 1 }}>
                          <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "var(--br)" }}>{ex.label}</p>
                          <p style={{ margin: 0, fontSize: "11px", color: "var(--mt)", lineHeight: 1.4 }}>{ex.desc}</p>
                        </div>
                        <div style={{
                          width: "20px", height: "20px", borderRadius: "50%",
                          border: addons.includes(ex.id) ? "none" : "1.5px solid #ddd",
                          background: addons.includes(ex.id) ? "var(--tc)" : "#fff",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          color: "#fff", fontSize: "11px", fontWeight: 700, transition: "all 0.2s",
                        }}>{addons.includes(ex.id) ? <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg> : ""}</div>
                      </div>
                    ))}
                  </div>

                  {/* Form Fields */}
                  {[
                    { l: "Your Name", k: "name", t: "text", ph: "Full name" },
                    { l: "Email", k: "email", t: "email", ph: "you@email.com" },
                    { l: "Phone", k: "phone", t: "tel", ph: "+44 7700 000000" },
                    { l: "Preferred Dates", k: "dates", t: "text", ph: "e.g. 15-18 July 2026" },
                    { l: "Group Size", k: "groupSize", t: "text", ph: "e.g. 12" },
                  ].map(f => (
                    <div key={f.k} style={{ marginBottom: "12px" }}>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "var(--mt)", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "5px" }}>{f.l}</label>
                      <input type={f.t} placeholder={f.ph} value={form[f.k]} onChange={e => up(f.k, e.target.value)} required={f.k === "name" || f.k === "email"} style={inputStyle}
                        onFocus={e => e.target.style.borderColor = "var(--tc)"}
                        onBlur={e => e.target.style.borderColor = "#e0d8cf"} />
                    </div>
                  ))}
                  <div style={{ marginBottom: "18px" }}>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "var(--mt)", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "5px" }}>Additional Notes</label>
                    <textarea placeholder="Budget range, special requests, dietary needs, surprises..." value={form.notes} onChange={e => up("notes", e.target.value)} rows={3}
                      style={{ ...inputStyle, resize: "vertical" }}
                      onFocus={e => e.target.style.borderColor = "var(--tc)"}
                      onBlur={e => e.target.style.borderColor = "#e0d8cf"} />
                  </div>
                  <button type="submit" disabled={submitting} style={{
                    width: "100%", padding: "16px", borderRadius: "28px", border: "none",
                    cursor: submitting ? "not-allowed" : "pointer",
                    background: submitting ? "#ddd" : "var(--br)",
                    color: "var(--sand)", fontSize: "13px", fontWeight: 700,
                    fontFamily: "var(--b)", letterSpacing: "0.5px", textTransform: "uppercase",
                    boxShadow: submitting ? "none" : "0 4px 14px rgba(139,94,60,0.15)",
                  }}>{submitting ? "Sending..." : "Send My Request"}</button>
                  <p style={{ textAlign: "center", fontSize: "11px", color: "#c9b8a6", marginTop: "8px" }}>Free and no obligation. We reply within 24 hours.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ── FLOATING WHATSAPP ── */}
      <a href={WA} target="_blank" rel="noopener noreferrer" style={{
        position: "fixed", bottom: "24px", right: "24px", zIndex: 800,
        width: "54px", height: "54px", borderRadius: "50%",
        background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 4px 14px rgba(37,211,102,0.35)", textDecoration: "none",
        transition: "all 0.3s", animation: "fu 0.5s 1s both ease-out",
      }}
        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>
      <Analytics />
    </div>
  );
}
