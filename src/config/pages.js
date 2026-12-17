/**
 * Canonical route registry for the iVSM marketing site.
 * Drives page metadata, XML sitemap entries, navigation links, breadcrumbs, and SSG output paths.
 */

export const PAGES = [
  {
    path: '/',
    slug: '',
    navLabel: 'Home',
    title: 'Value Stream Mapping Software | iVSM Platform by Faber Infinite',
    description:
      'iVSM by Faber Infinite is AI value stream mapping software and a digital VSM platform. Build current & future state maps, find bottlenecks, and cut lead time.',
    keywords:
      'value stream mapping, value stream mapping software, value stream mapping platform, VSM software, Faber Infinite value stream mapping, iVSM, current state map, future state map, lean manufacturing software, smart improve',
    ogType: 'website',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/value-stream-mapping-software/',
    slug: 'value-stream-mapping-software',
    navLabel: 'VSM Software',
    breadcrumbLabel: 'Value Stream Mapping Software',
    title: 'Value Stream Mapping Software | iVSM by Faber Infinite',
    description:
      'Dedicated value stream mapping software by Faber Infinite. Auto-draw Current State and Future State Maps, calculate Takt Time & PCE, and find bottlenecks with AI.',
    keywords:
      'value stream mapping software, VSM software, digital value stream mapping tool, lean manufacturing software, Faber Infinite VSM software, iVSM',
    ogType: 'website',
    priority: '0.9',
    changefreq: 'weekly',
    shortSummary: 'Compare dedicated VSM software against Excel & Visio, explore features, and see the GR-24 example.',
    faqs: [
      {
        q: 'What makes iVSM better than drawing a value stream map in Excel or Visio?',
        a: 'In Visio or spreadsheets, you draw every process box, inventory triangle, and timeline step manually, and recalculate takt time and lead time by hand whenever a number changes. In iVSM, you enter your process steps once (or import from Excel), and the software draws the standard Lean map automatically, updates Takt Time, Lead Time, and PCE live, and flags bottlenecks with Smart Improve AI.'
      },
      {
        q: 'Who developed iVSM value stream mapping software?',
        a: 'iVSM is developed by Faber Infinite, a global operational excellence and Lean transformation consulting firm, turning years of shop-floor Value Stream Mapping practice into commercial web-based software.'
      },
      {
        q: 'Does iVSM support both Current State Maps and Future State Maps?',
        a: 'Yes. iVSM generates your Current State Map (CSM) from process data, ranks bottlenecks in the Future State Planner with Smart Improve, and builds your Future State Map (FSM) with supermarkets, FIFO lanes, pull loops, and Kaizen bursts.'
      },
      {
        q: 'What export formats does iVSM support?',
        a: 'Paid plans (Professional and above) support multi-page PDF maps with print preview, scalable SVG vector graphics for presentations, and structured Excel summary exports.'
      }
    ]
  },
  {
    path: '/value-stream-mapping-guide/',
    slug: 'value-stream-mapping-guide',
    navLabel: 'VSM Guide',
    breadcrumbLabel: 'Value Stream Mapping Guide',
    title: 'What Is Value Stream Mapping? Complete VSM Guide | iVSM',
    description:
      'Learn what Value Stream Mapping (VSM) is, how material and information flows work, the 6 steps to map a production line, and key Lean metrics like Takt, WIP, and PCE.',
    keywords:
      'value stream mapping, what is value stream mapping, value stream mapping guide, VSM symbols, value stream mapping steps, lean manufacturing VSM, Faber Infinite VSM',
    ogType: 'article',
    priority: '0.9',
    changefreq: 'monthly',
    shortSummary: 'Step-by-step manufacturing guide covering VSM symbols, material & information flow, and Lean KPIs.',
    faqs: [
      {
        q: 'What is Value Stream Mapping in simple terms?',
        a: 'Value Stream Mapping (VSM) is a visual Lean method that maps every step required to deliver a product from supplier to customer—showing both physical material flow and information flow—so teams can spot waiting time, excess inventory, and bottlenecks.'
      },
      {
        q: 'What are the main steps of Value Stream Mapping?',
        a: 'A complete VSM cycle covers six steps: (1) select a product family, (2) collect actual shop-floor process and inventory data, (3) build the Current State Map, (4) analyze cycle times against customer takt time to expose bottlenecks, (5) design the Future State Map with pull flow and supermarkets, and (6) execute the Kaizen plan.'
      },
      {
        q: 'What is Process Cycle Efficiency (PCE) in Value Stream Mapping?',
        a: 'Process Cycle Efficiency (PCE) is Value-Added Time divided by Total Production Lead Time, expressed as a percentage. It reveals what share of total order-to-delivery time is actually spent transforming the product versus waiting in inventory.'
      },
      {
        q: 'What are the three levels of Value Stream Mapping supported in iVSM?',
        a: 'iVSM supports Process-level maps (single production line or cell), Facility-level maps (door-to-door across a plant), and Extended-level maps (end-to-end across suppliers and customers).'
      }
    ]
  },
  {
    path: '/current-state-vs-future-state-map/',
    slug: 'current-state-vs-future-state-map',
    navLabel: 'CSM vs. FSM',
    breadcrumbLabel: 'Current vs. Future State Map',
    title: 'Current State vs Future State Value Stream Map | iVSM',
    description:
      'Understand Current State Map (CSM) vs Future State Map (FSM) in Value Stream Mapping, with a real manufacturing gear line example cutting lead time from 16.5 to 10.3 days.',
    keywords:
      'current state map, future state map, current state vs future state value stream map, VSM current state future state example, value stream mapping',
    ogType: 'article',
    priority: '0.85',
    changefreq: 'monthly',
    shortSummary: 'Side-by-side comparison plus the real GR-24 transmission gear line transformation (16.5 to 10.3 days).',
    faqs: [
      {
        q: 'What is the difference between a Current State Map and a Future State Map?',
        a: 'A Current State Map (CSM) documents how your production line operates today—including push schedules, WIP piles, cycle times, and bottlenecks. A Future State Map (FSM) designs the target leaner flow using takt-balanced stations, FIFO lanes, supermarkets, and pull signals.'
      },
      {
        q: 'Why must you build a Current State Map before designing a Future State Map?',
        a: 'Without a baseline Current State Map built on verified shop-floor numbers, teams risk optimizing non-bottleneck machines while real lead-time drivers (such as upstream WIP buffers or unplanned breakdowns) remain untouched.'
      },
      {
        q: 'How does iVSM convert a Current State Map into a Future State Map?',
        a: 'iVSM analyzes your Current State Map in the Future State Planner (Smart Improve), ranks bottlenecks and losses by impact, and lets you apply recommendations in one click to generate and recalculate the Future State Map automatically.'
      }
    ]
  },
  {
    path: '/takt-time-calculator/',
    slug: 'takt-time-calculator',
    navLabel: 'Takt & PCE Calculator',
    breadcrumbLabel: 'Takt Time & PCE Calculator',
    title: 'Takt Time, Lead Time & PCE Calculator for VSM | iVSM',
    description:
      'Free interactive Value Stream Mapping calculator for Takt Time, Production Lead Time, Value-Added Time, Process Cycle Efficiency (PCE %), and bottleneck detection.',
    keywords:
      'takt time calculator, value stream mapping calculator, process cycle efficiency calculator, manufacturing lead time calculator, cycle time vs takt time',
    ogType: 'website',
    priority: '0.85',
    changefreq: 'monthly',
    shortSummary: 'Interactive calculator for Takt Time, Production Lead Time, Process Cycle Efficiency (PCE %), and bottlenecks.',
    faqs: [
      {
        q: 'How is Takt Time calculated?',
        a: 'Takt Time = Net Available Production Time per period ÷ Customer Demand per period. For example, 440 net minutes per shift across 2 shifts and 24 days equals 1,267,200 seconds per month; divided by 45,000 units/month gives a takt time of 28.2 seconds per unit.'
      },
      {
        q: 'What happens when a process cycle time is higher than Takt Time?',
        a: 'When a station’s Cycle Time exceeds Takt Time (like Gear Hobbing at 31 s vs. 28.2 s takt), that station cannot keep pace with customer demand on a single shift setup—making it the value stream bottleneck unless balanced, sped up, or supported by a parallel workstation.'
      },
      {
        q: 'What is a good Process Cycle Efficiency (PCE) benchmark?',
        a: 'In discrete batch manufacturing, baseline PCE is often under 5% because material spends most of its time waiting between operations. Implementing pull systems, FIFO lanes, and smaller batches raises PCE significantly by cutting non-value-added WIP wait time.'
      }
    ]
  },
  {
    path: '/faber-infinite-value-stream-mapping/',
    slug: 'faber-infinite-value-stream-mapping',
    navLabel: 'iVSM by Faber Infinite',
    breadcrumbLabel: 'Faber Infinite Value Stream Mapping',
    title: 'Faber Infinite Value Stream Mapping Software | iVSM',
    description:
      'Discover iVSM, the official AI Value Stream Mapping software by Faber Infinite. Turn Lean consulting & VSM 4.0 practice into live digital Current & Future State Maps.',
    keywords:
      'value stream mapping faber infinite, value stream mapping software faber infinite, value stream mapping faber, faber infinite iVSM, faber infinite VSM 4.0',
    ogType: 'website',
    priority: '0.9',
    changefreq: 'weekly',
    shortSummary: 'How Faber Infinite turned global Lean & VSM 4.0 consulting practice into the iVSM software platform.',
    faqs: [
      {
        q: 'Is iVSM the official Value Stream Mapping software from Faber Infinite?',
        a: 'Yes. iVSM (at ivsm.faberinfinite.com) is the official web-based Value Stream Mapping software platform created by Faber Infinite for manufacturing companies, industrial engineers, and Lean consultants.'
      },
      {
        q: 'How does iVSM connect to Faber Infinite’s Value Stream Mapping 4.0 approach?',
        a: 'Faber Infinite pioneered Value Stream Mapping 4.0 to connect classical Lean mapping with digital analytics. iVSM operationalizes that methodology—automating Current State and Future State Map generation, KPI calculations, and AI-assisted Smart Improve diagnostics.'
      },
      {
        q: 'Can manufacturing companies and external Lean consultants use iVSM?',
        a: 'Yes. Individual consultants can manage separate client organizations in one workspace on the Professional plan, while manufacturing teams and multi-plant enterprises use Professional Plus and Enterprise plans with role-based access control.'
      }
    ]
  }
];

export const SUBPAGES = PAGES.filter((p) => p.path !== '/');

export function normalizePath(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  const cleaned = `/${pathname.replace(/^\/+|\/+$/g, '')}/`;
  return cleaned;
}

export function findPageByPath(pathname = '/') {
  const norm = normalizePath(pathname);
  return PAGES.find((p) => p.path === norm) || null;
}
