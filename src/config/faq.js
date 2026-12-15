/**
 * Shared FAQ entries rendered visibly in PricingSection and emitted as FAQPage JSON-LD.
 * Keeping both in one file ensures structured data always matches visible page content.
 */
export const VSM_FAQS = [
  {
    q: 'What is VSM?',
    a: 'VSM stands for Value Stream Mapping. It is a Lean method for drawing every step a product goes through, from supplier to customer, on one page, along with the information that controls those steps. The map shows cycle times, inventory and waiting time, so you can see which steps add value and which are waste. You start with a Current State Map of how things work today, then design a Future State Map of how they should work.'
  },
  {
    q: 'Why use VSM?',
    a: 'Because most lead time is usually waiting, not work, and that is hard to see when you look at one machine or department at a time. VSM exposes hidden waste, shows your real lead time and finds the bottleneck that limits output. It also gives management, engineers and the shop floor one shared picture, so you improve what matters first and can work towards less inventory and faster delivery.'
  },
  {
    q: 'What is Value Stream Mapping (VSM) software?',
    a: 'Value Stream Mapping software replaces manual whiteboards, sticky notes, spreadsheets, and generic diagram tools with a dedicated digital canvas for Lean manufacturing. In iVSM, you enter your process steps, inventory buffers, and customer demand once to automatically generate a Current State Map (CSM), analyze bottlenecks with Smart Improve, and design a Future State Map (FSM) with calculated lead times.'
  },
  {
    q: 'What is a value stream mapping platform?',
    a: 'A value stream mapping platform is web-based software where your whole team builds, analyzes, and improves value stream maps in one place, instead of on paper or in separate diagram files. iVSM is a value stream mapping platform for manufacturing: it draws current and future state maps from your process data, calculates takt time, lead time, and other Lean KPIs, flags bottlenecks with AI, and keeps every map in one place with role-based access for your organization.',
  },
  {
    q: 'Which Lean manufacturing KPIs does iVSM calculate automatically?',
    a: 'iVSM automatically calculates Takt Time, Cycle Time (C/T), Changeover Time (C/O), OEE and uptime, rework and rejection rates, work-in-progress (WIP) waiting days, Total Production Lead Time, Value-Added Time, and Process Cycle Efficiency (PCE) across Process, Facility, and Extended value stream maps.'
  },
  {
    q: 'How does Smart Improve find bottlenecks and improve the future state?',
    a: 'Smart Improve checks every process step against customer takt time, breakdown losses, balance loss, and yield, and uses AI to read your shop-floor notes. Findings are ranked by impact and can be applied in one click to build your Future State Map with FIFO lanes, supermarkets, and Kaizen bursts.'
  },
  {
    q: 'What formats can I import from and export to in iVSM?',
    a: 'You can import process steps directly from Excel or build maps manually on the canvas. On paid plans (Professional and above), you can export multi-page PDF maps with print preview, crisp SVG graphics for presentations, and structured Excel summary sheets of your improvements.'
  },
  {
    q: 'What is included in the Trial plan?',
    a: 'The Trial plan is designed for exploring iVSM. It includes 1 user seat, 2 active VSM projects, Current State Map generation, Future State Map generation, 5 AI recommendations/month, and the Future State Planner.'
  },
  {
    q: 'How does the 7-day free trial work, and what happens when it ends?',
    a: 'The Trial plan offers a 7-day free trial to explore iVSM with zero credit card required. After 7 days, the trial expires automatically with no automatic payment. You will receive expiry notifications to select a paid subscription (Professional, Professional Plus, or Enterprise), and your project data is safely retained for 30 days under our retention policy.'
  },
  {
    q: 'Who is the Professional plan designed for?',
    a: 'The Professional plan is our recommended starting plan for individual Lean professionals and consultants. It includes 1 user, 10 active VSM projects, multiple project workspaces, complete Current State Map and Future State Map generation, Smart Improve with AI recommendations, 150 AI credits/month, complete FSPlanner, PDF and Excel exports, project history, and standard support.'
  },
  {
    q: 'What additional capabilities does the Professional Plus plan offer?',
    a: 'The Professional Plus plan is tailored for manufacturing companies and Lean teams. It includes up to 5 users, 25 active VSM projects, multiple project workspaces, complete Current State Map and Future State Map, advanced Smart Improve, 500 AI credits/month, team collaboration, shared improvement plans, centralized project management, role-based access, advanced reports and presentations, and priority support.'
  },
  {
    q: 'Can I upgrade, downgrade, or cancel anytime?',
    a: 'Yes. Switch to a higher or lower plan at any time from the Billing page. Paid plans never renew automatically, so you only pay again when you choose to renew, and there is nothing to cancel and no penalty. Annual billing includes a 10% discount.'
  },
  {
    q: 'Is my factory routing and cycle time data kept private?',
    a: 'Yes. Your maps and process data belong to your organization and are never shared with other customers. AI recommendations are optional. When they run, only the step measurements, step names and your process notes are sent, with project, client, site, supplier and customer names removed first.'
  }
];
