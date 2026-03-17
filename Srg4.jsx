import { useState, useEffect, useRef, useCallback } from "react";

const SRGDetailing = () => {
  const [vt, setVt] = useState(null);
  const [pkg, setPkg] = useState(null);
  const [addons, setAddons] = useState([]);
  const [showBook, setShowBook] = useState(false);
  const [showPartner, setShowPartner] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);
  const [scrollY, setScrollY] = useState(0);
  const [vis, setVis] = useState({});
  const [bf, setBf] = useState({ name: "", phone: "", vehicle: "", date: "", time: "", notes: "" });
  const [pf, setPf] = useState({ name: "", handle: "", platform: "Instagram", followers: "", msg: "" });
  const [sliderPos, setSliderPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const sliderRef = useRef(null);
  const [menu, setMenu] = useState(false);
  const [errors, setErrors] = useState({});
  const [addonCat, setAddonCat] = useState("all");
  const [fontsOk, setFontsOk] = useState(false);
  const [extraVehicles, setExtraVehicles] = useState([]);
  const [showMembership, setShowMembership] = useState(false);

  const GoogleIcon = ({size=20}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>;
  const YelpIcon = ({size=20}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="#FF1A1A"><path d="M12.14 1C10.07 1 8.22 3.1 7.4 5.6l4.02 1.52a.47.47 0 0 0 .63-.35l.87-5.3A.47.47 0 0 0 12.14 1zM6.62 7.26 3.3 5.1a.47.47 0 0 0-.72.4l.1 3.88a.47.47 0 0 0 .67.4l3.22-1.66a.47.47 0 0 0 .05-.86zm-.4 3.56-3.5.75a.47.47 0 0 0-.32.7l2.07 3.2a.47.47 0 0 0 .78-.05l1.73-3.46a.47.47 0 0 0-.37-.68l-.39.04zm2.14 3.5-1.14 3.62a.47.47 0 0 0 .55.6l3.7-.87a.47.47 0 0 0 .22-.78l-2.56-2.75a.47.47 0 0 0-.77.18zm4.1.7 2.86 2.44a.47.47 0 0 0 .76-.24l.77-3.78a.47.47 0 0 0-.55-.55l-3.63 1.34a.47.47 0 0 0-.21.79z"/></svg>;
  const InstaIcon = ({size=20}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none"><defs><linearGradient id="ig" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stopColor="#feda75"/><stop offset="25%" stopColor="#fa7e1e"/><stop offset="50%" stopColor="#d62976"/><stop offset="75%" stopColor="#962fbf"/><stop offset="100%" stopColor="#4f5bd5"/></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="5" stroke="url(#ig)" strokeWidth="2"/><circle cx="12" cy="12" r="5" stroke="url(#ig)" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.5" fill="url(#ig)"/></svg>;
  const WAIcon = ({size=20,color="#25D366"}) => <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.58c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.19 5.06 4.47.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.78a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.73.98.99-3.63-.24-.37A9.82 9.82 0 0 1 2.2 12.05C2.2 6.62 6.62 2.2 12.05 2.2c2.62 0 5.08 1.02 6.93 2.88a9.72 9.72 0 0 1 2.87 6.93c-.01 5.44-4.43 9.87-9.87 9.87h-.01l.08-.1zM12.05 0C5.41 0 0 5.41 0 12.05c0 2.12.55 4.19 1.6 6.02L0 24l6.08-1.6A12 12 0 0 0 12.05 24C18.69 24 24.1 18.59 24.1 11.95 24.1 5.31 18.69 0 12.05 0z"/></svg>;
  const PhoneIcon = ({size=20,color="#fff"}) => <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/></svg>;

  useEffect(() => {
    const l = document.createElement("link");
    l.href = "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Syne:wght@400;500;600;700;800&display=swap";
    l.rel = "stylesheet";
    document.head.appendChild(l);
    l.onload = () => setFontsOk(true);
    const fallback = setTimeout(() => setFontsOk(true), 2000);
    return () => { clearTimeout(fallback); try { document.head.removeChild(l); } catch(e) {} };
  }, []);

  useEffect(() => {
    if (window.location.hash === "#membership") setShowMembership(true);
    const onHash = () => { if (window.location.hash === "#membership") setShowMembership(true); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    let obs;
    const t = setTimeout(() => {
      const els = document.querySelectorAll("[data-a]");
      try {
        obs = new IntersectionObserver((entries) => {
          entries.forEach(e => { if (e.isIntersecting && e.target.id) setVis(p => ({...p, [e.target.id]: true})); });
        }, { threshold: 0.05, rootMargin: "100px" });
        els.forEach(el => obs.observe(el));
        setTimeout(() => { const ids = {}; els.forEach(el => { if(el.id) ids[el.id]=true; }); setVis(p => ({...p,...ids})); }, 1500);
      } catch(e) { const ids = {}; els.forEach(el => { if(el.id) ids[el.id]=true; }); setVis(ids); }
    }, 200);
    return () => { clearTimeout(t); if (obs) obs.disconnect(); };
  }, []);

  const PKGS = [
    { id: "express", name: "Express Detail", tag: "Quick & Quality Refresh", time: "1.5–2 hrs", p: { sedan: 220, suv: 240, large: 260 }, pop: false,
      inc: ["Full exterior hand wash (pH-neutral soap)", "Wheel & tire cleaning + dressing", "Complete interior vacuum (seats, carpets, trunk)", "All windows cleaned inside & out", "Door jambs wiped down", "Dashboard & console wipe", "Basic paint sealant (30-day protection)", "Air freshener"] },
    { id: "full", name: "Full Detail", tag: "Complete Inside & Out", time: "3–4 hrs", p: { sedan: 360, suv: 380, large: 400 }, pop: true,
      inc: ["Everything in Express Detail, plus:", "Clay bar decontamination of all paint", "Iron fallout remover treatment", "Full interior deep clean — all surfaces & vents", "Leather / vinyl conditioning", "Paint sealant (6–9 month protection)", "Trim & tire dressing with UV protection", "Exterior trim restored"] },
    { id: "premium", name: "Premium Enhancement", tag: "Show-Ready Finish", time: "5–7 hrs", p: { sedan: 700, suv: 780, large: 850 }, pop: false,
      inc: ["Everything in Full Detail, plus:", "1-step machine paint enhancement polish", "Removes light swirls, scratches & oxidation", "Ceramic sealant (9–12 month protection)", "Engine bay full detail & dressing", "Trim restoration — faded trim back to black", "Interior deep extraction if needed"] },
    { id: "ceramic", name: "Ceramic Coating", tag: "Ultimate Protection", time: "1–2 days", p: { sedan: 1200, suv: 1400, large: 1600 }, pop: false,
      inc: ["Full decontamination wash (iron, clay, tar)", "1–2 step professional paint correction", "Professional ceramic coating (2–5 yr protection)", "Ceramic coating on trim & glass", "Hydrophobic finish — water beads off", "UV & chemical protection for paint longevity", "Makes future washing easier", "Written care instructions & maintenance tips"] },
  ];

  const ADDONS = [
    { id: "pet", n: "Pet Hair Removal", p: {sedan:80,suv:110,large:140}, c: "interior" },
    { id: "stain", n: "Deep Stain Removal", p: {sedan:60,suv:80,large:100}, c: "interior" },
    { id: "shampoo", n: "Seat Shampoo / Extraction", p: {sedan:80,suv:110,large:140}, c: "interior" },
    { id: "ozone", n: "Interior Ozone Treatment", p: {sedan:80,suv:115,large:150}, c: "interior" },
    { id: "engine", n: "Engine Bay Detail", p: {sedan:80,suv:110,large:140}, c: "exterior" },
    { id: "iron", n: "Iron Remover", p: {sedan:60,suv:80,large:100}, c: "exterior" },
    { id: "clay", n: "Clay Bar Treatment", p: {sedan:80,suv:100,large:120}, c: "exterior" },
    { id: "bug", n: "Bug & Tar Removal", p: {sedan:60,suv:80,large:100}, c: "exterior" },
    { id: "trim", n: "Trim Restoration", p: {sedan:80,suv:130,large:180}, c: "exterior" },
    { id: "headlight", n: "Headlight Restoration", p: {sedan:120,suv:160,large:200}, c: "exterior" },
    { id: "wheel", n: "Wheel Deep Clean", p: {sedan:80,suv:110,large:140}, c: "exterior" },
    { id: "glass", n: "Glass Water Spot Removal", p: {sedan:80,suv:110,large:140}, c: "exterior" },
    { id: "polish1", n: "1-Step Paint Enhancement", p: {sedan:250,suv:325,large:400}, c: "paint" },
    { id: "polish2", n: "2-Step Paint Correction", p: {sedan:700,suv:900,large:1100}, c: "paint" },
    { id: "ceramicup", n: "Ceramic Sealant Upgrade", p: {sedan:180,suv:240,large:300}, c: "protection" },
    { id: "wheelc", n: "Wheel Ceramic Coating", p: {sedan:180,suv:240,large:300}, c: "protection" },
    { id: "glassc", n: "Glass Ceramic Coating", p: {sedan:100,suv:150,large:200}, c: "protection" },
    { id: "trimc", n: "Trim Ceramic Coating", p: {sedan:180,suv:240,large:300}, c: "protection" },
  ];

  const FAQS = [
    { q: "Do I need to provide water or electricity?", a: "No! We arrive fully equipped with our own water supply, power, and all professional-grade products. You don't need to provide anything — just your car and your keys." },
    { q: "What areas do you serve?", a: "We serve all of Orange County — from Anaheim to San Clemente, Huntington Beach to Yorba Linda, and everywhere in between. If you're in OC, we'll come to you." },
    { q: "How long does a detail take?", a: "Express: 1.5–2 hrs · Full Detail: 3–4 hrs · Premium Enhancement: 5–7 hrs · Ceramic Coating: 1–2 days depending on vehicle size and condition. We'll give you an accurate time estimate at booking." },
    { q: "How far in advance should I book?", a: "We recommend booking 2–3 days ahead. Weekends fill up fast, so the earlier the better. Same-week bookings are often available on weekdays." },
    { q: "What if it rains on my detail day?", a: "We'll reschedule for free, no questions asked. If rain is forecasted, we'll reach out the day before to offer a new date. Your deposit stays valid." },
    { q: "What products do you use? Are they safe for my paint?", a: "We use only premium, pH-neutral, paint-safe products from trusted professional brands. Everything is safe for clear coats, ceramic coatings, PPF, vinyl wraps, and all paint types — including matte finishes." },
    { q: "Do you have insurance? What if something gets damaged?", a: "Yes, we are fully licensed and insured. In the unlikely event of any damage, we take full responsibility and will make it right." },
    { q: "How do I know which package is right for my car?", a: "Express is perfect for a quick refresh or regular maintenance. Full Detail is our most popular — ideal for a complete reset every 3–6 months. Premium is for cars that need paint correction and extra love. Ceramic Coating is a long-term investment for serious protection. Not sure? Send us a photo of your car on WhatsApp and we'll recommend the best option." },
    { q: "Why is professional detailing better than a car wash?", a: "A car wash uses harsh chemicals, recycled water, and spinning brushes that scratch your paint over time. Professional detailing is done by hand with premium products, corrects existing damage, and applies real protection that lasts months — not days." },
    { q: "What's your cancellation policy?", a: "Free cancellation 24+ hours before your appointment. Within 24 hours the deposit is non-refundable. One free reschedule with 24+ hours notice." },
    { q: "Is my deposit refundable?", a: "Yes — cancel 24+ hours before for a full refund. Within 24 hours it's non-refundable. The deposit is deducted from your total, so you only pay the balance on detail day." },
    { q: "What payment methods do you accept?", a: "All major credit/debit cards, Apple Pay, Google Pay, Cash, Venmo, and Zelle. A 25% deposit is required at booking, balance due upon completion." },
    { q: "Can you come to my apartment or office?", a: "Absolutely. We work at homes, apartments, offices, gated communities, and parking structures. Just let us know any access details or gate codes when booking." },
    { q: "Do you work on weekends?", a: "Yes! We detail 7 days a week. Weekend slots are our busiest, so we recommend booking early in the week to secure your preferred time." },
    { q: "I'm selling my car — which package do you recommend?", a: "Full Detail or Premium Enhancement. A professionally detailed car can increase your resale value by $500–$1,500+. Buyers notice the difference immediately. We can also focus on specific areas that matter most for a sale." },
    { q: "My car has pet hair everywhere — can you handle that?", a: "Absolutely. Pet hair removal is one of our most popular add-ons. We use specialized tools and techniques to get every last hair out of seats, carpets, and hard-to-reach areas. Add it to any package." },
    { q: "How long will the ceramic coating last?", a: "Our professional ceramic coating lasts 2–5 years depending on maintenance and driving conditions. It protects against UV damage, bird droppings, tree sap, water spots, and makes washing much easier. We provide care instructions to maximize longevity." },
    { q: "Do you detail boats, RVs, or motorcycles?", a: "We primarily focus on cars, SUVs, and trucks. For boats, RVs, or motorcycles, reach out on WhatsApp — we can often accommodate special requests depending on size and location." },
    { q: "Do you offer recurring service or maintenance plans?", a: "Yes! We recommend detailing every 3–4 months to maintain your vehicle's appearance and protection. Repeat clients enjoy priority booking and loyalty pricing. Ask us about setting up a recurring schedule." },
    { q: "Can I stay in my car or home during the detail?", a: "Of course. Most clients go about their day — work from home, run errands, or relax inside. We just need the keys and access to the vehicle. We'll text you when we're done with a full photo walkthrough." },
    { q: "What if my car is heavily soiled?", a: "Our prices are based on vehicles in normal condition. If your vehicle hasn't been cleaned in 6+ months, has excessive dirt, mud, pet contamination, or biohazard conditions — a surcharge of $60–$100 may apply depending on vehicle size. We always assess on arrival and confirm with you before starting any additional work." },
    { q: "I have multiple vehicles — do you offer a discount?", a: "Yes! Our Fleet Day discount saves you money when you book 2–4 vehicles in one visit. The 2nd vehicle saves $25–$40, the 3rd saves $35–$60 depending on the package. Build your order in our calculator above and see your savings instantly." },
  ];

  const AREAS = ["Anaheim","Irvine","Huntington Beach","Newport Beach","Costa Mesa","Fullerton","Orange","Tustin","Lake Forest","Mission Viejo","Laguna Beach","Laguna Niguel","Dana Point","San Clemente","Yorba Linda","Brea","Placentia","Cypress","Garden Grove","Westminster","Fountain Valley","Rancho Santa Margarita","Aliso Viejo","San Juan Capistrano"];

  const gp = (p, vtOverride) => p?.p?.[vtOverride || vt] || p?.p?.sedan || 0;
  const gap = (a) => a?.p?.[vt] || a?.p?.sedan || 0;

  const FLEET_DISC = {
    express: [0, 25, 35, 35],
    full: [0, 35, 50, 50],
    premium: [0, 40, 60, 0],
    ceramic: [0, 0, 0, 0],
  };
  const getFleetDisc = (pkgId, idx) => (FLEET_DISC[pkgId] || [0,0,0,0])[idx] || 0;

  const extraPrice = (ev, idx) => {
    const p = PKGS.find(x=>x.id===ev.pkg);
    if (!p) return 0;
    const base = gp(p, ev.vt);
    const disc = getFleetDisc(ev.pkg, idx);
    return base - disc;
  };

  const total = () => {
    if (!pkg) return 0;
    const p = PKGS.find(x=>x.id===pkg);
    const v1 = gp(p) + addons.reduce((s,id) => s + (gap(ADDONS.find(a=>a.id===id)) || 0), 0);
    const extra = extraVehicles.reduce((s,ev,i) => s + extraPrice(ev, i+1), 0);
    return v1 + extra;
  };
  const fleetSavings = () => extraVehicles.reduce((s,ev,i) => s + getFleetDisc(ev.pkg, i+1), 0);
  const dep = () => Math.round(total() * 0.25);

  const estHours = () => {
    const hrs = {express:1.75, full:3.5, premium:6, ceramic:12};
    let h = hrs[pkg] || 0;
    extraVehicles.forEach(ev => { h += (hrs[ev.pkg] || 0); });
    return h;
  };

  const canAddPkg = (pkgId) => {
    if (pkgId === "ceramic") return false;
    if (pkgId === "premium") {
      let count = (pkg === "premium" ? 1 : 0) + extraVehicles.filter(ev=>ev.pkg==="premium").length;
      if (count >= 2) return false;
      if (pkg === "ceramic") return false;
    }
    if (pkg === "ceramic" && pkgId === "premium") return false;
    return true;
  };

  const addExtraVehicle = () => {
    if (extraVehicles.length >= 3) return;
    setExtraVehicles([...extraVehicles, {vt:"sedan", pkg:"express"}]);
    setTimeout(() => document.getElementById(`ev-${extraVehicles.length}`)?.scrollIntoView({behavior:"smooth",block:"center"}), 200);
  };
  const removeExtra = (i) => setExtraVehicles(extraVehicles.filter((_,j)=>j!==i));
  const updateExtra = (i, field, val) => { const n=[...extraVehicles]; n[i]={...n[i],[field]:val}; setExtraVehicles(n); };
  const go = useCallback((id) => { setMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }, []);
  const goCenter = useCallback((id, delay=150) => { setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" }), delay); }, []);

  const handleSlider = useCallback((e) => {
    if (!sliderRef.current) return;
    const r = sliderRef.current.getBoundingClientRect();
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    setSliderPos(Math.max(5, Math.min(95, ((x-r.left)/r.width)*100)));
  }, []);

  const validate = () => {
    const e = {};
    if (!bf.name.trim()) e.name=true;
    if (!bf.phone.trim()) e.phone=true;
    if (!bf.vehicle.trim()) e.vehicle=true;
    if (!pkg) e.pkg=true;
    if (!vt) e.vt=true;
    setErrors(e);
    return !Object.keys(e).length;
  };

  const waUrl = () => {
    const p = PKGS.find(x=>x.id===pkg);
    const v = vt==="large"?"Large SUV":vt==="suv"?"SUV":"Sedan";
    const an = addons.map(id=>ADDONS.find(a=>a.id===id)?.n).filter(Boolean).join(", ");
    const l = [`Hi! I'd like to book:`,``];
    if (extraVehicles.length > 0) l.push(`🚗 FLEET DAY BOOKING`,``);
    l.push(`Name: ${bf.name}`,`Phone: ${bf.phone}`);
    l.push(``,`Vehicle 1: ${bf.vehicle} (${v})`);
    if(p) l.push(`Package: ${p.name} — $${gp(p)}`);
    if(an) l.push(`Add-ons: ${an}`);
    extraVehicles.forEach((ev,i) => {
      const ep = PKGS.find(x=>x.id===ev.pkg);
      const evl = ev.vt==="large"?"Large SUV":ev.vt==="suv"?"SUV":"Sedan";
      const disc = getFleetDisc(ev.pkg, i+1);
      l.push(``,`Vehicle ${i+2}: ${evl}`);
      if(ep) l.push(`Package: ${ep.name} — $${extraPrice(ev,i+1)}${disc?` (Fleet Day −$${disc})`:""}`);
    });
    const fs = fleetSavings();
    l.push(``);
    if(fs > 0) l.push(`Fleet Day Savings: −$${fs}`);
    if(pkg) { l.push(`Total: $${total()}`); l.push(`Deposit (25%): $${dep()}`); }
    if(bf.date) l.push(`Date: ${bf.date}`);
    if(bf.time) l.push(`Time: ${bf.time}`);
    if(bf.notes?.trim()) l.push(`Notes: ${bf.notes}`);
    return `https://wa.me/16576875892?text=${encodeURIComponent(l.join("\n"))}`;
  };

  const partnerUrl = () => {
    const l = [`Hi! Partnership inquiry:`,``,`Name: ${pf.name}`,`${pf.platform}: ${pf.handle}`,`Followers: ${pf.followers}`,`Message: ${pf.msg}`];
    return `https://wa.me/16576875892?text=${encodeURIComponent(l.join("\n"))}`;
  };

  const refUrl = "https://wa.me/?text="+encodeURIComponent("Check out SRG Detailing — premium mobile auto detailing in Orange County! Book here: https://wa.me/16576875892");
  const fAddons = addonCat==="all" ? ADDONS : ADDONS.filter(a=>a.c===addonCat);
  const today = new Date().toISOString().split("T")[0];
  const sc = (id) => `anim ${vis[id]?"vis":""}`;
  const curPkg = PKGS.find(x=>x.id===pkg);
  const vLabel = vt==="large"?"Large SUV/Truck":vt==="suv"?"SUV":"Sedan";

  return (
    <div style={{ background:"#050505", color:"#E8E8E8", fontFamily: fontsOk?"'Outfit',sans-serif":"system-ui,sans-serif", minHeight:"100vh", overflowX:"hidden" }}>
      <style>{`
        *{margin:0;padding:0;box-sizing:border-box}
        html{scroll-behavior:smooth;-webkit-tap-highlight-color:transparent}
        :root{--a:#00D4AA;--a2:#00B4D8;--bg:#050505;--bg2:#0A0A0A;--bg3:#111;--gl:rgba(255,255,255,.04);--gb:rgba(255,255,255,.08);--t:#E8E8E8;--td:#888;--gw:0 0 40px rgba(0,212,170,.15);--red:#ff4757}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes su{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
        @keyframes gp{0%,100%{box-shadow:0 0 20px rgba(0,212,170,.2)}50%{box-shadow:0 0 40px rgba(0,212,170,.4)}}
        @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
        .anim{opacity:0;transform:translateY(30px);transition:opacity .7s,transform .7s}
        .vis{opacity:1;transform:translateY(0)}
        .gc{background:var(--gl);border:1px solid var(--gb);backdrop-filter:blur(20px);border-radius:16px;transition:all .3s}
        .gc:hover{border-color:rgba(0,212,170,.3);box-shadow:var(--gw);transform:translateY(-2px)}
        .bp{background:linear-gradient(135deg,var(--a),var(--a2));color:#050505;border:none;padding:16px 36px;border-radius:50px;font-family:inherit;font-weight:700;font-size:16px;cursor:pointer;transition:all .3s;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;touch-action:manipulation;line-height:1.2}
        .bp:hover{transform:scale(1.03);box-shadow:0 0 30px rgba(0,212,170,.4)}
        .bp:active{transform:scale(.97)}
        .bs{background:transparent;color:var(--a);border:2px solid var(--a);padding:14px 34px;border-radius:50px;font-family:inherit;font-weight:600;font-size:16px;cursor:pointer;transition:all .3s;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;touch-action:manipulation;line-height:1.2}
        .bs:hover{background:rgba(0,212,170,.1);transform:scale(1.03)}
        .st{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(28px,5vw,48px);background:linear-gradient(135deg,#FFF,#AAA);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:16px}
        .at{background:linear-gradient(135deg,var(--a),var(--a2));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        input,textarea,select{width:100%;padding:14px 18px;background:var(--bg3);border:1px solid var(--gb);border-radius:12px;color:var(--t);font-family:inherit;font-size:16px;outline:none;transition:border-color .3s}
        select{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23888' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 16px center;-webkit-appearance:none;appearance:none;padding-right:40px}
        input:focus,textarea:focus,select:focus{border-color:var(--a)}
        input::placeholder,textarea::placeholder{color:#555}
        .fe{border-color:var(--red)!important;animation:shake .4s}
        .nl{color:var(--td);text-decoration:none;font-size:14px;font-weight:500;transition:color .3s;cursor:pointer;padding:4px 0}
        .nl:hover{color:var(--a)}
        .vb{padding:16px 24px;border-radius:14px;border:2px solid var(--gb);background:var(--gl);color:var(--t);cursor:pointer;font-family:inherit;font-weight:600;font-size:16px;transition:all .3s;text-align:center;min-width:100px;flex:1;touch-action:manipulation}
        .vb.on{border-color:var(--a);background:rgba(0,212,170,.1);box-shadow:0 0 20px rgba(0,212,170,.2)}
        .ac{padding:14px 18px;border-radius:12px;border:1px solid var(--gb);background:var(--gl);color:var(--t);cursor:pointer;font-family:inherit;font-size:14px;transition:all .3s;display:flex;justify-content:space-between;align-items:center;gap:12px;touch-action:manipulation;user-select:none}
        .ac.on{border-color:var(--a);background:rgba(0,212,170,.08)}
        .fi{border-bottom:1px solid rgba(255,255,255,.06);cursor:pointer;user-select:none}
        .mo{position:fixed;inset:0;background:rgba(0,0,0,.85);backdrop-filter:blur(12px);z-index:1000;display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn .3s;overflow-y:auto}
        .mc{background:#0A0A0A;border:1px solid var(--gb);border-radius:20px;padding:28px;max-width:480px;width:100%;max-height:85vh;overflow-y:auto;margin:auto}
        .sticky{position:fixed;bottom:0;left:0;right:0;z-index:999;background:rgba(5,5,5,.97);backdrop-filter:blur(20px);padding:12px 20px;display:flex;gap:10px;justify-content:center;align-items:center;border-top:1px solid var(--gb)}
        .pop{position:absolute;top:-1px;right:20px;background:linear-gradient(135deg,var(--a),var(--a2));color:#050505;padding:6px 16px;border-radius:0 0 10px 10px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px}
        .ct{padding:8px 18px;border-radius:50px;border:1px solid var(--gb);background:var(--gl);color:var(--td);cursor:pointer;font-family:inherit;font-size:13px;font-weight:500;transition:all .3s;white-space:nowrap;touch-action:manipulation}
        .ct.on{border-color:var(--a);color:var(--a);background:rgba(0,212,170,.1)}
        @media(max-width:768px){.hm{display:none!important}.sm{display:flex!important}.sticky{padding:10px 16px;gap:8px}}
        @media(min-width:769px){.sm{display:none!important}}
      `}</style>

      {/* NAV */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:998,background:scrollY>50?"rgba(5,5,5,.95)":"transparent",backdropFilter:scrollY>50?"blur(20px)":"none",borderBottom:scrollY>50?"1px solid rgba(255,255,255,.06)":"none",transition:"all .3s",padding:"14px 24px"}}>
        <div style={{maxWidth:1200,margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div role="button" tabIndex={0} style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:22,cursor:"pointer"}} onClick={()=>go("hero")}>
            <span style={{color:"#fff"}}>SRG</span> <span className="at">DETAILING</span>
          </div>
          <div className="hm" style={{display:"flex",gap:28,alignItems:"center"}}>
            {[["Estimate","estimate"],["Gallery","gallery"],["Review Us","reviews"],["FAQ","faq"],["Book","booking"]].map(([l,id])=>(
              <span key={id} className="nl" role="button" tabIndex={0} onClick={()=>go(id)}>{l}</span>
            ))}
            <button className="bp" style={{padding:"10px 24px",fontSize:14}} onClick={()=>go("estimate")}>Get Estimate</button>
          </div>
          <button onClick={()=>setMenu(!menu)} className="sm" style={{background:"none",border:"none",color:"#fff",fontSize:28,cursor:"pointer",padding:8,alignItems:"center",justifyContent:"center"}}>
            {menu?"✕":"☰"}
          </button>
        </div>
        {menu && (
          <div style={{padding:"20px 0",display:"flex",flexDirection:"column",gap:4,animation:"fadeIn .3s"}}>
            {[["Estimate","estimate"],["Gallery","gallery"],["Review Us","reviews"],["FAQ","faq"],["Book Now","booking"]].map(([l,id])=>(
              <span key={id} className="nl" role="button" tabIndex={0} style={{fontSize:18,padding:"12px 0",display:"block"}} onClick={()=>go(id)}>{l}</span>
            ))}
          </div>
        )}
      </nav>

      {/* 1. HERO + MINI CALC */}
      <section id="hero" style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",padding:"100px 24px 60px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 30%,rgba(0,212,170,.08) 0%,transparent 60%),radial-gradient(ellipse at 80% 70%,rgba(0,180,216,.05) 0%,transparent 50%)"}}/>
        <div style={{position:"relative",zIndex:1,maxWidth:860,width:"100%"}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(0,212,170,.1)",border:"1px solid rgba(0,212,170,.2)",borderRadius:50,padding:"8px 20px",marginBottom:24,fontSize:14,fontWeight:500,color:"var(--a)"}}>
            <span style={{fontSize:10,animation:"pulse 2s infinite"}}>●</span> Mobile Detailing · All of Orange County
          </div>
          <h1 style={{fontFamily:"'Syne',sans-serif",fontWeight:900,fontSize:"clamp(32px,7vw,64px)",lineHeight:1.05,marginBottom:16,color:"#fff"}}>
            Premium Detail.<br/><span className="at">Delivered to You.</span>
          </h1>
          <p style={{fontSize:"clamp(15px,2.2vw,18px)",color:"var(--td)",maxWidth:520,margin:"0 auto 28px",lineHeight:1.7,fontWeight:300}}>
            We bring everything — no water or power needed. Get your price in seconds.
          </p>

          {/* Mini Calculator */}
          <div className="gc" style={{maxWidth:560,margin:"0 auto 20px",padding:"24px 20px",border:"1px solid rgba(0,212,170,.15)"}}>
            <div style={{fontSize:12,color:"var(--td)",marginBottom:14,fontWeight:600,textTransform:"uppercase",letterSpacing:1}}>Instant Price Check</div>
            <div style={{display:"flex",gap:8,justifyContent:"center",marginBottom:14,flexWrap:"wrap"}}>
              {[["sedan","🚗","Sedan"],["suv","🚙","SUV"],["large","🛻","Large SUV"]].map(([id,icon,label])=>(
                <button key={id} className={`vb ${vt===id?"on":""}`} style={{padding:"10px 16px",fontSize:14,minWidth:80}} onClick={()=>setVt(id)}>
                  <span style={{fontSize:20}}>{icon}</span><br/>{label}
                </button>
              ))}
            </div>
            {vt && (
              <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8,animation:"su .4s"}}>
                {PKGS.map(p=>(
                  <div key={p.id} role="button" tabIndex={0} onClick={()=>{setPkg(p.id);setAddons([]);setExtraVehicles([]);}}
                    style={{padding:"12px 10px",borderRadius:12,cursor:"pointer",transition:"all .2s",border:pkg===p.id?"1px solid var(--a)":"1px solid var(--gb)",background:pkg===p.id?"rgba(0,212,170,.08)":"var(--gl)"}}>
                    <div style={{fontSize:13,color:"#fff",fontWeight:600}}>{p.name}</div>
                    <div style={{fontSize:22,fontWeight:800,color:"var(--a)",marginTop:2}}>${gp(p)}</div>
                    <div style={{fontSize:11,color:"var(--td)"}}>{p.time}</div>
                  </div>
                ))}
              </div>
            )}
            {vt && pkg && <button className="bp" style={{width:"100%",marginTop:14,fontSize:16,padding:"14px"}} onClick={()=>goCenter("calc-step3",250)}>Customize & Book — ${total()} →</button>}
            {!vt && <div style={{fontSize:13,color:"#555",marginTop:4}}>↑ Select your vehicle to see prices</div>}
          </div>

          <a href="tel:+16576875892" style={{color:"var(--td)",textDecoration:"none",fontSize:14,fontWeight:500}}>
            Rather talk? <span style={{color:"var(--a)"}}>Call (657) 687-5892</span>
          </a>

          {/* Review + Trust Badges */}
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:16,flexWrap:"wrap",marginTop:24,padding:"16px 0",borderTop:"1px solid rgba(255,255,255,.04)"}}>
            <a href="https://maps.app.goo.gl/D4bR4fPfuMhGbnmHA?g_st=ic" target="_blank" rel="noopener noreferrer"
              style={{display:"flex",alignItems:"center",gap:8,textDecoration:"none",padding:"8px 16px",borderRadius:12,background:"var(--gl)",border:"1px solid var(--gb)"}}>
              <span style={{display:"flex",alignItems:"center"}}><GoogleIcon size={20}/></span>
              <div style={{textAlign:"left"}}><span style={{fontWeight:700,color:"#fff",fontSize:14}}>Google</span><div style={{fontSize:11,color:"var(--td)"}}>Find Us</div></div>
            </a>
            <a href="https://yelp.to/e2WPS4lYc1" target="_blank" rel="noopener noreferrer"
              style={{display:"flex",alignItems:"center",gap:8,textDecoration:"none",padding:"8px 16px",borderRadius:12,background:"var(--gl)",border:"1px solid var(--gb)"}}>
              <span style={{display:"flex",alignItems:"center"}}><YelpIcon size={20}/></span>
              <div style={{textAlign:"left"}}><span style={{fontWeight:700,color:"#fff",fontSize:14}}>Yelp</span><div style={{fontSize:11,color:"var(--td)"}}>Find Us</div></div>
            </a>
            {[["🛡️","Licensed & Insured"],["🚐","We Bring Everything"],["💳","No Hidden Fees"],["↩️","Free Cancel 24h+"]].map(([i,t])=>(
              <div key={t} style={{display:"flex",alignItems:"center",gap:5,fontSize:12,color:"var(--td)",fontWeight:500}}><span style={{fontSize:15}}>{i}</span>{t}</div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS */}
      <section id="how" data-a className={sc("how")} style={{padding:"60px 24px",maxWidth:1200,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:48}}><h2 className="st">How It Works</h2><p style={{color:"var(--td)",fontSize:18}}>Three simple steps to a spotless car</p></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:24}}>
          {[{s:"01",i:"📱",t:"Book Online",d:"Get an instant estimate and book in under 2 minutes. Choose your package, pick a date, done."},
            {s:"02",i:"🚐",t:"We Come to You",d:"Our fully-equipped mobile unit arrives. No water or power needed from you."},
            {s:"03",i:"✨",t:"Enjoy the Shine",d:"Sit back while we transform your vehicle. Drive away looking brand new."}
          ].map(x=>(
            <div key={x.s} className="gc" style={{padding:28,textAlign:"center"}}>
              <div style={{fontSize:44,marginBottom:12}}>{x.i}</div>
              <div style={{fontSize:12,fontWeight:700,color:"var(--a)",letterSpacing:2,marginBottom:8}}>STEP {x.s}</div>
              <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:20,color:"#fff",marginBottom:10}}>{x.t}</h3>
              <p style={{color:"var(--td)",lineHeight:1.6,fontSize:14}}>{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ESTIMATE CALCULATOR (with built-in What's Included) */}
      <section id="estimate" data-a className={sc("estimate")} style={{padding:"60px 24px",maxWidth:900,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:48}}><h2 className="st">Build Your Detail</h2><p style={{color:"var(--td)",fontSize:18}}>Select, customize, book — all in one place</p></div>

        {/* Step 1 */}
        <div style={{marginBottom:36}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
            <div style={{background:vt?"linear-gradient(135deg,var(--a),var(--a2))":"var(--bg3)",color:vt?"#050505":"var(--td)",width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:14,transition:"all .3s"}}>{vt?"✓":"1"}</div>
            <span style={{fontWeight:600,fontSize:18,color:"#fff"}}>Select Your Vehicle</span>
          </div>
          <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
            {[["sedan","🚗","Sedan"],["suv","🚙","SUV"],["large","🛻","Large SUV / Truck"]].map(([id,icon,label])=>(
              <button key={id} className={`vb ${vt===id?"on":""}`} onClick={()=>{setVt(id);goCenter("calc-step2");}}>
                <div style={{fontSize:28,marginBottom:4}}>{icon}</div>{label}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2 — Package + What's Included */}
        {vt && (
          <div id="calc-step2" style={{marginBottom:36,animation:"su .5s"}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
              <div style={{background:pkg?"linear-gradient(135deg,var(--a),var(--a2))":"var(--bg3)",color:pkg?"#050505":"var(--td)",width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:14,transition:"all .3s"}}>{pkg?"✓":"2"}</div>
              <span style={{fontWeight:600,fontSize:18,color:"#fff"}}>Choose a Package</span>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:14}}>
              {PKGS.map(p=>(
                <div key={p.id} className="gc" role="button" tabIndex={0} onClick={()=>{setPkg(p.id);setAddons([]);setExtraVehicles([]);goCenter("calc-included");}}
                  style={{padding:20,cursor:"pointer",position:"relative",borderColor:pkg===p.id?"var(--a)":undefined,background:pkg===p.id?"rgba(0,212,170,.06)":undefined}}>
                  {p.pop && <div className="pop">Most Popular</div>}
                  <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:16,color:"#fff",marginBottom:4}}>{p.name}</div>
                  <div style={{fontSize:13,color:"var(--td)",marginBottom:10}}>{p.tag}</div>
                  <div style={{fontSize:28,fontWeight:800,color:"var(--a)",marginBottom:4}}>${gp(p)}</div>
                  <div style={{fontSize:12,color:"var(--td)"}}>⏱ {p.time}</div>
                </div>
              ))}
            </div>

            {/* What's Included — shows for selected package */}
            {pkg && curPkg && (
              <div id="calc-included" className="gc" style={{marginTop:16,padding:"20px",border:"1px solid rgba(0,212,170,.15)",background:"rgba(0,212,170,.02)",animation:"su .4s"}}>
                <div style={{fontSize:13,fontWeight:600,color:"var(--a)",marginBottom:12,textTransform:"uppercase",letterSpacing:1}}>What's included in {curPkg.name}:</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:6}}>
                  {curPkg.inc.map((item,i)=>(
                    <div key={i} style={{display:"flex",gap:8,fontSize:14,color:item.startsWith("Everything")?"var(--a)":"var(--td)",fontWeight:item.startsWith("Everything")?600:400}}>
                      <span style={{color:"var(--a)",flexShrink:0}}>{item.startsWith("Everything")?"↑":"✓"}</span>{item}
                    </div>
                  ))}
                </div>
                <button className="bp" style={{marginTop:16,width:"100%",fontSize:15,padding:"12px"}} onClick={()=>goCenter("calc-step3")}>
                  Continue — Add Extras →
                </button>
              </div>
            )}
          </div>
        )}

        {/* Step 3 — Add-ons */}
        {pkg && (
          <div id="calc-step3" style={{marginBottom:36,animation:"su .5s"}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
              <div style={{background:"var(--bg3)",color:"var(--td)",width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:14}}>3</div>
              <span style={{fontWeight:600,fontSize:18,color:"#fff"}}>Add Extras <span style={{color:"var(--td)",fontWeight:400,fontSize:14}}>(Optional)</span></span>
            </div>
            <div style={{display:"flex",gap:8,marginBottom:14,overflowX:"auto",paddingBottom:4,WebkitOverflowScrolling:"touch"}}>
              {[{id:"all",l:"All"},{id:"interior",l:"Interior"},{id:"exterior",l:"Exterior"},{id:"paint",l:"Paint"},{id:"protection",l:"Protection"}].map(c=>(
                <button key={c.id} className={`ct ${addonCat===c.id?"on":""}`} onClick={()=>setAddonCat(c.id)}>{c.l}</button>
              ))}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:10}}>
              {fAddons.map(a=>(
                <div key={a.id} className={`ac ${addons.includes(a.id)?"on":""}`}
                  onClick={()=>setAddons(addons.includes(a.id)?addons.filter(x=>x!==a.id):[...addons,a.id])}>
                  <span style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{width:22,height:22,borderRadius:6,flexShrink:0,border:addons.includes(a.id)?"2px solid var(--a)":"2px solid #333",background:addons.includes(a.id)?"var(--a)":"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,color:"#050505",fontWeight:800,transition:"all .2s"}}>{addons.includes(a.id)?"✓":""}</span>
                    {a.n}
                  </span>
                  <span style={{color:"var(--a)",fontWeight:600,whiteSpace:"nowrap"}}>+${gap(a)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Total + Fleet Day + Book */}
        {pkg && (
          <div id="calc-total" style={{animation:"su .5s"}}>

            {/* Fleet Day - Extra Vehicles */}
            {extraVehicles.map((ev, i) => (
              <div key={i} id={`ev-${i}`} className="gc" style={{padding:18,marginBottom:14,border:"1px solid rgba(0,212,170,.15)",animation:"su .4s"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <span style={{fontSize:14,fontWeight:600,color:"var(--a)"}}>Vehicle {i+2}</span>
                  <button onClick={()=>removeExtra(i)} style={{background:"none",border:"none",color:"#555",fontSize:18,cursor:"pointer",padding:"2px 6px"}}>✕</button>
                </div>
                <div style={{display:"flex",gap:8,marginBottom:10,flexWrap:"wrap"}}>
                  {[["sedan","Sedan"],["suv","SUV"],["large","Large SUV"]].map(([id,label])=>(
                    <button key={id} className={`vb ${ev.vt===id?"on":""}`} style={{padding:"8px 14px",fontSize:13,minWidth:70,flex:"none"}} onClick={()=>updateExtra(i,"vt",id)}>{label}</button>
                  ))}
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))",gap:8}}>
                  {PKGS.filter(p => canAddPkg(p.id) || ev.pkg === p.id).map(p => {
                    const disabled = !canAddPkg(p.id) && ev.pkg !== p.id;
                    const disc = getFleetDisc(p.id, i+1);
                    const base = gp(p, ev.vt);
                    return (
                      <div key={p.id} role="button" tabIndex={0} onClick={()=>!disabled&&updateExtra(i,"pkg",p.id)}
                        style={{padding:"10px 8px",borderRadius:10,cursor:disabled?"not-allowed":"pointer",opacity:disabled ? 0.3 : 1,transition:"all .2s",
                          border:ev.pkg===p.id?"1px solid var(--a)":"1px solid var(--gb)",background:ev.pkg===p.id?"rgba(0,212,170,.08)":"var(--gl)",textAlign:"center"}}>
                        <div style={{fontSize:12,color:"#fff",fontWeight:600}}>{p.name}</div>
                        <div style={{fontSize:18,fontWeight:800,color:"var(--a)",marginTop:2}}>${base - disc}</div>
                        {disc > 0 && <div style={{fontSize:11,color:"#4ade80",fontWeight:600}}>−${disc} Fleet Day</div>}
                        {disabled && <div style={{fontSize:10,color:"var(--red)"}}>Max reached</div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Add Another Vehicle button */}
            {extraVehicles.length < 3 && (
              <button onClick={addExtraVehicle}
                style={{width:"100%",padding:"14px",marginBottom:18,borderRadius:14,border:"2px dashed rgba(0,212,170,.3)",background:"rgba(0,212,170,.03)",color:"var(--a)",
                  fontFamily:"inherit",fontSize:15,fontWeight:600,cursor:"pointer",transition:"all .3s",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
                🚗 + Add Another Vehicle {extraVehicles.length === 0 && <span style={{fontSize:12,color:"var(--td)",fontWeight:400}}>— Fleet Day: save up to $160</span>}
              </button>
            )}

            {/* Total Breakdown */}
            <div className="gc" style={{padding:24,border:"1px solid rgba(0,212,170,.3)",background:"rgba(0,212,170,.04)"}}>
              {/* Line items */}
              <div style={{marginBottom:16}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,.04)"}}>
                  <div><span style={{fontSize:14,color:"#fff",fontWeight:600}}>{vLabel}</span><span style={{color:"var(--td)",fontSize:13}}> · {curPkg?.name}</span>
                    {addons.length>0 && <span style={{color:"var(--td)",fontSize:12}}> + {addons.length} add-on{addons.length>1?"s":""}</span>}
                  </div>
                  <span style={{fontWeight:700,color:"#fff",fontSize:16}}>${(() => { const p=PKGS.find(x=>x.id===pkg); return gp(p) + addons.reduce((s,id) => s+(gap(ADDONS.find(a=>a.id===id))||0),0); })()}</span>
                </div>
                {extraVehicles.map((ev,i) => {
                  const ep = PKGS.find(x=>x.id===ev.pkg);
                  const evl = ev.vt==="large"?"Large SUV":ev.vt==="suv"?"SUV":"Sedan";
                  const disc = getFleetDisc(ev.pkg, i+1);
                  return (
                    <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid rgba(255,255,255,.04)"}}>
                      <div><span style={{fontSize:14,color:"#fff",fontWeight:600}}>{evl}</span><span style={{color:"var(--td)",fontSize:13}}> · {ep?.name}</span>
                        {disc>0 && <span style={{color:"#4ade80",fontSize:12,fontWeight:600,marginLeft:6}}>Fleet −${disc}</span>}
                      </div>
                      <span style={{fontWeight:700,color:"#fff",fontSize:16}}>${extraPrice(ev,i+1)}</span>
                    </div>
                  );
                })}
              </div>

              {/* Fleet savings banner */}
              {fleetSavings() > 0 && (
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 14px",borderRadius:10,background:"rgba(74,222,128,.08)",border:"1px solid rgba(74,222,128,.2)",marginBottom:16}}>
                  <span style={{color:"#4ade80",fontWeight:600,fontSize:14}}>🎉 Fleet Day Savings</span>
                  <span style={{color:"#4ade80",fontWeight:800,fontSize:18}}>−${fleetSavings()}</span>
                </div>
              )}

              {/* Totals */}
              <div style={{display:"flex",justifyContent:"center",gap:40,flexWrap:"wrap",marginBottom:16}}>
                <div><div style={{fontSize:12,color:"var(--td)",marginBottom:4,textTransform:"uppercase",letterSpacing:1}}>Total</div><div style={{fontSize:36,fontWeight:800,color:"#fff",fontFamily:"'Syne',sans-serif"}}>${total()}</div></div>
                <div><div style={{fontSize:12,color:"var(--td)",marginBottom:4,textTransform:"uppercase",letterSpacing:1}}>Deposit (25%)</div><div style={{fontSize:36,fontWeight:800,fontFamily:"'Syne',sans-serif"}} className="at">${dep()}</div></div>
              </div>

              {/* Time warning */}
              {estHours() > 8 && (
                <div style={{textAlign:"center",padding:"8px 14px",borderRadius:8,background:"rgba(255,183,77,.08)",border:"1px solid rgba(255,183,77,.2)",marginBottom:12,fontSize:13,color:"#ffb74d"}}>
                  ⏱ This detail may extend to a 2-day visit. We'll confirm timing via WhatsApp.
                </div>
              )}

              <div style={{fontSize:13,color:"var(--td)",marginBottom:16,display:"flex",justifyContent:"center",gap:16,flexWrap:"wrap"}}>
                <span>↩️ Free cancel 24h+</span><span>💳 Deposit applied to total</span>
              </div>
              <button className="bp" style={{fontSize:18,padding:"18px 48px",width:"100%",animation:"gp 3s infinite"}} onClick={()=>setShowBook(true)}>Book Now →</button>
              <div style={{textAlign:"center",marginTop:10,fontSize:11,color:"#555"}}>* Prices based on normal condition. Heavy soil surcharge may apply — assessed on arrival.</div>
            </div>
          </div>
        )}
      </section>

      {/* 4. NO SURPRISES */}
      <section data-a id="trust" className={sc("trust")} style={{padding:"40px 24px 60px",maxWidth:1000,margin:"0 auto"}}>
        <div className="gc" style={{padding:"28px 24px",border:"1px solid rgba(0,212,170,.12)",background:"rgba(0,212,170,.02)"}}>
          <div style={{textAlign:"center",marginBottom:20}}><h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:22,color:"#fff"}}>No Surprises. <span className="at">Ever.</span></h3></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16}}>
            {[["💰","Flat Price Guarantee","The price you see is what you pay. No hidden fees, no hourly charges."],
              ["💳","Deposit Applied to Total","Your 25% deposit is deducted from your final bill. Pay only the balance on detail day."],
              ["↩️","Free Cancellation","Cancel free 24+ hours before your appointment. One free reschedule included."],
              ["🛡️","Satisfaction Guaranteed","Not happy? We'll come back and make it right. Your car deserves perfection."]
            ].map(([i,t,d])=>(
              <div key={t} style={{display:"flex",gap:12,alignItems:"flex-start"}}>
                <span style={{fontSize:24,flexShrink:0,marginTop:2}}>{i}</span>
                <div><div style={{fontWeight:600,color:"#fff",fontSize:14,marginBottom:4}}>{t}</div><div style={{color:"var(--td)",fontSize:13,lineHeight:1.5}}>{d}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BEFORE/AFTER */}
      <section id="gallery" data-a className={sc("gallery")} style={{padding:"60px 24px",maxWidth:900,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:48}}><h2 className="st">See the Difference</h2><p style={{color:"var(--td)",fontSize:18}}>Drag the slider to reveal the transformation</p></div>
        <div ref={sliderRef} style={{position:"relative",borderRadius:20,overflow:"hidden",height:360,cursor:"ew-resize",border:"1px solid var(--gb)",touchAction:"none",userSelect:"none"}}
          onMouseDown={e=>{setDragging(true);handleSlider(e);}} onMouseUp={()=>setDragging(false)} onMouseLeave={()=>setDragging(false)} onMouseMove={e=>dragging&&handleSlider(e)}
          onTouchStart={e=>{setDragging(true);handleSlider(e);}} onTouchEnd={()=>setDragging(false)} onTouchMove={e=>handleSlider(e)}>
          <div style={{position:"absolute",inset:0,background:"linear-gradient(145deg,#0d2b20,#0a1a14,#081510)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div style={{textAlign:"center"}}><div style={{fontSize:56,marginBottom:12}}>✨</div><div style={{fontFamily:"'Syne'",fontWeight:700,fontSize:22,color:"var(--a)"}}>AFTER</div><div style={{color:"#555",fontSize:13,marginTop:8}}>Your photos here</div></div>
          </div>
          <div style={{position:"absolute",inset:0,clipPath:`inset(0 ${100-sliderPos}% 0 0)`,background:"linear-gradient(145deg,#2a1515,#1a0a0a,#150808)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div style={{textAlign:"center"}}><div style={{fontSize:56,marginBottom:12}}>🚗</div><div style={{fontFamily:"'Syne'",fontWeight:700,fontSize:22,color:"#ff6b6b"}}>BEFORE</div><div style={{color:"#555",fontSize:13,marginTop:8}}>Your photos here</div></div>
          </div>
          <div style={{position:"absolute",top:0,bottom:0,left:`${sliderPos}%`,transform:"translateX(-50%)",width:3,background:"rgba(255,255,255,.9)",zIndex:10}}>
            <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:48,height:48,borderRadius:"50%",background:"#fff",display:"flex",alignItems:"center",justifyContent:"center",color:"#050505",fontWeight:800,fontSize:18,boxShadow:"0 4px 20px rgba(0,0,0,.5)"}}>⟷</div>
          </div>
        </div>
      </section>

      {/* 6. REVIEWS — Leave a Review */}
      <section id="reviews" data-a className={sc("reviews")} style={{padding:"60px 24px",maxWidth:800,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:48}}>
          <h2 className="st">Love Your Detail?</h2>
          <p style={{color:"var(--td)",fontSize:18,maxWidth:480,margin:"0 auto"}}>Your feedback helps us grow and helps others find quality detailing in Orange County.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16}}>
          <a href="https://maps.app.goo.gl/D4bR4fPfuMhGbnmHA?g_st=ic" target="_blank" rel="noopener noreferrer" className="gc" style={{padding:28,textAlign:"center",textDecoration:"none",display:"block"}}>
            <div style={{display:"flex",justifyContent:"center",marginBottom:12}}><GoogleIcon size={44}/></div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:20,color:"#fff",marginBottom:8}}>Review on Google</div>
            <p style={{color:"var(--td)",fontSize:14,lineHeight:1.6,marginBottom:16}}>Help future customers find us. Your Google review makes a huge difference.</p>
            <span className="bp" style={{fontSize:14,padding:"12px 28px"}}>Leave a Google Review →</span>
          </a>
          <a href="https://yelp.to/e2WPS4lYc1" target="_blank" rel="noopener noreferrer" className="gc" style={{padding:28,textAlign:"center",textDecoration:"none",display:"block"}}>
            <div style={{display:"flex",justifyContent:"center",marginBottom:12}}><YelpIcon size={44}/></div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:20,color:"#fff",marginBottom:8}}>Review on Yelp</div>
            <p style={{color:"var(--td)",fontSize:14,lineHeight:1.6,marginBottom:16}}>Yelp reviews help local customers discover quality services in OC.</p>
            <span className="bs" style={{fontSize:14,padding:"12px 28px"}}>Leave a Yelp Review →</span>
          </a>
        </div>
        <p style={{textAlign:"center",color:"#555",fontSize:13,marginTop:20}}>Be our first reviewer — we'd truly appreciate it 🙏</p>
      </section>

      {/* 7. FAQ */}
      <section id="faq" data-a className={sc("faq")} style={{padding:"60px 24px",maxWidth:800,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:48}}><h2 className="st">Common Questions</h2></div>
        {FAQS.map((f,i)=>(
          <div key={i} className="fi" role="button" tabIndex={0} onClick={()=>setFaqOpen(faqOpen===i?null:i)} style={{padding:"18px 0"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:16}}>
              <span style={{fontWeight:600,fontSize:16,color:"#fff",lineHeight:1.4}}>{f.q}</span>
              <span style={{color:"var(--a)",fontSize:24,fontWeight:300,flexShrink:0,transition:"transform .3s",transform:faqOpen===i?"rotate(45deg)":"rotate(0)",width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center"}}>+</span>
            </div>
            <div style={{maxHeight:faqOpen===i?300:0,overflow:"hidden",transition:"max-height .4s, opacity .3s",opacity:faqOpen===i?1:0}}>
              <p style={{color:"var(--td)",lineHeight:1.7,fontSize:15,marginTop:12,paddingBottom:4}}>{f.a}</p>
            </div>
          </div>
        ))}
      </section>

      {/* 8. BOOKING FORM */}
      <section id="booking" data-a className={sc("booking")} style={{padding:"60px 24px",maxWidth:600,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:32}}><h2 className="st">Book Your Detail</h2><p style={{color:"var(--td)",fontSize:18}}>Fill out the form — we'll confirm via WhatsApp</p></div>
        <div className="gc" style={{padding:28}}>
          <div style={{display:"grid",gap:14}}>
            <div><input className={errors.name?"fe":""} placeholder="Your Name *" value={bf.name} onChange={e=>{setBf({...bf,name:e.target.value});if(errors.name)setErrors({...errors,name:false});}}/>{errors.name&&<div style={{fontSize:12,color:"var(--red)",marginTop:4}}>Required</div>}</div>
            <div><input className={errors.phone?"fe":""} placeholder="Phone Number *" type="tel" value={bf.phone} onChange={e=>{setBf({...bf,phone:e.target.value});if(errors.phone)setErrors({...errors,phone:false});}}/>{errors.phone&&<div style={{fontSize:12,color:"var(--red)",marginTop:4}}>Required</div>}</div>
            <div><input className={errors.vehicle?"fe":""} placeholder="Vehicle (e.g. 2022 BMW X5) *" value={bf.vehicle} onChange={e=>{setBf({...bf,vehicle:e.target.value});if(errors.vehicle)setErrors({...errors,vehicle:false});}}/>{errors.vehicle&&<div style={{fontSize:12,color:"var(--red)",marginTop:4}}>Required</div>}</div>
            <input type="date" min={today} value={bf.date} onChange={e=>setBf({...bf,date:e.target.value})}/>
            <select value={bf.time} onChange={e=>setBf({...bf,time:e.target.value})}><option value="">Preferred Time</option><option value="Morning (8 AM – 12 PM)">Morning (8 AM – 12 PM)</option><option value="Afternoon (12 PM – 5 PM)">Afternoon (12 PM – 5 PM)</option><option value="No preference – earliest available">No preference – earliest available</option></select>
            {!vt&&<div><select className={errors.vt?"fe":""} value={vt||""} onChange={e=>{setVt(e.target.value);if(errors.vt)setErrors({...errors,vt:false});}}><option value="" disabled>Vehicle Type *</option><option value="sedan">Sedan</option><option value="suv">SUV</option><option value="large">Large SUV / Truck</option></select>{errors.vt&&<div style={{fontSize:12,color:"var(--red)",marginTop:4}}>Required</div>}</div>}
            {!pkg&&<div><select className={errors.pkg?"fe":""} value={pkg||""} onChange={e=>{setPkg(e.target.value);if(errors.pkg)setErrors({...errors,pkg:false});}}><option value="" disabled>Select Package *</option>{PKGS.map(p=><option key={p.id} value={p.id}>{p.name} — from ${p.p.sedan}</option>)}</select>{errors.pkg&&<div style={{fontSize:12,color:"var(--red)",marginTop:4}}>Required</div>}</div>}
            <textarea placeholder="Notes or special requests?" rows={3} value={bf.notes} onChange={e=>setBf({...bf,notes:e.target.value})}/>
          </div>
          {pkg&&vt&&(
            <div style={{marginTop:14,padding:14,borderRadius:12,background:"rgba(0,212,170,.06)",border:"1px solid rgba(0,212,170,.15)",textAlign:"center"}}>
              <span style={{color:"var(--td)",fontSize:14}}>Total: </span><span style={{fontWeight:800,color:"#fff",fontSize:20}}>${total()}</span>
              <span style={{color:"var(--td)",fontSize:14,marginLeft:12}}>Deposit: </span><span style={{fontWeight:800,fontSize:20}} className="at">${dep()}</span>
            </div>
          )}
          <a href={waUrl()} target="_blank" rel="noopener noreferrer" className="bp" style={{width:"100%",marginTop:18,fontSize:17,textDecoration:"none",gap:8}} onClick={e=>{if(!validate())e.preventDefault();}}><WAIcon size={20} color="#050505"/> Send via WhatsApp</a>
          <div style={{display:"flex",gap:12,marginTop:14}}>
            <a href="tel:+16576875892" className="bs" style={{flex:1,padding:"14px",fontSize:15,gap:6}}><PhoneIcon size={18}/> Call</a>
            <a href="sms:+16576875892" className="bs" style={{flex:1,padding:"14px",fontSize:15}}>💬 Text</a>
          </div>
        </div>
      </section>

      {/* 9. SERVICE AREAS */}
      <section id="areas" data-a className={sc("areas")} style={{padding:"60px 24px",maxWidth:1200,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:32}}><h2 className="st">Serving All of Orange County</h2></div>
        <div style={{display:"flex",flexWrap:"wrap",gap:10,justifyContent:"center"}}>
          {AREAS.map(a=><span key={a} style={{padding:"8px 18px",borderRadius:50,background:"var(--gl)",border:"1px solid var(--gb)",fontSize:14,color:"var(--td)"}}>{a}</span>)}
        </div>
      </section>

      {/* 10. REFERRAL */}
      <section style={{padding:"60px 24px",maxWidth:800,margin:"0 auto",textAlign:"center"}}>
        <div className="gc" style={{padding:32,background:"linear-gradient(135deg,rgba(0,212,170,.08),rgba(0,180,216,.05))",border:"1px solid rgba(0,212,170,.2)"}}>
          <div style={{fontSize:36,marginBottom:12}}>🎁</div>
          <h3 style={{fontFamily:"'Syne'",fontWeight:700,fontSize:24,color:"#fff",marginBottom:8}}>Refer a Friend, Get $25 Off</h3>
          <p style={{color:"var(--td)",marginBottom:20}}>Share SRG Detailing with a friend. They save $25, you save $25.</p>
          <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
            <a href={refUrl} target="_blank" rel="noopener noreferrer" className="bp" style={{textDecoration:"none",gap:8}}><WAIcon size={18} color="#050505"/> Share via WhatsApp</a>
            <a href="sms:?body=Check out SRG Detailing — premium mobile auto detailing in Orange County! Book here: https://wa.me/16576875892" className="bs" style={{textDecoration:"none"}}>📱 Share via Text</a>
          </div>
        </div>
      </section>

      {/* 11. MEMBERSHIP — only visible via direct link #membership */}
      {showMembership && (
      <section id="membership" data-a className={sc("membership")} style={{padding:"60px 24px",maxWidth:1000,margin:"0 auto"}}>
        <div style={{textAlign:"center",marginBottom:48}}>
          <h2 className="st">Membership Plans</h2>
          <p style={{color:"var(--td)",fontSize:18,maxWidth:520,margin:"0 auto"}}>Stop paying full price. Stay spotless year-round.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:16}}>

          {/* MAINTAIN */}
          <div className="gc" style={{padding:24,position:"relative"}}>
            <div style={{fontSize:12,fontWeight:700,color:"var(--a)",letterSpacing:2,marginBottom:8}}>MAINTAIN</div>
            <div style={{fontFamily:"'Syne'",fontWeight:700,fontSize:18,color:"#fff",marginBottom:4}}>Monthly Refresh</div>
            <div style={{display:"flex",gap:12,alignItems:"baseline",marginBottom:16}}>
              <span style={{fontSize:32,fontWeight:800,color:"var(--a)"}}>$99</span>
              <span style={{color:"var(--td)",fontSize:14}}>/mo · Sedan</span>
            </div>
            <div style={{fontSize:13,color:"var(--td)",marginBottom:4}}>SUV $119/mo · Large $139/mo</div>
            <div style={{height:1,background:"rgba(255,255,255,.06)",margin:"14px 0"}}/>
            {["1 Express Detail every month","Priority booking","10% off all add-ons","Consistent monthly schedule","Cancel anytime after 3 months"].map(item=>(
              <div key={item} style={{display:"flex",gap:8,fontSize:13,color:"var(--td)",marginBottom:8}}>
                <span style={{color:"var(--a)",flexShrink:0}}>✓</span>{item}
              </div>
            ))}
            <div style={{marginTop:12,fontSize:12,color:"#4ade80",fontWeight:600}}>Save ~$1,500+/year</div>
          </div>

          {/* PROTECT */}
          <div className="gc" style={{padding:24,position:"relative",borderColor:"var(--a)",boxShadow:"0 0 30px rgba(0,212,170,.15)"}}>
            <div className="pop">Most Popular</div>
            <div style={{fontSize:12,fontWeight:700,color:"var(--a)",letterSpacing:2,marginBottom:8}}>PROTECT</div>
            <div style={{fontFamily:"'Syne'",fontWeight:700,fontSize:18,color:"#fff",marginBottom:4}}>Complete Care</div>
            <div style={{display:"flex",gap:12,alignItems:"baseline",marginBottom:16}}>
              <span style={{fontSize:32,fontWeight:800,color:"var(--a)"}}>$179</span>
              <span style={{color:"var(--td)",fontSize:14}}>/mo · Sedan</span>
            </div>
            <div style={{fontSize:13,color:"var(--td)",marginBottom:4}}>SUV $209/mo · Large $239/mo</div>
            <div style={{height:1,background:"rgba(255,255,255,.06)",margin:"14px 0"}}/>
            {["1 Full Detail every 2 months","1 Express Detail in between","Professional visit EVERY month","Ceramic sealant refresh 2x/year","15% off all add-ons","Same-week booking guaranteed","Cancel anytime after 3 months"].map(item=>(
              <div key={item} style={{display:"flex",gap:8,fontSize:13,color:"var(--td)",marginBottom:8}}>
                <span style={{color:"var(--a)",flexShrink:0}}>✓</span>{item}
              </div>
            ))}
            <div style={{marginTop:12,fontSize:12,color:"#4ade80",fontWeight:600}}>Save ~$2,700+/year</div>
          </div>

          {/* ELITE */}
          <div className="gc" style={{padding:24,position:"relative",borderColor:"#FFD700"}}>
            <div style={{fontSize:12,fontWeight:700,color:"#FFD700",letterSpacing:2,marginBottom:8}}>ELITE</div>
            <div style={{fontFamily:"'Syne'",fontWeight:700,fontSize:18,color:"#fff",marginBottom:4}}>White-Glove Service</div>
            <div style={{display:"flex",gap:12,alignItems:"baseline",marginBottom:16}}>
              <span style={{fontSize:32,fontWeight:800,color:"#FFD700"}}>$329</span>
              <span style={{color:"var(--td)",fontSize:14}}>/mo · Sedan</span>
            </div>
            <div style={{fontSize:13,color:"var(--td)",marginBottom:4}}>SUV $379/mo · Large $429/mo</div>
            <div style={{height:1,background:"rgba(255,255,255,.06)",margin:"14px 0"}}/>
            {["1 Full Detail every month","2 Premium Enhancements/year","Ceramic sealant refresh quarterly","Free Ozone Treatment 1x/year","20% off all add-ons","VIP same-day booking","Choose your preferred day","Cancel anytime after 3 months"].map(item=>(
              <div key={item} style={{display:"flex",gap:8,fontSize:13,color:"var(--td)",marginBottom:8}}>
                <span style={{color:"#FFD700",flexShrink:0}}>✓</span>{item}
              </div>
            ))}
            <div style={{marginTop:12,fontSize:12,color:"#4ade80",fontWeight:600}}>Save ~$4,500+/year</div>
          </div>
        </div>

        <div style={{textAlign:"center",marginTop:24}}>
          <a href="https://wa.me/16576875892?text=Hi!%20I%27m%20interested%20in%20your%20membership%20plans.%20Can%20you%20tell%20me%20more?" target="_blank" rel="noopener noreferrer" className="bp" style={{textDecoration:"none",gap:8,fontSize:16,padding:"16px 40px"}}><WAIcon size={18} color="#050505"/> Ask About Membership</a>
          <p style={{color:"#555",fontSize:12,marginTop:12}}>3-month minimum. Month-to-month after. One vehicle per plan.</p>
        </div>
      </section>
      )}
      <footer style={{padding:"60px 24px 120px",borderTop:"1px solid rgba(255,255,255,.06)",maxWidth:1200,margin:"0 auto"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:40}}>
          <div>
            <div style={{fontFamily:"'Syne'",fontWeight:800,fontSize:22,marginBottom:16}}><span style={{color:"#fff"}}>SRG</span> <span className="at">DETAILING</span></div>
            <p style={{color:"var(--td)",fontSize:14,lineHeight:1.7}}>Premium mobile auto detailing serving all of Orange County, CA. Licensed & Insured.</p>
          </div>
          <div>
            <h4 style={{color:"#fff",fontWeight:600,marginBottom:16}}>Contact</h4>
            <div style={{display:"grid",gap:12}}>
              <a href="tel:+16576875892" style={{color:"var(--td)",textDecoration:"none",fontSize:14,padding:"4px 0",display:"flex",alignItems:"center",gap:6}}><PhoneIcon size={15} color="#888"/> (657) 687-5892</a>
              <a href="https://wa.me/16576875892" target="_blank" rel="noopener noreferrer" style={{color:"var(--td)",textDecoration:"none",fontSize:14,padding:"4px 0",display:"flex",alignItems:"center",gap:6}}><WAIcon size={15} color="#25D366"/> WhatsApp</a>
              <a href="https://instagram.com/srgdetailingllc" target="_blank" rel="noopener noreferrer" style={{color:"var(--td)",textDecoration:"none",fontSize:14,padding:"4px 0",display:"flex",alignItems:"center",gap:6}}><InstaIcon size={16}/> @srgdetailingllc</a>
              <a href="mailto:info@srgdetailing.com" style={{color:"var(--td)",textDecoration:"none",fontSize:14,padding:"4px 0"}}>✉️ info@srgdetailing.com</a>
              <a href="sms:+16576875892" style={{color:"var(--td)",textDecoration:"none",fontSize:14,padding:"4px 0"}}>💬 Text Us</a>
            </div>
          </div>
          <div>
            <h4 style={{color:"#fff",fontWeight:600,marginBottom:16}}>Quick Links</h4>
            <div style={{display:"grid",gap:12}}>
              <span className="nl" role="button" tabIndex={0} style={{padding:"4px 0"}} onClick={()=>go("estimate")}>Get Estimate</span>
              <span className="nl" role="button" tabIndex={0} style={{padding:"4px 0"}} onClick={()=>go("faq")}>FAQ</span>
              <span className="nl" role="button" tabIndex={0} style={{padding:"4px 0"}} onClick={()=>go("reviews")}>Review Us</span>
              <span className="nl" role="button" tabIndex={0} style={{padding:"4px 0",color:"var(--a)"}} onClick={()=>setShowPartner(true)}>Become a Partner →</span>
            </div>
          </div>
        </div>
        <div style={{marginTop:40,paddingTop:20,borderTop:"1px solid rgba(255,255,255,.04)",textAlign:"center",color:"#444",fontSize:13}}>© 2026 SRG Detailing LLC · Orange County, CA</div>
      </footer>

      {/* STICKY CTA */}
      <div className="sticky">
        {pkg ? (
          <button className="bp" style={{flex:1,maxWidth:220,padding:"14px 20px"}} onClick={()=>setShowBook(true)}>Book Now</button>
        ) : (
          <button className="bp" style={{flex:1,maxWidth:220,padding:"14px 20px"}} onClick={()=>go("estimate")}>Get Estimate</button>
        )}
        <a href="https://wa.me/16576875892" target="_blank" rel="noopener noreferrer" className="bs" style={{padding:"14px 20px",display:"flex",alignItems:"center"}}><WAIcon size={20} color="#25D366"/></a>
        <a href="tel:+16576875892" className="bs" style={{padding:"14px 20px",display:"flex",alignItems:"center"}}><PhoneIcon size={20}/></a>
      </div>

      {/* BOOKING MODAL */}
      {showBook && (
        <div className="mo" onClick={e=>e.target===e.currentTarget&&setShowBook(false)}>
          <div className="mc">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
              <h3 style={{fontFamily:"'Syne'",fontWeight:700,fontSize:20,color:"#fff"}}>Complete Your Booking</h3>
              <button onClick={()=>setShowBook(false)} style={{background:"none",border:"none",color:"#888",fontSize:28,cursor:"pointer",padding:8}}>✕</button>
            </div>
            {curPkg&&<div style={{marginBottom:18,padding:14,borderRadius:12,background:"rgba(0,212,170,.06)",border:"1px solid rgba(0,212,170,.15)"}}>
              <div style={{fontSize:14,color:"var(--td)"}}>{vLabel} · {curPkg.name}{addons.length>0&&` + ${addons.length} add-on${addons.length>1?"s":""}`}{extraVehicles.length>0&&` + ${extraVehicles.length} more vehicle${extraVehicles.length>1?"s":""}`}</div>
              <div style={{display:"flex",gap:20,marginTop:8,flexWrap:"wrap"}}>
                <span style={{color:"var(--td)",fontSize:13}}>Total: <strong style={{color:"#fff"}}>${total()}</strong></span>
                <span style={{color:"var(--td)",fontSize:13}}>Deposit: <strong className="at">${dep()}</strong></span>
                {fleetSavings()>0&&<span style={{color:"#4ade80",fontSize:13,fontWeight:600}}>Saved: ${fleetSavings()}</span>}
              </div>
            </div>}
            <div style={{display:"grid",gap:12}}>
              <input className={errors.name?"fe":""} placeholder="Your Name *" value={bf.name} onChange={e=>{setBf({...bf,name:e.target.value});if(errors.name)setErrors({...errors,name:false});}}/>
              <input className={errors.phone?"fe":""} placeholder="Phone *" type="tel" value={bf.phone} onChange={e=>{setBf({...bf,phone:e.target.value});if(errors.phone)setErrors({...errors,phone:false});}}/>
              <input className={errors.vehicle?"fe":""} placeholder="Vehicle (e.g. 2022 BMW X5) *" value={bf.vehicle} onChange={e=>{setBf({...bf,vehicle:e.target.value});if(errors.vehicle)setErrors({...errors,vehicle:false});}}/>
              <input type="date" min={today} value={bf.date} onChange={e=>setBf({...bf,date:e.target.value})}/>
              <select value={bf.time} onChange={e=>setBf({...bf,time:e.target.value})}><option value="">Preferred Time</option><option value="Morning (8 AM – 12 PM)">Morning (8 AM – 12 PM)</option><option value="Afternoon (12 PM – 5 PM)">Afternoon (12 PM – 5 PM)</option><option value="No preference – earliest available">No preference – earliest available</option></select>
              <textarea placeholder="Notes (optional)" rows={2} value={bf.notes} onChange={e=>setBf({...bf,notes:e.target.value})}/>
            </div>
            <a href={waUrl()} target="_blank" rel="noopener noreferrer" className="bp" style={{width:"100%",marginTop:18,fontSize:17,textDecoration:"none",gap:8}} onClick={e=>{if(!validate()){e.preventDefault();return;}setShowBook(false);}}><WAIcon size={20} color="#050505"/> Confirm via WhatsApp</a>
            <p style={{textAlign:"center",color:"#555",fontSize:12,marginTop:10}}>Details sent to WhatsApp for confirmation</p>
          </div>
        </div>
      )}

      {/* PARTNER MODAL */}
      {showPartner && (
        <div className="mo" onClick={e=>e.target===e.currentTarget&&setShowPartner(false)}>
          <div className="mc">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <h3 style={{fontFamily:"'Syne'",fontWeight:700,fontSize:20,color:"#fff"}}>Become a Partner</h3>
              <button onClick={()=>setShowPartner(false)} style={{background:"none",border:"none",color:"#888",fontSize:28,cursor:"pointer",padding:8}}>✕</button>
            </div>
            <p style={{color:"var(--td)",fontSize:14,marginBottom:20,lineHeight:1.6}}>Influencer or creator? Free or discounted details in exchange for content. Let's work together!</p>
            <div style={{display:"grid",gap:12}}>
              <input placeholder="Your Name *" value={pf.name} onChange={e=>setPf({...pf,name:e.target.value})}/>
              <input placeholder="@username *" value={pf.handle} onChange={e=>setPf({...pf,handle:e.target.value})}/>
              <select value={pf.platform} onChange={e=>setPf({...pf,platform:e.target.value})}><option>Instagram</option><option>TikTok</option><option>YouTube</option><option>Other</option></select>
              <input placeholder="Number of followers" value={pf.followers} onChange={e=>setPf({...pf,followers:e.target.value})}/>
              <textarea placeholder="About your content & partnership interest" rows={3} value={pf.msg} onChange={e=>setPf({...pf,msg:e.target.value})}/>
            </div>
            <a href={partnerUrl()} target="_blank" rel="noopener noreferrer" className="bp"
              style={{width:"100%",marginTop:18,textDecoration:"none",opacity:(!pf.name.trim()||!pf.handle.trim()) ? 0.5 : 1,pointerEvents:(!pf.name.trim()||!pf.handle.trim())?"none":"auto"}}
              onClick={()=>setShowPartner(false)}>Submit Application →</a>
          </div>
        </div>
      )}
    </div>
  );
};

export default SRGDetailing;
