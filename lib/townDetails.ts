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
];
