export type Town = {
  slug: string;
  townName: string;
  townFull: string;
  heroTitle: string;
  heroTitleHighlight: string;
  heroSub: string;
  heroPhoto: string;
  bodyParagraphs: string[];
  housingNotes: string;
  faqs: Array<{ q: string; a: string }>;
  metaTitle: string;
  metaDescription: string;
};

export const towns: Town[] = [
  {
    slug: "taunton",
    townName: "Taunton",
    townFull: "Taunton, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Taunton, MA.",
    heroSub:
      "Owner-operated electrical contractor based right here in Taunton. Panel upgrades, EV chargers, new construction, remodels — handled from quote to inspection by the same licensed electrician.",
    heroPhoto: "/photos/work-service-upgrade-white.jpg",
    bodyParagraphs: [
      "Powered Up LLC is headquartered in Taunton. This is our home base, and the vast majority of our work happens within a 30-minute drive of here.",
      "Taunton's housing stock is mixed — pre-war Victorians and farmhouses in the older neighborhoods, mid-century capes and ranches in the post-war developments, and newer construction along the outskirts. That means we see every wiring vintage across this town: knob-and-tube, BX armored cable, early Romex, and the brief aluminum branch wiring window of the late 60s and early 70s.",
      "Common Taunton calls: panel upgrades in older homes that are starting to add EV chargers and heat pumps, Federal Pacific and Zinsco panel replacements (still common in Taunton's mid-century housing), and full remodel wiring as homeowners renovate older properties.",
      "Because we're local, response times are short. Most quote requests in Taunton are returned within 24 hours, and same-day service calls are usually possible for urgent issues.",
    ],
    housingNotes:
      "Taunton has a mix of pre-war Victorian and Colonial homes in older neighborhoods, mid-century capes and ranches in the post-war suburbs, and newer construction along the outskirts.",
    faqs: [
      {
        q: "Are you actually based in Taunton?",
        a: "Yes. Powered Up LLC is headquartered in Taunton, MA. Micah Gentile, the owner and licensed electrician, lives and works in the area. This is our home base.",
      },
      {
        q: "Do you offer emergency electrical service in Taunton?",
        a: "We prioritize same-day calls for Taunton residents whenever possible. Call (508) 622-5919 directly for urgent issues.",
      },
      {
        q: "What's the most common electrical issue you see in Taunton homes?",
        a: "Panel upgrades in older homes. Many Taunton houses still have 100A panels installed in the 1960s-80s, which were sized for the loads of that era and aren't sized for modern heat pumps, EV chargers, or induction ranges.",
      },
    ],
    metaTitle: "Electrician in Taunton, MA | Powered Up LLC | Licensed & Insured",
    metaDescription:
      "Licensed, owner-operated electrician headquartered in Taunton, MA. Panel upgrades, EV chargers, remodels, repairs. Free quotes within 24 hours. Call (508) 622-5919.",
  },
  {
    slug: "brockton",
    townName: "Brockton",
    townFull: "Brockton, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Brockton, MA.",
    heroSub:
      "Owner-operated electrical service for Brockton homeowners and businesses. Panel upgrades, EV chargers, troubleshooting, and remodel wiring across the city.",
    heroPhoto: "/photos/work-service-upgrade-victorian.jpg",
    bodyParagraphs: [
      "Brockton work ranges from a single dead outlet to a full rewire of a triple-decker. Whichever it is, Micah Gentile quotes it, does it himself and coordinates the city inspection.",
      "A building that has been updated a piece at a time can hold several kinds of wiring at once: knob-and-tube in one wall, armored cable in the next, newer Romex in the kitchen. Before anyone prices a rewire, it helps to know what is still live and what was left behind.",
      "Common Brockton calls: panel upgrades and service entrance replacements, Federal Pacific and Zinsco panel swaps, knob-and-tube remediation in multi-family properties, and wiring for renovations and unit conversions.",
      "We work with both owner-occupants and investor-owners across Brockton. If tenants live in the building, put the number of units in the form notes, along with which ones are affected.",
    ],
    housingNotes:
      "Free estimates for Brockton homes and multi-family buildings, with quotes usually back within 24 hours. Licensed and insured in Massachusetts.",
    faqs: [
      {
        q: "Do you handle multi-family electrical work in Brockton?",
        a: "Yes. Triple-deckers, two-families, and small multi-family conversions are common in Brockton. We handle full rewires, panel separations for unit-level metering, and code compliance work for unit conversions.",
      },
      {
        q: "How quickly will I hear back about a Brockton job?",
        a: "Quotes are usually back within 24 hours. Micah works Monday through Saturday, 7am to 7pm. For anything urgent, call (508) 622-5919 instead of using the form.",
      },
      {
        q: "Do you coordinate with the Brockton Wiring Inspector?",
        a: "Yes. We pull electrical permits with the City of Brockton, schedule inspections, and provide documentation for the inspector and the property owner's records.",
      },
    ],
    metaTitle: "Electrician in Brockton, MA | Powered Up LLC | Multi-Family & Single Family",
    metaDescription:
      "Licensed electrician serving Brockton, MA. Panel upgrades, knob-and-tube remediation, multi-family electrical work. Free quotes within 24 hours. Call (508) 622-5919.",
  },
  {
    slug: "plymouth",
    townName: "Plymouth",
    townFull: "Plymouth, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Plymouth, MA.",
    heroSub:
      "Panel upgrades, EV chargers, recessed lighting and old-house wiring in Plymouth. Micah Gentile owns the company, holds the tools and pulls the permit.",
    heroPhoto: "/photos/work-service-upgrade-victorian.jpg",
    // Local facts and their sources: lib/townDetails.ts. heroPhoto is the share image only.
    bodyParagraphs: [
      "Plymouth has houses from very different years, so it helps to know roughly how old yours is before you call.",
      "In an older house, the subject is often what is still behind the plaster. Knob-and-tube that was added to over the decades, or aluminum branch wiring, can be replaced in stages, starting with the circuits in the worst shape. A Federal Pacific or Zinsco panel should be on the list too.",
      "In a newer house, the wiring may be fine and the wish list is the issue: a Level 2 charger in the garage, recessed lights in a room that only has a lamp outlet, or moving up to 200A or 400A service because of what you plan to add next.",
      "Either way, the person who quotes the job is the person who does it.",
    ],
    housingNotes:
      "Estimates are free and usually back within 24 hours. Powered Up is a licensed Massachusetts electrical contractor with full general liability insurance on every job.",
    faqs: [
      {
        q: "Can you upgrade an electrical panel in Plymouth?",
        a: "Yes. Micah replaces and upgrades panels at 100A, 200A and 400A, including Federal Pacific and Zinsco units. Tell us what you want to add, such as a charger or a heat pump, so the new panel is sized for it.",
      },
      {
        q: "Do you install recessed lighting?",
        a: "Yes, in finished rooms and in remodels. Measure the room and check whether there is attic space or a finished floor above the ceiling. That has a lot to do with how the wire gets there.",
      },
      {
        q: "Do you work on older Plymouth homes?",
        a: "Yes. Knob-and-tube and aluminum wiring repairs, service upgrades and new circuits are all work we do. If an insurer or a home inspector sent you a report, copy what it says about the wiring into your project description.",
      },
    ],
    metaTitle: "Electrician in Plymouth, MA | Powered Up LLC | Panels & EV Chargers",
    metaDescription:
      "Licensed, owner-operated electrician in Plymouth, MA. Panel upgrades, EV charger installation, recessed lighting, old-house wiring. Free estimates. Call (508) 622-5919.",
  },
  {
    slug: "boston",
    townName: "Boston",
    townFull: "Boston, MA",
    heroTitle: "Licensed Electrician Serving",
    heroTitleHighlight: "Boston Area.",
    heroSub:
      "Owner-operated electrical service for qualified projects in Boston and the surrounding neighborhoods. Panel upgrades, EV chargers, remodel wiring, and multi-family electrical work.",
    heroPhoto: "/photos/work-service-upgrade-white.jpg",
    bodyParagraphs: [
      "Boston's housing is unlike anywhere else in New England — triple-deckers in Dorchester, Roxbury, and Jamaica Plain; brownstones in the Back Bay and South End; Victorian single-families in West Roxbury and Roslindale; modern condos throughout. Each housing type has its own electrical history and its own modern demands.",
      "Multi-family electrical work dominates much of Boston. Triple-deckers in particular often need panel separations (when converted from single-meter to per-unit billing), service entrance upgrades, and full or partial rewires as legacy K&T and BX wiring is progressively replaced.",
      "Brownstones and other historic properties come with their own challenges — limited wire pathway space, plaster walls that don't accept easy retrofit, and city wiring inspection requirements that are stricter than many suburban towns.",
      "We take on Boston projects selectively, focused on jobs where the scope justifies the travel and the homeowner or property manager values working with the same licensed electrician from quote to inspection rather than rotating crews.",
    ],
    housingNotes:
      "Boston has triple-deckers in working-class neighborhoods, brownstones in historic districts, single-family Victorians, and modern condos — each requiring different electrical approaches.",
    faqs: [
      {
        q: "Do you serve all Boston neighborhoods?",
        a: "We take on qualified Boston-area projects across the city. Send project details through the quote form or call (508) 622-5919 to discuss your specific location and scope.",
      },
      {
        q: "Do you work on triple-deckers?",
        a: "Yes. Triple-decker electrical work — panel separations, service upgrades, unit-level rewires, and code compliance for conversions — is a common project type for us across Boston and Brockton.",
      },
      {
        q: "Do you handle Boston permit and inspection coordination?",
        a: "Yes. Boston's electrical permits and inspections are coordinated through the City of Boston Inspectional Services Department. We pull permits, schedule inspections, and provide documentation.",
      },
    ],
    metaTitle: "Electrician Serving Boston, MA | Powered Up LLC | Triple-Deckers & Brownstones",
    metaDescription:
      "Licensed electrician serving Boston, MA on qualified projects. Triple-decker panel separations, brownstone wiring, EV chargers, multi-family work. Call (508) 622-5919.",
  },
  {
    slug: "quincy",
    townName: "Quincy",
    townFull: "Quincy, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Quincy, MA.",
    heroSub:
      "Owner-operated electrical service for Quincy homeowners. From triple-deckers and Victorian multi-families to newer construction and condo work.",
    heroPhoto: "/photos/work-service-upgrade-victorian.jpg",
    bodyParagraphs: [
      "Quincy is one of the densest residential markets in our service area, and its housing reflects a long history — triple-deckers and multi-families from the late 1800s and early 1900s, mid-century single-family neighborhoods, and a significant amount of newer condo and townhouse development along the T line and the waterfront.",
      "Common Quincy electrical work: panel upgrades for older multi-families converting to per-unit metering, EV charger installations in single-families and accessible condo parking, and full rewires for properties undergoing renovation.",
      "Quincy's older housing stock often layers multiple wiring vintages — knob-and-tube in attics and basements, BX through the main living levels, and Romex in any space that's been recently remodeled. Diagnosing electrical issues in Quincy homes often means understanding what's actually live versus what's been disconnected over the years.",
      "We work with both owner-occupants and investor-owners in Quincy. Permits coordinated with the City of Quincy Wiring Inspector.",
    ],
    housingNotes:
      "Quincy is dense — triple-deckers and multi-families from the late 1800s and early 1900s, mid-century single-families, and modern condos along the T line and waterfront.",
    faqs: [
      {
        q: "Can you install EV chargers in a Quincy condo?",
        a: "Sometimes — it depends on the condo association rules, your assigned parking, and whether the panel can support the additional load. We assess feasibility as part of the quote, including coordination with the condo HOA where required.",
      },
      {
        q: "How do you handle triple-decker panel separations?",
        a: "Panel separations for multi-family properties involve replacing the existing master service with per-unit panels, often combined with a service entrance upgrade. Pulled with the Quincy Wiring Inspector and coordinated with the utility for metering changes.",
      },
      {
        q: "Do you serve North Quincy, Wollaston, Squantum, and other Quincy neighborhoods?",
        a: "Yes — all Quincy neighborhoods are part of our regular service area. North Quincy, Wollaston, Squantum, Marina Bay, Quincy Center, West Quincy, Houghs Neck, and the surrounding residential areas are all covered.",
      },
    ],
    metaTitle: "Electrician in Quincy, MA | Powered Up LLC | Multi-Family & Single Family",
    metaDescription:
      "Licensed electrician serving Quincy, MA. Triple-decker work, EV chargers, panel upgrades, condo electrical. Free quotes within 24 hours. Call (508) 622-5919.",
  },
  {
    slug: "raynham",
    townName: "Raynham",
    townFull: "Raynham, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Raynham, MA.",
    heroSub:
      "Owner-operated electrical service for Raynham homeowners. Local, responsive, and fully insured. Mostly single-family residential — colonial, ranch, and newer construction.",
    heroPhoto: "/photos/work-service-upgrade-white.jpg",
    bodyParagraphs: [
      "Raynham is right next door to Taunton — for us, it's part of our daily service radius and one of the fastest response times of any town we serve.",
      "Raynham's housing is predominantly single-family residential, with a mix of colonial, ranch, and cape-style homes spread across neighborhoods like North Raynham, the King Philip area, and the newer developments along Route 44. Many homes were built in the mid-century post-war boom and have panel and service ages reflecting that — common candidates for upgrades to support modern loads.",
      "Common Raynham calls: panel upgrades for homes adding EV chargers, heat pumps, or finished basements; remodel wiring as homeowners renovate; and outdoor lighting projects in the larger residential lots common to the area.",
      "Free quotes returned within 24 hours, and most service calls in Raynham are same-day or next-day.",
    ],
    housingNotes:
      "Raynham is mostly single-family residential — mid-century colonial, ranch, and cape-style homes plus newer construction along Route 44.",
    faqs: [
      {
        q: "How fast can you respond to Raynham calls?",
        a: "Raynham is part of our home territory — usually same-day or next-day for non-emergency calls, and most quote requests are returned within 24 hours.",
      },
      {
        q: "Do you do outdoor and landscape lighting in Raynham?",
        a: "Yes. Raynham's larger residential lots make outdoor lighting a popular service. Path lighting, uplighting on the house and trees, motion security, and low-voltage landscape systems on transformers.",
      },
      {
        q: "Are you licensed in Massachusetts?",
        a: "Yes. Powered Up LLC is licensed by the Commonwealth of Massachusetts and fully insured. License and insurance documentation can be provided at the time of quote.",
      },
    ],
    metaTitle: "Electrician in Raynham, MA | Powered Up LLC | Local & Responsive",
    metaDescription:
      "Licensed electrician serving Raynham, MA. Same-day service available. Panel upgrades, EV chargers, outdoor lighting, remodel wiring. Call (508) 622-5919.",
  },
  {
    slug: "bridgewater",
    townName: "Bridgewater",
    townFull: "Bridgewater, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Bridgewater, MA.",
    heroSub:
      "Owner-operated electrical service for Bridgewater homeowners and rentals. Single-family residential and student housing electrical work, panel upgrades, and EV chargers.",
    heroPhoto: "/photos/work-solar-enphase.jpg",
    bodyParagraphs: [
      "Bridgewater's housing reflects both the historic town center and the significant student rental market driven by Bridgewater State University. We see two distinct types of electrical work in Bridgewater: owner-occupied single-family work and rental property turnaround and code compliance work.",
      "Owner-occupied work in Bridgewater is similar to surrounding towns — panel upgrades for homes adding EV chargers, heat pumps, or pool circuits; kitchen and bath remodel wiring; and outdoor lighting for the larger residential lots.",
      "Rental property work includes per-unit code compliance, panel separations and metering changes for multi-tenant properties, and routine wiring repairs between tenant turnover. We work with landlords across Bridgewater on both one-off jobs and recurring property maintenance.",
      "Permits coordinated with the Bridgewater Wiring Inspector, inspections scheduled, documentation provided.",
    ],
    housingNotes:
      "Bridgewater is single-family residential mixed with a significant student rental market near Bridgewater State University.",
    faqs: [
      {
        q: "Do you work on student rental properties in Bridgewater?",
        a: "Yes. Rental property electrical work — code compliance between tenants, panel separations for per-unit metering, and routine repairs — is common in Bridgewater. We work with landlords on both individual jobs and ongoing property maintenance.",
      },
      {
        q: "Can you install EV chargers in Bridgewater?",
        a: "Yes. Bridgewater EV charger installations follow the same scope as anywhere else: vehicle-matched circuit sizing, panel load calc, permit pulled, installed in one day.",
      },
      {
        q: "How quickly can you respond to Bridgewater?",
        a: "Bridgewater is within our daily service radius — usually same-day or next-day response.",
      },
    ],
    metaTitle: "Electrician in Bridgewater, MA | Powered Up LLC | Residential & Rental",
    metaDescription:
      "Licensed electrician serving Bridgewater, MA. Single-family residential, student rental properties, panel upgrades, EV chargers. Call (508) 622-5919.",
  },
  {
    slug: "easton",
    townName: "Easton",
    townFull: "Easton, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Easton, MA.",
    heroSub:
      "Owner-operated electrical service for Easton homeowners — from historic estates in North Easton to newer construction throughout the town. Panel upgrades, EV chargers, and high-end remodel wiring.",
    heroPhoto: "/photos/work-service-upgrade-victorian.jpg",
    bodyParagraphs: [
      "Easton's housing stock skews toward larger single-family homes on substantial lots, with strong historic character in the North Easton village (much of it tied to the Ames family legacy) and newer high-end construction throughout South Easton and the outer parts of town.",
      "Common Easton electrical work tends to be larger in scope than in surrounding towns — full panel upgrades to 200A or 400A, EV charger installations in multi-bay garages, hot tub and pool circuits, finished basement and home office wiring, and significant outdoor and landscape lighting projects.",
      "Historic North Easton homes occasionally require careful coordination with town historic preservation requirements when working on visible elements. We handle those constraints as part of normal scope.",
      "Permits coordinated with the Easton Wiring Inspector, inspections scheduled, documentation provided.",
    ],
    housingNotes:
      "Easton has larger single-family homes on substantial lots — historic estates in North Easton and newer high-end construction throughout South Easton.",
    faqs: [
      {
        q: "Do you handle high-end home electrical projects in Easton?",
        a: "Yes. Larger panel upgrades (400A), pool and hot tub circuits, finished basement and home office buildouts, extensive landscape lighting, and full remodel wiring are common Easton projects for us.",
      },
      {
        q: "Can you work on historic North Easton homes?",
        a: "Yes. Older homes throughout North Easton frequently need careful work that respects historic character — we handle wiring updates that don't require unnecessary demolition or visible exterior changes.",
      },
      {
        q: "Do you do outdoor and landscape lighting in Easton?",
        a: "Yes. Easton's larger lots and landscaped properties are well-suited to layered outdoor lighting designs — path lighting, uplighting, down-lighting, and low-voltage landscape systems on transformers.",
      },
    ],
    metaTitle: "Electrician in Easton, MA | Powered Up LLC | High-End Residential",
    metaDescription:
      "Licensed electrician serving Easton, MA. Panel upgrades, EV chargers, pool/hot tub circuits, landscape lighting, historic home work. Call (508) 622-5919.",
  },
  {
    // Local facts and their sources: lib/townDetails.ts. heroPhoto is the share image only.
    slug: "middleborough",
    townName: "Middleborough",
    townFull: "Middleborough, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Middleborough, MA.",
    heroSub:
      "Owner-operated electrical work in Middleborough, or Middleboro if that's how you spell it. Panel upgrades, EV chargers, remodel wiring and repairs, done by Micah from quote to finish.",
    heroPhoto: "/photos/work-finished-service.jpg",
    bodyParagraphs: [
      "When you call Powered Up from Middleborough, you get Micah Gentile. He is the owner and the licensed electrician who quotes the job, does the work and coordinates the inspection. No subs and no call center.",
      "Panel work is a good example of what that looks like. Micah replaces 100A panels with 200A or 400A service, and swaps out Federal Pacific and Zinsco panels. If you are planning an EV charger, he checks what your panel can carry before he quotes the circuit.",
      "He also wires additions and new homes, kitchens and baths, and new lighting, installs Enphase battery backup, and tracks down the problems that send people looking for an electrician: a breaker that keeps tripping, a dead outlet, old knob-and-tube or aluminum wiring.",
    ],
    housingNotes:
      "Free estimates, and quotes are usually back within 24 hours. Powered Up is licensed and insured in Massachusetts and open Monday through Saturday, 7am to 7pm.",
    // Permit answer: https://middleboroughma.gov/DocumentCenter/View/4974/Middleborough-Permitting-Guide
    // Utility answer: https://www.mass.gov/info-details/massachusetts-municipally-owned-electric-companies
    faqs: [
      {
        q: "Who pulls the wiring permit in Middleborough?",
        a: "We do. The application goes in before the work starts. Micah files it and coordinates the inspection.",
      },
      {
        q: "Is my electricity from National Grid or the town?",
        a: "In Middleborough it's the town. Middleborough Gas & Electric is the municipal utility here, and it serves Lakeville too.",
      },
      {
        q: "Do you cover South Middleboro and North Middleborough?",
        a: "Yes, we work across the whole town, from Middleborough Center out to South Middleboro and North Middleborough. Put your street in the form notes and we'll take it from there.",
      },
    ],
    metaTitle: "Electrician in Middleborough, MA | Powered Up LLC",
    metaDescription:
      "Licensed, owner-operated electrician serving Middleborough, MA. Panel upgrades, EV chargers, remodels and repairs, wiring permit pulled for you. Call (508) 622-5919.",
  },
  {
    // Local facts and their sources: lib/townDetails.ts. heroPhoto is the share image only.
    slug: "sharon",
    townName: "Sharon",
    townFull: "Sharon, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Sharon, MA.",
    heroSub:
      "Panel upgrades, EV chargers, battery backup, additions and lighting for Sharon homes. One licensed electrician, Micah Gentile, from the first quote to the final inspection.",
    heroPhoto: "/photos/work-solar-enphase.jpg",
    bodyParagraphs: [
      "Hiring an electrician in Sharon should not mean explaining the job three times. Micah owns Powered Up, answers the questions, writes the quote and does the wiring.",
      "Thinking about backup power? Micah installs Enphase battery systems. Start with a short list of what has to stay on in an outage, such as the fridge, the heat, a well or sump pump, and the internet. That list decides the size of the system and which circuits it feeds.",
      "The same goes for a new addition or a finished basement. Tell us early about the big loads you expect, like a heat pump, an induction range or a car charger, so the panel is sized once instead of twice.",
    ],
    housingNotes:
      "Smaller jobs are welcome too: a breaker that won't hold, an outlet that quit, a new fixture over the table. Estimates are free, and Powered Up is licensed and insured in Massachusetts.",
    // Permit answer: https://www.sharonma.gov/1222/Building-Division
    faqs: [
      {
        q: "Do I need to be home for the electrical inspection in Sharon?",
        a: "Plan on having someone there if the work is inside the house. Sharon inspects on Monday, Wednesday and Friday mornings, by appointment, so think ahead about who that could be.",
      },
      {
        q: "Can you put in an EV charger and a battery together?",
        a: "Yes, we install both. If you want one now and the other later, say so at the quote so the panel is planned for the pair.",
      },
      {
        q: "Do you replace old panels in Sharon?",
        a: "Yes. Micah upgrades 100A panels to 200A or 400A and replaces Federal Pacific and Zinsco panels. The brand is usually printed on the panel door, so have a look before you call.",
      },
    ],
    metaTitle: "Electrician in Sharon, MA | Powered Up LLC | Panels, EV & Battery Backup",
    metaDescription:
      "Owner-operated, licensed electrician for Sharon, MA. Panel upgrades, EV chargers, Enphase battery backup, additions and repairs. Free estimates. Call (508) 622-5919.",
  },
  {
    // Local facts and their sources: lib/townDetails.ts. heroPhoto is the share image only.
    slug: "mansfield",
    townName: "Mansfield",
    townFull: "Mansfield, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Mansfield, MA.",
    heroSub:
      "Home electrical work in Mansfield, a town with its own electric company. EV chargers, service upgrades, remodel wiring and repairs, handled by the owner.",
    heroPhoto: "/photos/work-tesla-charger-install.jpg",
    bodyParagraphs: [
      "Mansfield runs its own electric utility, so your power bill comes from the town. The wiring inside your house is where we come in.",
      "For a car charger, three things shape the quote: how much room your panel has, how far the parking spot is from it, and what your car can accept. Before you call, note the size of your main breaker, where you park and which car you drive.",
      "Remodeling a kitchen or bath? Bring us in before the walls are closed. Moving an outlet or adding an under-cabinet light is simple while the framing is open and a much bigger job afterwards.",
    ],
    housingNotes:
      "Powered Up is owner-operated, licensed and fully insured in Massachusetts. Call or text Monday through Saturday, 7am to 7pm.",
    // Utility answer: https://www.mansfieldelectric.com/1200/Residential-Service
    // Permit answer: https://www.mansfieldma.com/270/Building-Permits
    faqs: [
      {
        q: "Who is the electric company in Mansfield?",
        a: "Mansfield Electric, the town's municipal utility. It provides electric service to all residential customers in town.",
      },
      {
        q: "Will you handle the Mansfield electrical permit?",
        a: "Yes. The town takes permits online, and paper copies are still available from the Building Department office at Town Hall. Micah pulls the permit and coordinates the inspection.",
      },
      {
        q: "Can my panel take an EV charger?",
        a: "It depends on the panel and what already runs on it. Micah checks the load as part of the quote. If the panel is too small, he can upgrade it to 200A or 400A.",
      },
    ],
    metaTitle: "Electrician in Mansfield, MA | Powered Up LLC | EV Chargers & Panels",
    metaDescription:
      "Licensed electrician for Mansfield, MA homes on Mansfield Electric. EV chargers, panel upgrades, kitchen and bath wiring, repairs. Free estimates. Call (508) 622-5919.",
  },
  {
    // Local facts and their sources: lib/townDetails.ts. heroPhoto is the share image only.
    slug: "foxborough",
    townName: "Foxborough",
    townFull: "Foxborough, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Foxborough, MA.",
    heroSub:
      "Foxboro or Foxborough, it's the same electrician: Micah Gentile. Troubleshooting, panel replacements, new construction wiring and lighting, with the permit pulled for you.",
    heroPhoto: "/photos/work-400a-install.jpg",
    bodyParagraphs: [
      "If something electrical is acting up at your place in Foxborough, start with what you noticed. Which breaker trips? What was running at the time? Does it happen when it rains? Write the answers down before you call, because they help narrow down the cause.",
      "Sometimes a repair is not enough. A worn-out or undersized panel, or one made by Federal Pacific or Zinsco, is a replacement conversation, and Micah installs 100A, 200A and 400A service.",
      "Building new or adding on? He wires additions and whole houses from rough-in to the last cover plate, and plans the lighting with you while changes are still easy to make.",
    ],
    housingNotes:
      "You deal with one person the whole way. No subcontractors, no call center, free estimates, and quotes usually within 24 hours.",
    faqs: [
      {
        q: "A breaker keeps tripping. Should I just reset it?",
        a: "No. If it keeps tripping, leave it off and call (508) 622-5919. The breaker is telling you something, and the fix is finding out what.",
      },
      {
        q: "Do you wire additions in Foxborough?",
        a: "Yes, from rough-in to finish. Get the electrician involved while the plans are still on paper, so the panel, outlets and lighting are settled before framing.",
      },
      {
        q: "Do you work in South Foxborough and West Foxborough?",
        a: "Yes, we cover the whole town. Fill in the form above or call, and tell us the street and what you need done.",
      },
    ],
    metaTitle: "Electrician in Foxborough, MA (Foxboro) | Powered Up LLC",
    metaDescription:
      "Licensed, owner-operated electrician in Foxborough, MA. Troubleshooting, panel replacement, additions, new construction and lighting. Free estimates. Call (508) 622-5919.",
  },
  {
    // Local facts and their sources: lib/townDetails.ts. heroPhoto is the share image only.
    slug: "norton",
    townName: "Norton",
    townFull: "Norton, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Norton, MA.",
    heroSub:
      "Kitchens, baths and the panel behind them. Powered Up is an owner-operated electrical contractor from Taunton that works in Norton.",
    heroPhoto: "/photos/work-panel-install-02.jpg",
    bodyParagraphs: [
      "A remodel is often when a Norton homeowner finds out what the wiring can and can't do. The new range wants its own circuit, the island needs outlets, and the panel in the basement turns out to be full.",
      "Powered Up handles the electrical side of kitchens and baths, including a panel upgrade if the room needs one. If you already have a contractor, share the schedule with Micah early so the wiring is not what holds up the walls.",
      "Not remodeling? Half-dead rooms and lights that flicker when the dryer starts are good reasons to call. If a switch or outlet feels hot, stop using it and call right away.",
    ],
    housingNotes:
      "Every job is insured and done by the owner, a licensed electrician. Estimates cost nothing, and quotes are usually back within 24 hours.",
    faqs: [
      {
        q: "When should I call an electrician for a kitchen remodel?",
        a: "Once you have a layout and an appliance list, and before the drywall goes up. Those two things tell Micah how many circuits the room needs.",
      },
      {
        q: "My panel has no open slots. Do I need a new one?",
        a: "Not always. It depends on the panel's size, make and age, and on what you are adding. Text a photo with the panel door open to (508) 622-5919 and ask.",
      },
      {
        q: "Do you cover Chartley as well as Norton Center?",
        a: "Yes, both, and everything in between. Use the form above or call (508) 622-5919, Monday through Saturday, 7am to 7pm.",
      },
    ],
    metaTitle: "Electrician in Norton, MA | Powered Up LLC | Remodels & Panels",
    metaDescription:
      "Licensed, owner-operated electrician for Norton, MA. Kitchen and bath wiring, panel upgrades, EV chargers and repairs, permit pulled for you. Call (508) 622-5919.",
  },
  {
    // Local facts and their sources: lib/townDetails.ts. heroPhoto is the share image only.
    slug: "berkley",
    townName: "Berkley",
    townFull: "Berkley, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Berkley, MA.",
    heroSub:
      "Car chargers, additions and new homes in Berkley, wired by Micah Gentile of Powered Up in Taunton.",
    heroPhoto: "/photos/work-tesla-charger-install.jpg",
    bodyParagraphs: [
      "An addition is more than a few new outlets. The rooms you add bring their own heating, cooling and lighting, and all of it lands on a panel that was chosen for the house as it used to be.",
      "So write down everything you expect to run, including what you might buy in a few years. A second refrigerator, a heat pump and a car charger add up quickly. Micah can then quote the new circuits and any panel upgrade as one job.",
      "Building from scratch? Walk the plans room by room and mark where the bed, the desk and the television will go. Outlets and switches are easy to move on paper.",
    ],
    housingNotes:
      "Powered Up was founded in Taunton in 2024. It is licensed and insured in Massachusetts, and Micah does the work himself.",
    faqs: [
      {
        q: "What should I send for an EV charger quote?",
        a: "Text (508) 622-5919 with a photo of the panel, door open, and one of where you park. Add the make of the car and a rough distance between the two spots.",
      },
      {
        q: "Do you wire new houses in Berkley?",
        a: "Yes, whole houses and additions. Email the plans to micah.gentile@poweredbymicah.com as early as you can so outlet, lighting and panel locations are settled before framing is closed in.",
      },
      {
        q: "Will my panel handle a Level 2 charger?",
        a: "Micah works that out during the quote from the panel's size and what is already on it. When it falls short, he can quote a panel upgrade along with the charger.",
      },
    ],
    metaTitle: "Electrician in Berkley, MA | Powered Up LLC | EV Chargers & Additions",
    metaDescription:
      "Licensed, insured electrician for Berkley, MA. EV chargers, additions, new home wiring, panel upgrades and repairs. Free estimates. Call (508) 622-5919.",
  },
  {
    // Local facts and their sources: lib/townDetails.ts. heroPhoto is the share image only.
    slug: "dighton",
    townName: "Dighton",
    townFull: "Dighton, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Dighton, MA.",
    heroSub:
      "Old wiring, old panels and the rooms that never had enough outlets. Powered Up rewires and repairs Dighton homes, and the owner does the electrical work himself.",
    heroPhoto: "/photos/work-finished-service.jpg",
    bodyParagraphs: [
      "Owning an older home in Dighton can mean living with somebody else's electrical decisions. Two-prong outlets, extension cords behind the couch and a fuse box nobody wants to touch are common signs that it is time for a look.",
      "Knob-and-tube and early aluminum wiring do not always mean gutting the house. Ask which circuits are still live on the old wiring, which should be replaced first and which can wait, and plan the work in that order.",
      "If you are buying, ask before you close. A photo of the panel and the inspector's notes are enough to start talking about what an upgrade would involve.",
    ],
    housingNotes:
      "Free estimates, with full general liability insurance on every job. Call or text (508) 622-5919 and Micah is the one who answers for the work.",
    faqs: [
      {
        q: "How do I know if my house has knob-and-tube wiring?",
        a: "Look for white porcelain knobs and tubes along the joists in an unfinished basement or attic. Leave it alone if you find it, take a picture from where you stand, and text it to (508) 622-5919.",
      },
      {
        q: "Can you replace a fuse box?",
        a: "Yes. Micah installs new breaker panels at 100A, 200A and 400A. The right size depends on what the house runs now and what you plan to add.",
      },
      {
        q: "Do you go to North Dighton and Segreganset?",
        a: "Yes, and South Dighton too. We work across the whole town.",
      },
    ],
    metaTitle: "Electrician in Dighton, MA | Powered Up LLC | Old-House Wiring",
    metaDescription:
      "Licensed electrician for Dighton, MA. Knob-and-tube and aluminum wiring, fuse box and panel replacement, repairs and lighting. Free estimates. Call (508) 622-5919.",
  },
  {
    // Local facts and their sources: lib/townDetails.ts. heroPhoto is the share image only.
    slug: "lakeville",
    townName: "Lakeville",
    townFull: "Lakeville, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Lakeville, MA.",
    heroSub:
      "Battery backup, service upgrades and outdoor lighting for Lakeville homes, from a licensed electrician who does his own work.",
    heroPhoto: "/photos/work-solar-enphase.jpg",
    bodyParagraphs: [
      "When the lights go out in Lakeville, what stops working first at your house? For a home on a private well, the answer may be the water. That is the kind of thing to think through before you choose a backup system.",
      "Micah installs Enphase battery backup. Before you call, sort your circuits into two lists: what must stay on and what can wait. Mention any big loads you plan to add, because they change both the battery and the panel.",
      "Outdoor lighting is the smaller project people put off. Walk the driveway, the steps and the path to the water after dark, and mark where you slow down. Those are the spots to light.",
    ],
    housingNotes:
      "Licensed and insured in Massachusetts, open Monday through Saturday from 7am to 7pm, with free estimates.",
    // Utility answer: https://www.mass.gov/service-details/massachusetts-municipally-owned-electric-companies
    faqs: [
      {
        q: "What can a home battery keep running?",
        a: "That depends on how many batteries you install and what you connect to them. A sensible list to start from is the refrigerator, the heating system, a well pump, some lights and the internet.",
      },
      {
        q: "Is all of Lakeville on Middleborough Gas & Electric?",
        a: "Don't count on it. Some addresses are, so look at your own bill. Have it handy when you ask about a service upgrade.",
      },
      {
        q: "Do you put in outdoor and pathway lights?",
        a: "Yes. Tell us which areas are dark and whether there is already an outdoor outlet nearby, and we'll price it from there.",
      },
    ],
    metaTitle: "Electrician in Lakeville, MA | Powered Up LLC | Backup & Upgrades",
    metaDescription:
      "Licensed electrician for Lakeville, MA. Enphase battery backup, service and panel upgrades, outdoor lighting, EV chargers and repairs. Call (508) 622-5919.",
  },
  {
    // Local facts and their sources: lib/townDetails.ts. heroPhoto is the share image only.
    slug: "kingston",
    townName: "Kingston",
    townFull: "Kingston, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Kingston, MA.",
    heroSub:
      "Big plans for the house? Remodel wiring, better lighting and repairs in Kingston, done by the owner of the company.",
    heroPhoto: "/photos/work-panel-install-03.jpg",
    bodyParagraphs: [
      "In a compact house, every outlet counts. One bathroom circuit ends up feeding a hair dryer, a space heater and the hallway, and the kitchen counter has a power strip where a second receptacle should be.",
      "A remodel is the chance to sort that out. Stand in the room and list what you plug in, where you plug it in, and which switch you always reach for in the wrong place. That list is more useful to an electrician than a floor plan with nothing marked on it.",
      "Lighting deserves the same thought. A low ceiling can make a hanging fixture awkward, so ask about recessed or wall lights before you buy anything. Micah Gentile wires all of it, and he also finds and fixes the dead outlets and tripping breakers that a remodel tends to uncover.",
    ],
    housingNotes:
      "You can have a free estimate without committing to anything. A Massachusetts license and full general liability insurance stand behind every job.",
    faqs: [
      {
        q: "Can you rewire just one room in Kingston?",
        a: "Yes. A kitchen or bath on its own is a normal project. Mention any other rooms that share its breakers, since those may need a look at the same time.",
      },
      {
        q: "Should I buy the light fixtures before I call?",
        a: "Wait if you can. Send a picture of the ceiling and the fixture you like to (508) 622-5919 first, so you find out whether it suits the spot.",
      },
      {
        q: "Do you work out at Rocky Nook?",
        a: "Yes, and around Kingston Center and Silver Lake as well. If parking is tight on your street, tell us when you book.",
      },
    ],
    metaTitle: "Electrician in Kingston, MA | Powered Up LLC | Remodels & Lighting",
    metaDescription:
      "Owner-operated, licensed electrician for Kingston, MA. Kitchen and bath wiring, lighting, repairs and panel upgrades, with the permit pulled. Call (508) 622-5919.",
  },
  {
    // Local facts and their sources: lib/townDetails.ts. heroPhoto is the share image only.
    slug: "pembroke",
    townName: "Pembroke",
    townFull: "Pembroke, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Pembroke, MA.",
    heroSub:
      "Heat pumps, car chargers and the service to run them. Powered Up upgrades electrical panels in Pembroke, with one licensed electrician on the job from start to finish.",
    heroPhoto: "/photos/work-service-upgrade-white.jpg",
    bodyParagraphs: [
      "Switching from oil to a heat pump, or from gas to electric driving, moves a lot of energy use onto one box in the basement. In Pembroke, start with that box before you sign for the equipment.",
      "Look at the number on the main breaker. If it says 100, you may be able to add one large load, or you may not. The answer comes from adding up what the house already draws, which is part of working out a quote.",
      "Moving to 200A or 400A service can involve the meter and the cable from the street as well as the panel. Ask what the whole job covers, how long the power will be off, and what you should unplug beforehand.",
    ],
    housingNotes:
      "Micah answers the phone himself, Monday to Saturday between 7am and 7pm, and most quotes come back within a day.",
    faqs: [
      {
        q: "Should the panel or the heat pump come first?",
        a: "Get the panel checked first. Your heating contractor can give you the electrical requirements for the unit. Forward those to Micah and he can quote the circuit and any upgrade together.",
      },
      {
        q: "What does 200A service mean?",
        a: "It is the most current your electrical service is built to carry at once. Many older houses have 100A. A bigger number gives you room for large equipment, not lower bills.",
      },
      {
        q: "Do you cover Bryantville and North Pembroke?",
        a: "Yes, along with East Pembroke and the streets around the ponds.",
      },
    ],
    metaTitle: "Electrician in Pembroke, MA | Powered Up LLC | 200A Service Upgrades",
    metaDescription:
      "Licensed electrician in Pembroke, MA for 200A and 400A service upgrades, EV chargers, heat pump circuits and wiring repair. Free estimates. Call (508) 622-5919.",
  },
  {
    // Local facts and their sources: lib/townDetails.ts. heroPhoto is the share image only.
    slug: "hanover",
    townName: "Hanover",
    townFull: "Hanover, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Hanover, MA.",
    heroSub:
      "Federal Pacific, Zinsco and tired old panels replaced in Hanover. Aluminum wiring and nagging electrical faults, too.",
    heroPhoto: "/photos/work-panel-install-02.jpg",
    bodyParagraphs: [
      "Some panels are worth replacing because of the name on the door. Federal Pacific, often marked Stab-Lok, and Zinsco are the two to look for. If you see either in your Hanover house, take a picture of the label and get a quote on a new one.",
      "Aluminum branch wiring is the other thing to check, mostly in houses from the late 1960s and early 1970s. The printing on the cable jacket, where you can see it in a basement or attic, may say AL or ALUMINUM. Leave the outlets closed and let an electrician confirm it.",
      "Selling or insuring the house? Those same items tend to turn up in the paperwork. Pass along the exact wording from the report, because it tells Micah which part of the system someone was worried about.",
    ],
    housingNotes:
      "Powered Up is a Black-owned small business, licensed and insured in Massachusetts. The person giving you the price is the person opening the panel.",
    faqs: [
      {
        q: "How do I tell what brand my panel is?",
        a: "Open the outer door only and read the label or the lettering on the breakers. Never take off the metal cover behind it. If the label is gone, a clear photo is a good place to start.",
      },
      {
        q: "Does aluminum wiring have to be torn out?",
        a: "Not necessarily. Repairing the connections is sometimes an option, and replacing the circuits is another. Which one fits depends on its condition and on what your insurer will accept.",
      },
      {
        q: "Can you look at an inspection report before I buy in Hanover?",
        a: "Yes. Email the electrical pages to micah.gentile@poweredbymicah.com with your closing date, and say which repairs you want priced.",
      },
    ],
    metaTitle: "Electrician in Hanover, MA | Powered Up LLC | Panel Replacement",
    metaDescription:
      "Licensed electrician in Hanover, MA. Federal Pacific and Zinsco panel replacement, aluminum wiring, troubleshooting and EV chargers. Call (508) 622-5919.",
  },
  {
    // Local facts and their sources: lib/townDetails.ts. heroPhoto is the share image only.
    slug: "norwell",
    townName: "Norwell",
    townFull: "Norwell, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Norwell, MA.",
    heroSub:
      "Additions, new homes and the lights outside them. Powered Up wires Norwell projects from the first rough-in to the final inspection.",
    heroPhoto: "/photos/work-400a-install.jpg",
    bodyParagraphs: [
      "Construction runs on sequence. In Norwell the wiring has to be seen by an inspector while the walls are open, and again when the job is done, so the electrician belongs on the calendar next to the framer and the plasterer.",
      "If you are the one running the project, share three dates with Micah: when framing ends, when insulation arrives and when you hope to move in. He can plan the rough-in between the first two.",
      "Outside, decide early whether you want lights along a walk, a post lamp or power at a detached garage. Cable that has to cross the yard is much easier to bury before the lawn and the paving go down.",
    ],
    housingNotes:
      "No subcontractors: one licensed electrician does the wiring, and full general liability insurance covers every job.",
    faqs: [
      {
        q: "Can you work alongside my builder in Norwell?",
        a: "Yes. Put us in touch and send the drawings. Micah quotes the electrical portion, does the wiring himself and coordinates its inspections.",
      },
      {
        q: "What gets decided at rough-in?",
        a: "Where every box, cable and switch leg goes. Walk the framed rooms with your furniture in mind before that day, because changes after the drywall cost more.",
      },
      {
        q: "Do you run power to a detached garage?",
        a: "Yes. Say what will be in there, whether that is a door opener and lights or a workshop and a car charger. The two need very different feeds.",
      },
    ],
    metaTitle: "Electrician in Norwell, MA | Powered Up LLC | Additions & New Homes",
    metaDescription:
      "Licensed, insured electrician for Norwell, MA. Additions, new construction wiring, outdoor lighting and panel upgrades, inspections coordinated. Call (508) 622-5919.",
  },
  {
    // Local facts and their sources: lib/townDetails.ts. heroPhoto is the share image only.
    slug: "marshfield",
    townName: "Marshfield",
    townFull: "Marshfield, MA",
    heroTitle: "Licensed Electrician in",
    heroTitleHighlight: "Marshfield, MA.",
    heroSub:
      "Electrical work for a town on the ocean. Battery backup, service replacement and rewiring in Marshfield, from the beach streets to the hills.",
    heroPhoto: "/photos/work-solar-enphase.jpg",
    bodyParagraphs: [
      "Salt air and electrical equipment do not get along. If your Marshfield house is near the beach, look over the meter socket, the outdoor outlets and any exterior lights once a year. Rust streaks, a cover that no longer closes or green crust on metal parts are all worth a photo and a call.",
      "Height matters as well. A panel, an outlet or a battery on a low basement wall is in a poor spot if water ever gets in. When equipment is due for replacement anyway, ask whether it can go somewhere higher.",
      "For outages, Micah installs Enphase battery backup. It has no fuel to store and no engine to start. How long it lasts depends on what you ask it to carry, so begin with the few circuits you would truly miss.",
    ],
    housingNotes:
      "Estimates are free. Call or text (508) 622-5919, Monday through Saturday, and you get Micah, the licensed owner.",
    faqs: [
      {
        q: "Water got near my panel. What should I do?",
        a: "Don't touch it, and don't step into water or onto a wet floor to reach it. If you see sparks or smoke, get out and call 911. Otherwise, ask the electric company to shut off power to the house, then call an electrician before anything is switched back on.",
      },
      {
        q: "Where can a home battery be installed?",
        a: "It depends on the space, the clearances the maker asks for and the flood risk at your address. Text a few photos of the basement, the garage and the outside wall near the meter to get the conversation going.",
      },
      {
        q: "Do you work in Brant Rock, Ocean Bluff and Green Harbor?",
        a: "Yes, plus Rexhame, Fieldston, Marshfield Hills and the rest of town. If the house is seasonal, let us know when someone can open it up.",
      },
    ],
    metaTitle: "Electrician in Marshfield, MA | Powered Up LLC | Coastal Homes",
    metaDescription:
      "Licensed electrician for Marshfield, MA. Enphase battery backup, service and panel replacement, rewiring and outdoor electrical repairs. Call (508) 622-5919.",
  },
];

/** Menu order: Taunton (home town) first, then A to Z. */
export const townsForMenu: Town[] = [
  ...towns.filter((t) => t.slug === "taunton"),
  ...towns.filter((t) => t.slug !== "taunton").sort((a, b) => a.townName.localeCompare(b.townName)),
];
