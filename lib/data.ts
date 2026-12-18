export const profile = {
  name: "Muhammad Bilal",
  role: "Full-Stack Developer",
  email: "bilalfiaz747@gmail.com",
  phone: "+92 304 0100105",
  phoneHref: "+923040100105",
};

export const waLink = `https://wa.me/${profile.phoneHref.replace("+", "")}`;

/* The problems a business owner actually feels, each paired with the fix and the project that proves it. */
export const pains = [
  {
    id: "leads",
    pain: "Customers message at midnight and nobody replies until morning.",
    cost: "By then they've booked with someone faster.",
    fix: "An AI assistant that answers on WhatsApp, Instagram, Facebook and even phone calls, instantly, using your real, live data.",
    gets: ["Every enquiry answered in seconds, day or night", "Customer details captured inside the chat", "Each new lead sent straight to your WhatsApp"],
    proof: "agents",
  },
  {
    id: "retype",
    pain: "Your team types the same order into the shop, the till and the stock sheet.",
    cost: "It's slow, and one typo means you sell something you don't have.",
    fix: "One system that keeps your online store, point of sale and stock in sync automatically.",
    gets: ["Change a product once, it updates everywhere", "Stock stays accurate without anyone checking", "Fewer mistakes, less admin"],
    proof: "pos",
  },
  {
    id: "listing",
    pain: "Adding one product to your store means an hour of copy-pasting from supplier and competitor sites.",
    cost: "Your catalogue grows slowly and prices go stale.",
    fix: "A tool where you type a product code and get a complete, ready-to-publish listing, with competitor prices pulled in for you.",
    gets: ["Product code in, finished listing out", "Supplier data refreshed every night", "Review, tweak, publish in one click"],
    proof: "synchub",
  },
  {
    id: "drivers",
    pain: "You don't know where your delivery drivers are, or whether an order really arrived.",
    cost: "Customers call, and you're ringing drivers to find out.",
    fix: "A driver app connected to your office: send jobs to drivers, watch them on a live map, get photo and signature proof on delivery.",
    gets: ["Jobs assigned in a tap, drivers notified instantly", "Live map of every driver", "Photo + signature proof of delivery"],
    proof: "driver",
  },
  {
    id: "fit",
    pain: "Off-the-shelf software almost fits, so you work around it with spreadsheets.",
    cost: "You pay for features you don't use and miss the ones you need.",
    fix: "Software built around how your business actually runs: inventory, invoices, customers, orders, reports, staff roles.",
    gets: ["Built for your workflow, not the other way round", "Ask it in plain English: \"show me unpaid invoices\"", "You own it, and it grows with you"],
    proof: "pos",
  },
  {
    id: "meet",
    pain: "Your calls are scattered across Zoom links, and recordings are impossible to find.",
    cost: "Clients without good internet can't join at all.",
    fix: "Your own branded video meeting platform, with automatic recordings, a calendar, and dial-in by normal phone.",
    gets: ["Every meeting recorded as video and audio", "Notes and files attached to each meeting", "Join from a browser or any phone line"],
    proof: "meetings",
  },
];

export const services = [
  {
    t: "AI assistants & automation",
    d: "Chat and voice assistants that answer customers, capture leads and handle the repetitive questions, plus automations that move data between your tools so people don't have to.",
    fit: "You get lots of the same questions, or your team spends hours on copy-paste work.",
  },
  {
    t: "Custom business software",
    d: "Dashboards, admin panels, CRMs and point-of-sale systems shaped around your process. Clean, fast and easy for your team to learn.",
    fit: "You're juggling spreadsheets, or your current software fights you.",
  },
  {
    t: "Mobile apps",
    d: "iPhone and Android apps for your customers or staff, connected to your systems in real time: drivers, bookings, tracking, notifications.",
    fit: "Your team works on the move, or your customers expect an app.",
  },
  {
    t: "E-commerce & integrations",
    d: "WooCommerce stores, card payments with Stripe, and connections between your shop, suppliers, stock and accounting.",
    fit: "You sell online and your systems don't talk to each other.",
  },
  {
    t: "Live video, chat & tracking",
    d: "Real-time features that feel instant: video meetings, phone dial-in, live chat, live maps and status updates.",
    fit: "Your product needs people and data to connect in the moment.",
  },
];

