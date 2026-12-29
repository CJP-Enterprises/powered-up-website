// Sourced local facts and the credited town photo for each town page.
// Kept out of lib/towns.ts because the header menu (a client component) imports that file.
// Every fact carries its source URL in a comment (vault sops/town-pages.md §1). Links on the
// page go to the town's own office page only; no office phone, address, fee or code citation.
// Town photos show the place, never our work. Files: public/photos/towns/<slug>.webp.

export type TownFact = {
  title: string;
  body: string;
  link?: { href: string; label: string };
};

export type TownDetails = {
  slug: string;
  photo: { src: string; alt: string; credit: string; source: string; position?: string };
  facts: TownFact[];
  faqs: Array<{ q: string; a: string }>;
};

export const townDetails: TownDetails[] = [
  {
    slug: "taunton",
    photo: {
      src: "/photos/towns/taunton.webp",
      alt: "Taunton Green in Taunton, MA",
      // CC0 1.0, taken November 2017
      credit: "Daderot, CC0 1.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Taunton_Green_-_Taunton,_Massachusetts_-_DSC01848.jpg",
      position: "70% 60%",
    },
    facts: [
      {
        // https://www.taunton-ma.gov/169/Online-Building-Permits
        // https://www.taunton-ma.gov/167/Downloadable-Forms
        title: "Permits go through Permit Eyes",
        body: "Taunton takes permit applications online through a system called Permit Eyes, and still accepts them in person. Micah pulls the electrical permit for your job, so you don't have to learn the system.",
        link: { href: "https://www.taunton-ma.gov/169/Online-Building-Permits", label: "City of Taunton online permits" },
      },
      {
        // https://www.taunton-ma.gov/166/Building-Department
        title: "Who schedules the inspection",
        body: "Electrical inspections in the city are scheduled through the Building Department's business office. We coordinate that visit as part of the job.",
        link: { href: "https://www.taunton-ma.gov/166/Building-Department", label: "Taunton Building Department" },
      },
      {
        // https://en.wikipedia.org/wiki/Taunton,_Massachusetts
        title: "Your power comes from TMLP",
        body: "Taunton has its own municipal electric utility, the Taunton Municipal Lighting Plant. It also serves Berkley and Raynham. Asking about a service upgrade or an EV charger? Text us a photo of your meter and panel to start.",
      },
      {
        // https://en.wikipedia.org/wiki/Taunton,_Massachusetts
        title: "Homes near the rivers",
        body: "The Mill River and the Three Mile River both feed the Taunton River here. If your basement near the water has ever been wet, say so when you call, so we can look at where the panel and outlets sit.",
      },
    ],
    faqs: [
      {
        // https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXX/Chapter143/Section3L
        q: "When does the electrical permit for a Taunton job have to be filed?",
        a: "State law says the application goes to the Inspector of Wires before the work starts, or within five days after it starts. Once the work is finished, the installer notifies the inspector in writing. Micah handles both ends of that.",
      },
    ],
  },
  {
    slug: "raynham",
    photo: {
      src: "/photos/towns/raynham.webp",
      alt: "Johnson's Pond in Raynham, MA",
      credit: "Emw, CC BY-SA 3.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Johnson%27s_Pond;_Raynham,_MA;_viewed_from_southeast.JPG",
      position: "80% 80%",
    },
    facts: [
      {
        // https://www.town.raynham.ma.us/building-department
        // https://www.town.raynham.ma.us/building-department/files/electrical-permit-application
        title: "One office for the permit",
        body: "The Raynham Building Department lists the town's Electrical Inspector and posts the electrical permit application on its page. We fill it out, pull the permit and coordinate the inspection.",
        link: { href: "https://www.town.raynham.ma.us/building-department", label: "Raynham Building Department" },
      },
      {
        // https://www.mass.gov/doc/taunton-ar-2025/download
        // https://en.wikipedia.org/wiki/Taunton,_Massachusetts
        title: "Raynham is on Taunton's utility",
        body: "Raynham is served by the Taunton Municipal Lighting Plant (TMLP), the same municipal utility Taunton uses. If you moved from a town with a different power company, that is the name to look for on your bill.",
      },
      {
        // https://en.wikipedia.org/wiki/Raynham,_Massachusetts
        title: "Routes 44, 104 and 138",
        body: "All three roads pass through town, which also has a village called Raynham Center. Put your street and the nearest of those routes in the form notes and Micah will know where he is headed.",
      },
      {
        // https://en.wikipedia.org/wiki/Raynham,_Massachusetts
        title: "River country",
        body: "The Taunton River and the Forge River, also called the Two Mile River, both run through Raynham. For outdoor lighting or a buried line to a shed, tell us if part of your yard stays wet. It helps us plan the route.",
      },
    ],
    faqs: [
      {
        // https://www.mass.gov/doc/taunton-ar-2025/download
        q: "Is Raynham on TMLP or a different electric company?",
        a: "TMLP. The Taunton Municipal Lighting Plant is the municipal electric utility for Raynham as well as Taunton.",
      },
    ],
  },
  {
    slug: "bridgewater",
    photo: {
      src: "/photos/towns/bridgewater.webp",
      alt: "Central Square in Bridgewater, MA",
      credit: "Kenneth C. Zirkel, CC BY-SA 4.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Bridgewater_Central_Square,_Massachusetts.jpg",
      position: "30% 45%",
    },
    facts: [
      {
        // https://www.bridgewaterma.gov/services/building/index.php
        title: "No permit card, no work",
        body: "Bridgewater's building page is blunt about it: a permit card must be in hand before any work may begin. We build that step into the schedule instead of promising a start date the town won't allow.",
        link: { href: "https://www.bridgewaterma.gov/services/building/index.php", label: "Bridgewater Building Department" },
      },
      {
        // https://www.bridgewaterma.gov/services/permits_licenses/index.php
        // https://www.bridgewaterma.gov/services/building/index.php ("must apply online")
        title: "The application is online",
        body: "The town asks contractors and homeowners to apply online. Electrical, building, plumbing, gas and trench permits all use the same system, which matters on a remodel where several trades need one.",
        link: { href: "https://www.bridgewaterma.gov/services/permits_licenses/index.php", label: "Bridgewater permits and licenses" },
      },
      {
        // https://en.wikipedia.org/wiki/Bridgewater,_Massachusetts
        title: "Neighborhoods we mean by Bridgewater",
        body: "Stanley, Scotland Park, Pratt Town, Paper Mill Village and South Bridgewater, plus the streets around Central Square. Route 104 runs by the square and Route 18 sits north of the center.",
      },
      {
        // https://en.wikipedia.org/wiki/Bridgewater,_Massachusetts
        title: "Lake Nippenicket and the swamp",
        body: "The town lies along the Taunton River, Lake Nippenicket is its largest pond, and part of the Hockomock Swamp wildlife area is on the western side. If your lot is low or wet, mention it before we price underground wiring or yard lights.",
      },
    ],
    faqs: [
      {
        // https://www.bridgewaterma.gov/services/building/index.php
        q: "Can electrical work in Bridgewater start before the permit is issued?",
        a: "No. The town says a permit card must be in hand before any work begins, and starting without one can mean a penalty. Micah applies for the permit first and schedules your job around it.",
      },
    ],
  },
  {
    slug: "easton",
    photo: {
      src: "/photos/towns/easton.webp",
      alt: "Oakes Ames Memorial Hall and Ames Free Library in North Easton, MA",
      credit: "Daderot, CC BY-SA 3.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Oakes_Ames_Memorial_Hall_and_Ames_Free_Library_(North_Easton,_MA).JPG",
      position: "60% 50%",
    },
    facts: [
      {
        // https://www.easton.ma.us/departments/building_inspector/index.php
        title: "New inspection hours for 2027",
        body: "From January 1, 2027, Easton's electrical inspections run Monday through Thursday, 10am to 1pm. That is a short window, so we plan the finish of your job around it.",
        link: { href: "https://www.easton.ma.us/departments/building_inspector/index.php", label: "Easton Inspectional Services" },
      },
      {
        // https://www.easton.ma.us/departments/building_inspector/index.php
        title: "Permits come from Inspectional Services",
        body: "Electrical permits are issued by Easton's Inspectional Services office through its online permitting program. We apply, then coordinate the inspection.",
      },
      {
        // https://www.easton.ma.us/newsdetail_T1_R912.php
        // https://www.easton.ma.us/newsdetail_T1_R1093.php
        title: "National Grid territory",
        body: "The town's outage notices send residents to National Grid. If the whole house is dark, check for an outage with them first. If only part of the house is out, call us and we'll help you work out which side the problem is on.",
      },
      {
        // https://en.wikipedia.org/wiki/Easton,_Massachusetts
        title: "From Furnace Village to Eastondale",
        body: "Easton is a town of villages: Easton Center, Easton Green, Eastondale, Five Corners, Furnace Village and more, tied together by Routes 106, 123 and 138. North Easton also holds the H. H. Richardson Historic District.",
      },
    ],
    faqs: [
      {
        // https://www.easton.ma.us/departments/building_inspector/index.php
        q: "What days does Easton do electrical inspections?",
        a: "From January 1, 2027, the town lists electrical inspections Monday through Thursday, 10am to 1pm. We coordinate the visit once the permit is issued and the work is ready.",
      },
    ],
  },
  {
    slug: "middleborough",
    photo: {
      src: "/photos/towns/middleborough.webp",
      alt: "Centre Street in Middleborough, MA",
      credit: "John Phelan, CC BY 3.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Centre_Street,_Middleborough_MA.jpg",
      position: "40% 55%",
    },
    facts: [
      {
        // https://middleboroughma.gov/DocumentCenter/View/4974/Middleborough-Permitting-Guide (dated February 2023)
        // https://www.middleboroughma.gov/185/Forms-Documents
        title: "A wiring permit, filed first",
        body: "Middleborough calls it a Wiring Permit Application. The town's permitting guide wants it filed before the work starts, and the work done by a Massachusetts-licensed electrician with insurance. Micah is licensed and insured, and he files the application for you.",
        link: { href: "https://www.middleboroughma.gov/185/Forms-Documents", label: "Middleborough forms and documents" },
      },
      {
        // https://www.mass.gov/info-details/massachusetts-municipally-owned-electric-companies
        // https://www.mass.gov/doc/middleborough-ar-2025/download
        title: "The town runs its own electric company",
        body: "Middleborough Gas & Electric is a municipal utility that serves Middleborough and Lakeville. Have a recent bill handy when you ask about a service upgrade or an EV charger.",
      },
      {
        // https://en.wikipedia.org/wiki/Middleborough,_Massachusetts
        // https://middleboroughma.gov/DocumentCenter/View/375/Community-Development-Plan-2004-PDF
        title: "Many villages, one town",
        body: "Middleborough Center is the main village and South Middleboro sits along Route 28. The town's own plan also names North Middleborough, The Green, Eddyville, Warrentown and Rock Village. Tell us which one you are in when you book.",
      },
      {
        // https://en.wikipedia.org/wiki/Middleborough,_Massachusetts
        title: "Rivers, ponds and wet ground",
        body: "The Taunton and Nemasket Rivers run through town, and Assawompset, Pocksha and Great Quittacas ponds sit on the Lakeville line. For a detached garage or yard lighting, let us know where the ground stays wet before a trench is planned.",
      },
    ],
    faqs: [],
  },
  {
    slug: "brockton",
    photo: {
      src: "/photos/towns/brockton.webp",
      alt: "Aerial view of downtown Brockton, MA",
      credit: "Quintin Soloviev, CC BY 4.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Brockton,_Massachusetts.jpg",
      position: "65% 50%",
    },
    facts: [
      {
        // https://brockton.gov/city-departments/building/
        title: "What needs a wiring permit",
        body: "Brockton's Building Department says its Electrical (Wiring) Permit applies to new wiring, electrical upgrades and fixture installations. Its staff also does the city's electrical inspections. Micah pulls the permit and coordinates the visit.",
        link: { href: "https://brockton.gov/city-departments/building/", label: "Brockton Building Department" },
      },
      {
        // https://brockton.gov/city-departments/building/
        title: "The wiring inspector's day ends at 3pm",
        body: "The city lists the wiring inspector's hours as 7am to 3pm, Monday through Friday. If you rent out a unit or work days, sort out who can open the door before the inspection is booked.",
      },
      {
        // https://brockton.gov/city-departments/building/ (National Grid under Utilities)
        // https://brockton.gov/news/community-electricity-program/
        title: "National Grid, and a city program in the works",
        body: "National Grid is the electric utility here. The city is also developing a community electricity program, which it describes as a vetted alternative to National Grid's default supply. Check the city's page for where it stands.",
        link: { href: "https://brockton.gov/news/community-electricity-program/", label: "Brockton community electricity program" },
      },
      {
        // https://en.wikipedia.org/wiki/Brockton,_Massachusetts
        // https://brockton.gov/city-departments/planning/planning-the-future/
        title: "Montello, Campello, Lovett Brook",
        body: "Montello and Campello are villages within the city, each with its own commuter rail station. Lovett Brook is in the northwest, where Routes 24 and 27 meet. Name yours in the form notes with the street.",
      },
    ],
    faqs: [
      {
        // https://brockton.gov/city-departments/building/
        q: "Does a new light fixture need a permit in Brockton?",
        a: "The city lists fixture installations under its Electrical (Wiring) Permit, along with new wiring and electrical upgrades. Micah pulls the permits for the work he does.",
      },
    ],
  },
  {
    slug: "sharon",
    photo: {
      src: "/photos/towns/sharon.webp",
      alt: "Sharon town center in Sharon, MA",
      credit: "Marc N. Belanger, public domain, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Sharon_MA_Town_Center.jpg",
      position: "22% 45%",
    },
    facts: [
      {
        // https://www.sharonma.gov/1222/Building-Division
        title: "Inspections three mornings a week",
        body: "Sharon does electrical inspections on Monday, Wednesday and Friday, 7am to 10am, by appointment only. The Electrical Inspector does not keep office hours. Micah coordinates the appointment as part of your job.",
        link: { href: "https://www.sharonma.gov/1222/Building-Division", label: "Sharon Building Division" },
      },
      {
        // https://www.sharonma.gov/1222/Building-Division (links the PDF below; its text was not read, so no requirement is stated)
        // https://www.sharonma.gov/DocumentCenter/View/515/Energy-Storage-Systems-Installation-Requirements-PDF
        title: "Battery storage has its own town document",
        body: "The Building Division publishes installation requirements for energy storage systems. If battery backup is on your list, look it over while you are still planning.",
        link: {
          href: "https://www.sharonma.gov/DocumentCenter/View/515/Energy-Storage-Systems-Installation-Requirements-PDF",
          label: "Sharon energy storage requirements (PDF)",
        },
      },
      {
        // https://www.sharonma.gov/1244/Stretch-Energy-Code
        title: "A Stretch Energy Code town",
        body: "Town Meeting voted in May 2017 to adopt the Stretch Energy Code, including its future editions. Building new or adding on? Ask the Building Division what it means for your plans before the electrical layout is final.",
        link: { href: "https://www.sharonma.gov/1244/Stretch-Energy-Code", label: "Sharon Stretch Energy Code" },
      },
      {
        // https://en.wikipedia.org/wiki/Sharon,_Massachusetts
        title: "From Post Office Square to Lake Massapoag",
        body: "Sharon's First Historic District follows North Main Street from Post Office Square to School Street, and Lake Massapoag is one of the town's most prominent features. We cover all of it, so just give us your street when you book.",
      },
    ],
    faqs: [],
  },
  {
    slug: "mansfield",
    photo: {
      src: "/photos/towns/mansfield.webp",
      alt: "North Main Street in Mansfield, MA",
      credit: "John Phelan, CC BY-SA 4.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:North_Main_Street,_Mansfield_MA.jpg",
      position: "72% 35%",
    },
    facts: [
      {
        // https://www.mansfieldelectric.com/1200/Residential-Service
        title: "The town owns the electric company",
        body: "Mansfield Electric is one of 41 public power utilities in Massachusetts, and it serves every residential customer in town. Keep a recent bill handy when you ask about a service upgrade.",
        link: { href: "https://www.mansfieldelectric.com/1200/Residential-Service", label: "Mansfield Electric residential service" },
      },
      {
        // https://www.mansfieldelectric.com/1206/Energy-Star-Appliance-Rebates
        title: "Look up the charger rebate first",
        body: "Mansfield Electric has published rebate forms for EV chargers and heat pumps. Check the current year's terms on its page before you count on money back.",
        link: { href: "https://www.mansfieldelectric.com/1206/Energy-Star-Appliance-Rebates", label: "Mansfield Electric rebates" },
      },
      {
        // https://www.mansfieldelectric.com/1219/No-Cost-Home-Energy-Assessment
        title: "A free look at your energy use",
        body: "The utility works with Energy New England on no-cost home energy assessments that cover heating, lighting, weatherization and rebates. It is worth doing before you size a panel around new heating equipment.",
        link: { href: "https://www.mansfieldelectric.com/1219/No-Cost-Home-Energy-Assessment", label: "Home energy assessment" },
      },
      {
        // https://www.mansfieldma.com/270/Building-Permits
        title: "Permits on a screen or on paper",
        body: "The Building Department offers online permitting, and the instructions for scheduling an inspection are inside that same portal. Paper copies can still be requested at Town Hall.",
        link: { href: "https://www.mansfieldma.com/270/Building-Permits", label: "Mansfield building permits" },
      },
      {
        // https://en.wikipedia.org/wiki/Mansfield,_Massachusetts
        title: "Which part of town?",
        body: "We cover East Mansfield, Whiteville, Ginty Corner, Mansfield Center and the rest of town. Add your street in the project notes when you book.",
      },
    ],
    faqs: [],
  },
  {
    slug: "foxborough",
    photo: {
      src: "/photos/towns/foxborough.webp",
      alt: "Aerial view of downtown Foxborough, MA",
      credit: "Quintin Soloviev, CC BY 4.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Foxborough,_Massachusetts.jpg",
      position: "18% 45%",
    },
    facts: [
      {
        // https://www.foxboroughma.gov/departments/inspections
        title: "Inspections happen late in the day",
        body: "Foxborough's Electrical Inspector lists inspection hours of 3pm to 5pm, Monday through Friday. That suits people who get home mid-afternoon. If you work later, line up someone to be at the house.",
        link: { href: "https://www.foxboroughma.gov/departments/inspections", label: "Foxborough Inspections Department" },
      },
      {
        // https://www.foxboroughma.gov/departments/inspections
        title: "An hour for questions",
        body: "The same page gives the Electrical Inspector's office hours as 2pm to 3pm, right before the inspection rounds. That is the time to reach the inspector with a question about your own house.",
      },
      {
        // https://www.foxboroughma.gov/departments/inspections
        title: "The permit portal changed in 2023",
        body: "Foxborough has had a new online permitting portal since May 1, 2023. Micah pulls the electrical permit for your job and coordinates the inspection.",
      },
      {
        // https://en.wikipedia.org/wiki/Foxborough,_Massachusetts
        title: "Old names you may still hear",
        body: "Quaker Hill is in South Foxborough, and Lakeview, also called Donkeyville, is in West Foxborough. They are historical names, so give us the street as well.",
      },
    ],
    faqs: [
      {
        // https://www.foxboroughma.gov/departments/inspections
        q: "What time are electrical inspections in Foxborough?",
        a: "The town lists 3pm to 5pm, Monday through Friday, for the Electrical Inspector. We pull the permit and coordinate the visit.",
      },
    ],
  },
  // Home-age figures below (Norton, Berkley, Dighton, Lakeville, Plymouth) are computed from Census
  // ACS 2020-2024 5-year table B25034, https://data.census.gov/table/ACSDT5Y2024.B25034 , read through
  // https://api.censusreporter.org/1.0/data/show/latest?table_ids=B25034&geo_ids=060%7C05000US25005,060%7C05000US25023
  // They are survey estimates of housing units, so the copy says "about".
  {
    slug: "norton",
    photo: {
      src: "/photos/towns/norton.webp",
      alt: "Town Common in Norton, MA",
      credit: "Marc N. Belanger, public domain, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Norton_Town_Common.jpg",
      position: "85% 35%",
    },
    facts: [
      {
        // https://www.nortonma.gov/283/Online-Permitting
        title: "Every sign-off has to be in",
        body: "Norton takes electrical permit applications online, and its Building Department issues them. The town does not treat a permit as officially submitted until all the sign-offs are approved, so sending the form is only the first step.",
        link: { href: "https://www.nortonma.gov/283/Online-Permitting", label: "Norton online permitting" },
      },
      {
        // https://www.nortonma.gov/Faq.aspx?QID=99
        title: "Inspections need 24 hours' notice",
        body: "The licensed electrician calls the department to request the inspection, and it requires a 24-hour notice. If you are the one opening the door, tell Micah which days you can be home.",
        link: { href: "https://www.nortonma.gov/Faq.aspx?QID=99", label: "Norton electrical inspection FAQ" },
      },
      {
        // Census ACS B25034, see the note above "norton"
        title: "The 1980s were the big decade",
        body: "Census estimates show more of Norton's homes went up in the 1980s than in any other single decade. About 46% are older than that, and about 11% date from 1939 or earlier. When you call, tell us roughly when your house was built and whether the panel was ever changed.",
      },
      {
        // https://en.wikipedia.org/wiki/Norton,_Massachusetts
        title: "Norton Center, Chartley and the water",
        body: "Norton Center and Chartley are the two villages, and Routes 123 and 140 and I-495 all cross the town. The Wading River, the Canoe River, Norton Reservoir and Winnecunnet Pond are here too. If your street is one that maps get wrong, give us the nearest of those.",
      },
    ],
    faqs: [
      {
        // https://www.nortonma.gov/Faq.aspx?QID=99
        q: "Does electrical work in Norton have to be done by a licensed electrician?",
        a: "The town's own FAQ says state law requires anyone performing electrical work to be licensed by the state. Micah is a licensed Massachusetts electrician, and he does the work himself.",
      },
    ],
  },
  {
    slug: "berkley",
    photo: {
      src: "/photos/towns/berkley.webp",
      alt: "Berkley Town Hall in Berkley, MA",
      credit: "Kenneth C. Zirkel, CC BY-SA 4.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Berkley_(Massachusetts)_Town_Hall.jpg",
      position: "80% 5%",
    },
    facts: [
      {
        // https://townofberkleyma.gov/building-inspector/
        // https://townofberkleyma.gov/wp-content/uploads/2026/08/wiring_permits_-_Town-of-Berkley.pdf (names the Inspector of Wires)
        title: "Where the permit form lives",
        body: "Berkley keeps its Electrical Permit with the other forms on the Building Inspector's page. The official who covers wiring is called the Inspector of Wires. You can leave the form to us.",
        link: { href: "https://townofberkleyma.gov/building-inspector/", label: "Berkley Building Inspector" },
      },
      {
        // https://www.mass.gov/service-details/massachusetts-municipally-owned-electric-companies
        title: "Power from TMLP",
        body: "The state's list of municipal electric companies names the Taunton Municipal Lighting Plant, TMLP for short, for Berkley. Have a recent bill out when you ask about a bigger service.",
      },
      {
        // Census ACS B25034, see the note above "norton"
        title: "A town that filled in after 1980",
        body: "About 60% of Berkley's homes were built between 1980 and 2009, and the 1990s alone account for about 29%, by Census estimates. A house from those years can still have its first panel. Check the amp rating on the main breaker before you plan a heat pump or a car charger.",
      },
      {
        // https://en.wikipedia.org/wiki/Berkley,_Massachusetts
        title: "Which side of Route 24 are you on?",
        body: "The highway cuts Berkley in two. The Taunton River is the western edge, Assonet Bay is to the south, and Route 79 follows the Lakeville line. Myricks or Berkley Common is a good enough landmark if your road is hard to find.",
      },
    ],
    faqs: [
      {
        // https://www.mass.gov/service-details/massachusetts-municipally-owned-electric-companies
        q: "Which electric company covers Berkley?",
        a: "The state lists the Taunton Municipal Lighting Plant (TMLP) for Berkley. Your bill will confirm it for your address.",
      },
    ],
  },
  {
    slug: "dighton",
    photo: {
      src: "/photos/towns/dighton.webp",
      alt: "Dighton Town Hall in Dighton, MA",
      credit: "Kenneth C. Zirkel, CC BY-SA 4.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Dighton_Town_Hall,_Massachusetts.jpg",
      position: "60% 60%",
    },
    facts: [
      {
        // https://dighton-ma.gov/238/Building
        title: "Dighton uses PermitLink",
        body: "The Building department has its own Electrical Inspector. Permits can be applied for and paid online through PermitLink, with the supporting documents attached. Micah files the electrical permit for the work he does.",
        link: { href: "https://dighton-ma.gov/238/Building", label: "Dighton Building department" },
      },
      {
        // https://dighton-ma.gov/460/Permit-Applications
        title: "You can read the form first",
        body: "The town posts its Electrical Permit Application as a PDF beside the other permit applications. It is there if you like to see the paperwork before a project starts.",
        link: { href: "https://dighton-ma.gov/460/Permit-Applications", label: "Dighton permit applications" },
      },
      {
        // Census ACS B25034, see the note above "norton"
        title: "More than a quarter of homes predate 1940",
        body: "Census estimates put about 27% of Dighton's homes at 1939 or earlier, and about 54% before 1980. If yours is one of the old ones, look along the open framing in the basement or attic. If you see porcelain knobs or cloth-covered wire, don't touch them. Text a photo to (508) 622-5919.",
      },
      {
        // https://en.wikipedia.org/wiki/Dighton,_Massachusetts
        title: "North Dighton, Segreganset, South Dighton",
        body: "Add Chestnut Tree Corner and Wheeler's Corner and you have the local names. Route 138 runs through town, the Taunton River is its eastern edge, and the new bridge to Berkley opened in 2015.",
      },
    ],
    faqs: [
      {
        // https://dighton-ma.gov/238/Building
        q: "Can a Dighton permit be filed online?",
        a: "Yes. The town takes permit applications and payments online through PermitLink. We take care of the electrical permit on our jobs and coordinate the inspection.",
      },
    ],
  },
  {
    slug: "plymouth",
    photo: {
      src: "/photos/towns/plymouth.webp",
      alt: "Plymouth Beach at Warren Cove in Plymouth, MA",
      credit: "John Phelan, CC BY-SA 3.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Plymouth_Beach,_Warren_Cove_MA.jpg",
      position: "50% 100%",
    },
    facts: [
      {
        // https://plymouth-ma.gov/352/Downloadable-Forms
        title: "The electrician has to pull the permit",
        body: "Plymouth requires registered licensed electricians to pull electrical permits. The application can be filed online through OpenGov, or printed and turned in to Inspectional Services.",
        link: { href: "https://plymouth-ma.gov/352/Downloadable-Forms", label: "Plymouth permit forms" },
      },
      {
        // https://plymouth-ma.gov/DocumentCenter/View/1014 (state application form, Rev. 1/2023, town copy)
        title: "What the application asks about",
        body: "The form wants the existing and new service size, overhead or underground, and the number of meters. It also has fields for the level of an EV charger and for battery storage. A photo of your panel label and meter, texted to (508) 622-5919, is a useful start.",
        link: { href: "https://plymouth-ma.gov/DocumentCenter/View/1014", label: "Electrical permit application (PDF)" },
      },
      {
        // https://plymouth-ma.gov/352/Downloadable-Forms
        // https://plymouth-ma.gov/Directory.aspx?did=22
        title: "Inspections are requested by email",
        body: "To request an inspection, the town's Electrical Inspection form is emailed to Inspection Scheduling. The Wiring Inspectors are part of Inspectional Services. We coordinate the inspection as part of the job.",
      },
      {
        // Census ACS B25034, see the note above "norton"
        title: "Old houses and new ones, in numbers",
        body: "By Census estimates, about 16% of Plymouth's homes date from 1939 or earlier and about 29% were built in 2000 or later. One might need its old wiring replaced, while the other only needs a circuit for a car. Include the year your house was built when you describe the project.",
      },
      {
        // https://en.wikipedia.org/wiki/Plymouth,_Massachusetts
        title: "From North Plymouth to Cedarville",
        body: "We also cover Plymouth Center, West Plymouth, Manomet, White Horse Beach, The Pinehills and South Plymouth. Tell us the village as well as the street, and whether you are closer to Route 3, 3A, 44 or 80.",
      },
    ],
    faqs: [
      {
        // https://plymouth-ma.gov/352/Downloadable-Forms
        q: "Who can pull an electrical permit in Plymouth?",
        a: "The town requires a registered licensed electrician to do it. Micah is licensed in Massachusetts and pulls the permit for the work he does.",
      },
    ],
  },
  {
    slug: "lakeville",
    photo: {
      src: "/photos/towns/lakeville.webp",
      alt: "Assawompset Pond in Lakeville, MA",
      credit: "T.S. Custadio, CC BY-SA 3.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Lakeville_Assawomsett.jpg",
      position: "60% 58%",
    },
    facts: [
      {
        // https://www.lakevillema.org/186/Building
        title: "Online beats paper here",
        body: "Lakeville's Building Department offers online permitting through Viewpoint. It still accepts a paper application, but warns that paper may delay the permit, especially when required information is missing.",
        link: { href: "https://www.lakevillema.org/186/Building", label: "Lakeville Building Department" },
      },
      {
        // https://www.lakevillema.org/186/Building
        title: "What goes with the application",
        body: "The town asks for the state application filled out, with copies of the license, liability insurance and state workers' compensation, and a current email. The town has its own Wiring Inspector. Before any job is scheduled, ask who files the permit. When you hire us, Micah does.",
      },
      {
        // https://www.mass.gov/service-details/massachusetts-municipally-owned-electric-companies
        title: "Check whose name is on your bill",
        body: "Some Lakeville addresses are served by Middleborough Gas & Electric, a municipal utility. Don't assume yours matches a friend's across town. The name on the bill tells you who to call in an outage.",
      },
      {
        // Census ACS B25034, see the note above "norton"
        title: "About four in ten homes are pre-1980",
        body: "Census estimates say about 42% of homes in Lakeville were built before 1980, and the 1980s added more than any other decade. If yours still has its original panel, find out its size before you shop for a car charger or a heat pump.",
      },
      {
        // https://en.wikipedia.org/wiki/Lakeville,_Massachusetts
        title: "A town arranged around its ponds",
        body: "Assawompset, Long Pond, Pocksha and the Great and Little Quittacas define the town. Routes 18, 79, 105 and 140 run through it, and there is a village called North Lakeville. If you live down a pond road, text us a map pin with your address.",
      },
    ],
    faqs: [
      {
        // https://www.lakevillema.org/186/Building
        q: "Can a Lakeville wiring permit be filed on paper?",
        a: "Yes, the town accepts a paper application. It also says paper may delay the permit, especially if required information is missing. Online permitting is available too.",
      },
    ],
  },
  {
    slug: "kingston",
    photo: {
      src: "/photos/towns/kingston.webp",
      alt: "Delano's Wharf on Kingston Bay, MA",
      credit: "KnowledgeNerd02364, CC BY-SA 4.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Delano's_Wharf_(Kingston_Bay).jpg",
      position: "62% 30%",
    },
    facts: [
      {
        // https://kingstonma.gov/182/Building-Inspections-Zoning
        title: "Three jobs, one department",
        body: "Kingston puts building, inspections and zoning under one roof. Its page links the town's application for a permit to perform electrical work, so you can see what is asked. Micah pulls that permit for the work he does.",
        link: { href: "https://kingstonma.gov/182/Building-Inspections-Zoning", label: "Kingston Building, Inspections & Zoning" },
      },
      {
        // https://kingstonma.gov/182/Building-Inspections-Zoning
        title: "The inspection is booked by phone",
        body: "The department asks people to call to schedule an electrical inspection. We coordinate it for our jobs. All you need to do is tell us which days somebody can be home.",
      },
      {
        // https://en.wikipedia.org/wiki/Rocky_Nook,_Massachusetts
        title: "Rocky Nook began as a summer place",
        body: "This small peninsula, where the Jones River meets the water, was once a summer resort. Its cottages are now largely year-round homes. If yours is one of them, ask whether the wiring was ever updated for winter living.",
      },
      {
        // MHC Reconnaissance Survey, Kingston, 1981:
        // https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/kin.pdf
        title: "Bungalows on Elm and Main",
        body: "A 1981 state survey describes early-1900s bungalows and cottages at Rocky Nook and along Elm and Main Streets. If yours is one, have the panel and its location looked at before you plan a remodel. A panel needs clear space in front of it.",
      },
    ],
    faqs: [
      {
        // https://kingstonma.gov/182/Building-Inspections-Zoning
        q: "Who do I contact about an electrical permit in Kingston?",
        a: "The town's Building, Inspections & Zoning Department. If Powered Up is doing the work, Micah pulls the permit and coordinates the inspection.",
      },
    ],
  },
  {
    slug: "pembroke",
    photo: {
      src: "/photos/towns/pembroke.webp",
      alt: "Oldham Pond in Pembroke, MA",
      credit: "John Phelan, CC BY 3.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Oldham_Pond,_Pembroke_MA.jpg",
      position: "85% 10%",
    },
    facts: [
      {
        // https://www.pembroke-ma.gov/1754/Building-Inspectional-Services
        title: "Electrical permits are on the town's platform",
        body: "Pembroke's building, electrical, sheet metal, plumbing and gas permits are all available on its online platform, called Simplicity. Every application needs a workers' compensation affidavit with it.",
        link: {
          href: "https://www.pembroke-ma.gov/1754/Building-Inspectional-Services",
          label: "Pembroke Building & Inspectional Services",
        },
      },
      {
        // https://www.pembroke-ma.gov/1754/Building-Inspectional-Services
        title: "Next day, or the next opening",
        body: "The town schedules inspections for the following day or the earliest time available. That can be short notice for a household, so line up who will be there before the work wraps up.",
      },
      {
        // https://www.pembroke-ma.gov/1719/Discover-Pembroke
        title: "Cottage colonies around the ponds",
        body: "The town's own history says summer visitors led to numerous dense cottage colonies along the pond shores. Oldham, Furnace, Stetson, and Great and Little Sandy Bottom are the names to know. If your house started as a cottage, find out what size service it has before you add electric heat.",
        link: { href: "https://www.pembroke-ma.gov/1719/Discover-Pembroke", label: "Discover Pembroke" },
      },
      {
        // https://www.pembroke-ma.gov/1719/Discover-Pembroke
        title: "A 1950s growth spurt",
        body: "Pembroke says much of its growth came during the 1950s, when the population almost doubled. A house from that decade was wired long before car chargers and heat pumps, unless someone has updated it since.",
      },
    ],
    faqs: [
      {
        // https://www.pembroke-ma.gov/1754/Building-Inspectional-Services
        q: "How soon can an electrical inspection happen in Pembroke?",
        a: "The town says inspections are scheduled for the next day or at the earliest date and time available. We coordinate it once the work is ready.",
      },
    ],
  },
  {
    slug: "hanover",
    photo: {
      src: "/photos/towns/hanover.webp",
      alt: "The Stetson House in Hanover, MA",
      credit: "John Phelan, CC BY 4.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Stetson_House_north_side,_Hanover_MA.jpg",
      position: "62% 45%",
    },
    facts: [
      {
        // https://www.hanover-ma.gov/building-and-inspectional-services
        title: "Hanover has its own Electrical Inspector",
        body: "Building and Inspectional Services issues the town's building, electrical and plumbing permits, and the Electrical Inspector is part of that office. Micah pulls the electrical permit and coordinates the inspection for you.",
        link: {
          href: "https://www.hanover-ma.gov/building-and-inspectional-services",
          label: "Hanover Building and Inspectional Services",
        },
      },
      {
        // https://www.hanover-ma.gov/home/news/opengov-viewpoint-online-permitting-system-now-online (2021)
        title: "Permitting moved online in 2021",
        body: "That year the town announced its OpenGov system, with permits issued digitally. If you are looking for the paperwork from a recent project at your house, ask the department whether it is in there.",
      },
      {
        // Hanover Housing Production Plan, 2021 revision:
        // https://www.hanover-ma.gov/sites/g/files/vyhlif12081/f/uploads/hanover_housing_production_plan_2021_revised_9-6-21.pdf
        title: "About two in three homes predate 1980",
        body: "Hanover's 2021 housing plan puts about two-thirds of the town's housing units before 1980, and notes that older homes may need deferred maintenance. The electrical panel belongs on that list. Check its age along with the roof and the furnace.",
      },
      {
        // https://en.wikipedia.org/wiki/Hanover,_Massachusetts
        title: "Four Corners to Assinippi",
        body: "North, South, West and Center Hanover are the other village names, and Assinippi is shared with Norwell. If you live near that line, check which town your address is in, because that is the town that issues the permit.",
      },
    ],
    faqs: [
      {
        // https://www.hanover-ma.gov/building-and-inspectional-services
        q: "Which Hanover office issues electrical permits?",
        a: "Building and Inspectional Services. You don't have to deal with it yourself when you hire us, because pulling the permit is part of the job.",
      },
    ],
  },
  {
    slug: "norwell",
    photo: {
      src: "/photos/towns/norwell.webp",
      alt: "Main Street in Norwell, MA",
      credit: "John Phelan, CC BY-SA 4.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Main_Street,_Norwell_MA.jpg",
      position: "78% 50%",
    },
    // The department is changing its online permit system in January 2027, so no system is named here.
    facts: [
      {
        // https://townofnorwell.net/departments/building/permitting_fees.php
        title: "Low-voltage work counts too",
        body: "Norwell asks for a wiring permit on any work that involves wiring, and it names alarm systems and site lighting as examples. A copy of the license and a certificate of liability insurance go in with the application.",
        link: { href: "https://townofnorwell.net/departments/building/permitting_fees.php", label: "Norwell permitting information" },
      },
      {
        // https://townofnorwell.net/departments/building/permitting_fees.php
        title: "Allow time for the review",
        body: "The Building Department says it can take up to 7 working days to review an application before it issues the permit. Count those days before you promise anyone a start date.",
      },
      {
        // https://townofnorwell.net/departments/building/inspections_occupancy.php
        title: "Rough and final are both mandatory",
        body: "The town wants inspection requests at least 24 to 48 hours ahead, made by the contractor or whoever did the permitted work. Electrical visits are typically Monday to Friday, between 9am and noon.",
        link: { href: "https://townofnorwell.net/departments/building/inspections_occupancy.php", label: "Norwell inspections" },
      },
      {
        // https://townofnorwell.net/departments/building/inspections_occupancy.php
        title: "No permit on site, no inspection",
        body: "Norwell's inspector will not do the inspection if the permit isn't at the property. Keep it somewhere everyone working on the house can find, and don't let it leave in somebody's truck.",
      },
    ],
    faqs: [
      {
        // https://townofnorwell.net/departments/building/permitting_fees.php
        q: "Do outdoor lights need a permit in Norwell?",
        a: "The town's wiring permit covers low-voltage work and lists site lighting as an example. Micah pulls the permit for the lighting he installs.",
      },
    ],
  },
  {
    slug: "marshfield",
    photo: {
      src: "/photos/towns/marshfield.webp",
      alt: "Aerial view of Ocean Bluff in Marshfield, MA",
      credit: "GoBlue9, CC BY-SA 4.0, via Wikimedia Commons",
      source: "https://commons.wikimedia.org/wiki/File:Ocean_Bluff_Aerial_in_Marshfield,_MA.jpg",
      position: "15% 45%",
    },
    facts: [
      {
        // https://www.marshfield-ma.gov/departments/town_hall/building/faqs.php
        // https://www.marshfield-ma.gov/departments/town_hall/building/flood_zone/index.php
        title: "Is the house in the floodplain district?",
        body: "Marshfield requires a permit for all proposed construction or other development in its Floodplain Overlay District, and says its floodplain bylaw sets higher standards. Before you replace a panel there, ask the Building Department how high the equipment must sit.",
        link: {
          href: "https://www.marshfield-ma.gov/departments/town_hall/building/flood_zone/index.php",
          label: "Marshfield flood zone information",
        },
      },
      {
        // https://www.marshfield-ma.gov/departments/town_hall/building/faqs.php
        title: "Who can apply for the permit",
        body: "The town wants a currently licensed and currently insured electrician to apply. A homeowner may do the work, but only under that person's supervision and permit. Micah is licensed and insured, and he applies for the jobs he does.",
        link: { href: "https://www.marshfield-ma.gov/departments/town_hall/building/faqs.php", label: "Marshfield Building Department FAQs" },
      },
      {
        // https://www.marshfield-ma.gov/departments/town_hall/building/apply_for_permits.php
        title: "Filed online, collected in person",
        body: "Marshfield takes electrical permit applications through an online account. Once the permit is paid for, it still has to be picked up in person, because it can't be printed at home.",
        link: {
          href: "https://www.marshfield-ma.gov/departments/town_hall/building/apply_for_permits.php",
          label: "Marshfield permit applications",
        },
      },
      {
        // MHC Reconnaissance Survey, Marshfield, 1981:
        // https://www.sec.state.ma.us/divisions/mhc/preservation/survey/town-reports/archives/mrs.pdf
        title: "Beach cottages from the 1920s",
        body: "A 1981 state survey found 1920s cottages and bungalows still standing at Brant Rock, with more along Ocean Avenue and Plain Street. If you own one, find out how much of the wiring has been replaced since, and where the old part stops.",
      },
    ],
    faqs: [
      {
        // https://www.marshfield-ma.gov/departments/town_hall/building/faqs.php
        q: "Do I need a permit for work in Marshfield's flood zone?",
        a: "The town requires one for all proposed construction or other development in the Floodplain Overlay District. Its Building Department can tell you whether your address is in it.",
      },
    ],
  },
];
