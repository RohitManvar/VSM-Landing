/**
 * Shared FAQ entries rendered visibly in PricingSection and emitted as FAQPage JSON-LD.
 * Keeping both in one file ensures structured data always matches visible page content.
 */
export const VSM_FAQS = [
  {
    q: 'What is Value Stream Mapping (VSM)?',
    a: 'Value Stream Mapping (VSM) is a foundational Lean manufacturing method for drawing every step a product goes through, from supplier to customer, on one page along with the material and information flows that control those steps. The map highlights cycle times, work-in-progress (WIP) inventory, and waiting time so teams can separate value-adding steps from waste. You begin with a Current State Map (CSM) of how things work today, then design a Future State Map (FSM) of how the line should flow.'
  },
  {
    q: 'Why use Value Stream Mapping in manufacturing?',
    a: 'Because most manufacturing lead time is waiting time rather than processing time, and that is hard to see when you examine one machine or department in isolation. Value Stream Mapping exposes hidden waste, calculates real production lead time, and pinpoints the bottleneck limiting output. It also gives plant leaders, engineers, and shop-floor teams one shared picture so you fix what matters first to reduce inventory and speed up customer delivery.'
  },
  {
    q: 'What is Value Stream Mapping (VSM) software?',
    a: 'Value Stream Mapping software replaces manual whiteboards, sticky notes, spreadsheets, and generic diagram tools with a dedicated digital canvas for Lean manufacturing. Built by Faber Infinite, iVSM lets you enter process steps, inventory buffers, and customer demand once to automatically generate a Current State Map (CSM), analyze bottlenecks with Smart Improve AI, and design a Future State Map (FSM) with live lead-time calculations.'
  },
  {
    q: 'What is a value stream mapping platform?',
    a: 'A value stream mapping platform is web-based software where your whole team builds, analyzes, and improves value stream maps in one place, instead of on paper or in separate diagram files. iVSM by Faber Infinite is a value stream mapping platform for manufacturing: it draws current and future state maps from your process data, calculates takt time, lead time, and other Lean KPIs, flags bottlenecks with AI, and keeps every map in one workspace with role-based access.'
  },
  {
    q: 'Who built iVSM? How is it connected to Faber Infinite?',
    a: 'iVSM is developed by Faber Infinite, a global operational excellence and Lean management consulting organization. Drawing on years of shop-floor Value Stream Mapping and Value Stream Mapping 4.0 transformation engagements across manufacturing plants, Faber Infinite created iVSM as a dedicated digital value stream mapping software platform for industrial engineers, plant leaders, and Lean consultants.'
  },
  {
    q: 'Why use dedicated Value Stream Mapping software instead of Excel, Visio, or whiteboards?',
    a: 'Whiteboards and sticky notes go stale after a Kaizen workshop, while generic diagram tools and Excel templates require manual box drawing and hand-updated formulas whenever cycle times or customer demand change. Dedicated value stream mapping software like iVSM draws standard Lean symbols automatically from process data, recalculates Takt Time, WIP days, Lead Time, and Process Cycle Efficiency (PCE) live, and ranks bottlenecks with AI.'
  },
  {
    q: 'How do you create a Value Stream Map in iVSM?',
    a: 'Creating a value stream map in iVSM follows four steps: (1) configure customer demand and operating shifts, then enter process steps or import them from Excel, (2) inspect the auto-drawn Current State Map (CSM) with live Takt Time, WIP, and Total Lead Time calculations, (3) run Smart Improve to rank bottlenecks, breakdown losses, and changeover constraints against takt, and (4) apply findings in one click to build your Future State Map (FSM) with FIFO lanes, supermarkets, and Kaizen bursts before exporting to PDF, SVG, or Excel.'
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