export type Project = {
  id: string;
  name: string;
  who: string;
  problem: string;
  built: string;
  results: string[];
  stack: string[];
  status: string;
  link?: string;
};

export const projects: Project[] = [
  {
    id: "agents",
    name: "AI chat & voice agents",
    who: "Property rental business",
    problem: "Enquiries arrived on Instagram, Facebook, WhatsApp and the phone. Slow replies meant lost tenants.",
    built: "AI agents on every channel that answer from live room and property data, collect the customer's details in the conversation, and hand each lead to the owner on WhatsApp. A voice agent picks up inbound calls too.",
    results: ["Every enquiry answered instantly, on every channel", "Leads created with no staff involved", "Phone calls answered even out of hours"],
    stack: ["n8n", "Retell", "Anthropic API", "Laravel API", "Meta Business", "WhatsApp"],
    status: "Live",
  },
  {
    id: "pos",
    name: "POS & business platform",
    who: "Retail client, Australia",
    problem: "An outdated system that didn't match how the business actually operated, and an online store that drifted out of sync.",
    built: "A complete platform: inventory, invoices, customers, orders, a point-of-sale screen, reports and user roles. An AI assistant takes plain-English requests like \"fetch all pending invoices\". The WooCommerce store syncs both ways on a schedule.",
    results: ["Panel, online store and stock stay consistent", "Staff ask for things in plain English", "Delivered to strong positive feedback from the client"],
    stack: ["Laravel", "Blade", "Vite", "Tailwind", "WooCommerce", "Anthropic API"],
    status: "Shipped",
  },
  {
    id: "synchub",
    name: "Sync-Hub",
    who: "Online store",
    problem: "Every new product meant manually checking supplier and competitor sites, then writing the listing by hand.",
    built: "Enter a product code, get the full product details. A nightly service refreshes supplier data, and AI reads competitor pages to fill gaps and compare prices. A review screen lets the team check, edit and publish to the store in one step.",
    results: ["Product code in, complete listing out", "No more checking every competitor by hand", "One-click publish to WooCommerce"],
    stack: ["Laravel", "Anthropic API", "Web scraping", "WooCommerce"],
    status: "Shipped",
  },
  {
    id: "driver",
    name: "Driver app",
    who: "Same retail client",
    problem: "No way to send jobs to drivers, track them, or prove a delivery happened.",
    built: "A mobile app and its backend, built from scratch. The office assigns loads from the POS, drivers get notified, check a load slip before leaving, and are tracked live on a map. Delivery is confirmed with a photo and the customer's signature.",
    results: ["Drivers notified the moment a job is assigned", "Live location on the office screen", "Photo + signature proof on every delivery"],
    stack: ["Flutter", "Laravel", "Pusher"],
    status: "Shipped",
  },
  {
    id: "meetings",
    name: "Live meetings platform",
    who: "Production client",
    problem: "Needed its own Zoom-style meetings with recordings, files and a way for people without internet to join.",
    built: "A full video meeting platform: audio, video, screen sharing, host controls, raise hand. Meetings are tied to a calendar and recorded automatically. Anyone can dial in from a normal phone.",
    results: ["Every meeting saved as MP4 video and MP3 audio", "Notes and PDFs attached to meetings", "Join by phone, no internet needed"],
    stack: ["Laravel", "Blade", "LiveKit", "Telnyx", "AWS S3"],
    status: "Live",
  },
  {
    id: "shareroute",
    name: "ShareRoute",
    who: "Final-year project",
    problem: "Cars travel half-empty while people need rides and parcels need moving along the same roads.",
    built: "A carpooling and parcel platform: drivers publish routes on a map, riders and parcels join along the way. Women-only rides, OTP checks at pickup, in-app negotiation and live chat.",
    results: ["Live on the web", "Real-time rides, chat and location", "Safety features built in from day one"],
    stack: ["Laravel", "Flutter", "PostgreSQL", "Google Maps", "Pusher"],
    status: "Web live",
    link: "shareroute.composerforce.me",
  },
];

export const steps = [
  { t: "We talk", d: "You tell me what's slowing the business down. No tech talk needed. I'll ask questions until I understand the real problem." },
  { t: "I plan it", d: "A clear, plain-English plan: what gets built, in what order, and what you'll be able to do at each stage." },
  { t: "I build it", d: "You see working progress along the way, not just at the end, so we can adjust while it's still cheap to change." },
  { t: "Launch & look after it", d: "I get it live, help your team start using it, and stay around for fixes and the next improvements." },
];

export const faqs = [
  { q: "I'm not technical. Is that a problem?", a: "Not at all. Most of my clients aren't. You describe the problem in your own words, and I explain everything in plain English." },
  { q: "Can you work with the tools I already use?", a: "Usually, yes. I've connected WooCommerce stores, WhatsApp, Instagram, Facebook, phone systems, Stripe and existing databases. Often the best fix is joining up what you already have." },
  { q: "Can you take over or improve an existing system?", a: "Yes. I can review what you have, fix what's broken, and build on top of it rather than starting from scratch when that makes more sense." },
  { q: "Will AI give my customers wrong answers?", a: "The assistants I build answer from your real data (your rooms, products, prices), and anything they can't handle gets passed to a person." },
  { q: "What happens after launch?", a: "I don't disappear. I help with fixes, small changes and new features as your business grows." },
  { q: "How do we stay in touch?", a: "Whatever suits you: WhatsApp, email or calls. I work with clients abroad, including Australia." },
];

export const other = [
  { n: "HN Fabrics", d: "Complete online store, front and back.", l: "hnfabrics.pk" },
  { n: "Gaming website", d: "Browse and play games with multiplayer, live chat and rooms.", l: "games.composerforce.me" },
  { n: "GCUF Portal LitUp", d: "Browser extension that gives a university portal a modern look.", l: "gcuf-portal-litup.composerforce.me" },
  { n: "Self-checkout kiosk", d: "Scan items, see the bill, pay by card on a store screen and go.", l: "" },
  { n: "Telegram CRM", d: "Admin panel for Telegram bot chats and driver assignment.", l: "" },
  { n: "Lead CRM", d: "Track and manage sales leads in one place.", l: "" },
];

export const stack = [
  { g: "Backend", items: ["PHP", "Laravel", "REST APIs", "MySQL", "PostgreSQL", "AWS S3"] },
  { g: "AI & automation", items: ["Anthropic API", "n8n", "Retell", "Web scraping"] },
  { g: "Apps & frontend", items: ["Flutter", "Next.js", "React", "Angular", "Blade", "Tailwind"] },
  { g: "Integrations", items: ["LiveKit", "Telnyx", "WooCommerce", "Stripe", "Google Maps", "Pusher", "Meta Business", "Telegram"] },
];

export const log = [
  { date: "Dec 2024 → now", title: "Full-Stack Developer, PHP & Laravel", org: "Client products", d: "Leading development of client products: POS platform, WooCommerce sync tools, CRMs, a LiveKit meeting platform and AI agents." },
  { date: "Oct → Dec 2024", title: "Web Development Intern", org: "Client websites", d: "Client websites and Laravel backend work, with Git and code reviews." },
  { date: "Graduated", title: "BS Information Technology", org: "Government College University Faisalabad", d: "Final-year project: ShareRoute." },
];
