// All starting content lives here. Nothing in this file is final —
// every field shown on the public site is editable from the Admin Panel
// and gets persisted to the browser's localStorage from then on.

const defaultContent = {
  site: {
    name: "Anjar Education Society",
    shortName: "AES",
    tagline: "K.G. to College, on one campus",
    phone: "02836 - 240908 / 244908",
    email: "aes@aes.edu.in",
    address:
      "GMDC Educational Campus, Survey No. 156, Meghpar (K), Anjar, Kachchh, Gujarat - 370110",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    boxColor: "#0E2A47"
  },

  nav: [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Photo Gallery", path: "/gallery" },
    { label: "Video Gallery", path: "/video-gallery" },
    { label: "Alumni", path: "/alumni" },
    { label: "Contact Us", path: "/contact" }
  ],

  home: {
    hero: [
      {
        id: "slide-1",
        title: "Exploring boundless horizons of knowledge",
        subtitle: "Six institutions, one continuous educational journey.",
        cta: "Know more",
        boxColor: "#0E2A47"
      },
      {
        id: "slide-2",
        title: "Dream. Believe. Achieve.",
        subtitle: "Your educational journey starts here.",
        cta: "Read more",
        boxColor: "#C99A3C"
      },
      {
        id: "slide-3",
        title: "A campus built for every stage of learning",
        subtitle: "From the first day of pre-primary to the final year of college.",
        cta: "Explore campus",
        boxColor: "#2C7A72"
      }
    ],
    aboutHeading: "About Us",
    aboutText:
      "Anjar Education Society is a public charitable trust set up in 1972 to raise the standard of education available in Anjar. It started out running coaching classes and guidance programmes for local students, then went on to open its first English-medium school in 1990. Over the following years the Society added Gujarati and English medium schools at every stage of education, and in 2006 opened its own Arts & Commerce college. Today close to 2,200 students are taught by a combined staff of around 140 across the campus.",
    aboutLinkText: "Read more",
    newsHeading: "Latest News & Events",
    newsSubheading: "Keep updated",
    news: [
      { id: "n1", title: "Campus visit for postgraduate aspirants", date: "25 May 2026 – 31 Dec 2027" },
      { id: "n2", title: "Higher-education counselling session", date: "25 May 2026 – 31 Dec 2027" },
      { id: "n3", title: "Notes on our curriculum", date: "19 Jun 2026 – 31 Dec 2027" }
    ],
    quickLinks: [
      { id: "q1", title: "Admission", desc: "Click here for the admission enquiry form", boxColor: "#0E2A47" },
      { id: "q2", title: "Time Table", desc: "Final examination schedule", boxColor: "#C99A3C" },
      { id: "q3", title: "Careers With Us", desc: "Current openings across the campus", boxColor: "#2C7A72" },
      { id: "q4", title: "Holidays", desc: "List of holidays for this academic year", boxColor: "#7A4E9E" }
    ],
    institutionsHeading: "Our Institutions",
    exploreCards: [
      { id: "e1", title: "Pre Primary", boxColor: "#0E2A47" },
      { id: "e2", title: "Primary School", boxColor: "#C99A3C" },
      { id: "e3", title: "Higher Secondary", boxColor: "#2C7A72" }
    ],
    galleryHeading: "Photo Gallery",
    galleryPreview: [
      { id: "g1", title: "Gujarati Medium Annual Function 2025", boxColor: "#0E2A47" },
      { id: "g2", title: "English Medium Annual Function 2025", boxColor: "#C99A3C" },
      { id: "g3", title: "Women's Day", boxColor: "#2C7A72" },
      { id: "g4", title: "Grandparents' Day", boxColor: "#7A4E9E" }
    ],
    videoHeading: "Video Gallery",
    videoPreview: [
      { id: "v1", title: "Gujarati Medium Annual Function 2025", boxColor: "#0E2A47" },
      { id: "v2", title: "English Medium Annual Function 2025", boxColor: "#C99A3C" },
      { id: "v3", title: "Campus Tour", boxColor: "#2C7A72" }
    ],
    facilitiesHeading: "Campus & Facilities",
    facilities: [
      { id: "f1", title: "Green Campus", desc: "Tree cover and waste-management practices that keep the grounds sustainable and teach students environmental responsibility." },
      { id: "f2", title: "Health Facilities", desc: "First-aid stations in every block, sanitary-product vending and disposal units, and an in-house RO plant for safe drinking water." },
      { id: "f3", title: "Play Grounds", desc: "Two large grounds with basketball, volleyball, badminton, lawn tennis and kho-kho courts, fully equipped." },
      { id: "f4", title: "Classrooms", desc: "Well-ventilated rooms fitted with sound systems, writing boards, smart boards and built-in storage." },
      { id: "f5", title: "Library", desc: "Two libraries holding more than 5,000 books between them, serving students and staff across all age groups." },
      { id: "f6", title: "Computer Laboratory", desc: "Dedicated computer labs in every institution so students build digital literacy from an early age." },
      { id: "f7", title: "Science Laboratory", desc: "Modern, well-equipped labs where students carry out practicals under teacher supervision." },
      { id: "f8", title: "Mobile App & Website", desc: "Campus updates and an online fee-payment option are available through the AES mobile app and this website." },
      { id: "f9", title: "Auditorium", desc: "An open-air stage plus two indoor halls with modern sound and projection systems for events and felicitations." }
    ],
    usefulLinksHeading: "Useful Links",
    usefulLinks: [
      { id: "u1", title: "Gujarat Secondary & Higher Secondary Education Board", url: "http://www.gseb.org/" },
      { id: "u2", title: "National Digital Library of India", url: "http://ndl.iitkgp.ac.in/" },
      { id: "u3", title: "Krantiguru Shyamji Krishna Verma Kachchh University", url: "https://kskvku.ac.in/" }
    ]
  },

  about: {
    heading: "About Us",
    intro:
      "Anjar Education Society is a registered public charitable trust founded in 1972 with a single purpose: raising the standard of education available to the town of Anjar. It began by running coaching and typing classes, distributing books and counselling students, and later helped Anjar secure its own SSC examination centre, arranging boarding for out-of-town candidates.",
    history: [
      "The Society opened Anjar's first English-medium school in 1990 — Smt. K. G. Manek English School — answering a long-standing demand from local families. It went on to add a Gujarati-medium primary school (Anjar Vidyalaya, 1996), an English-medium high school (Shree Uttam Secondary English School, 1998), a Gujarati-medium high school (Th. N.P.N. High School, 2000), an English-medium higher secondary school (Southampton Vedic Society Higher Secondary English School, 2004), and a Gujarati-medium higher secondary school (Anjar Uchhaytar Madhyamik Vidyalaya, 2005).",
      "In 2006 the Society opened its first degree college, Smt. H. B. Palan College of Arts & Commerce, fulfilling parents' wish that a child admitted to an AES nursery could complete a full graduation without ever leaving the campus.",
      "The 2001 Kachchh earthquake destroyed the Society's buildings, but classes resumed in tents within days and later moved into pre-fabricated rooms donated by Bharatiya Jain Sangathana, Pune — AES was among the first institutions in Kachchh to reopen for the new academic year.",
      "The Society now runs its schools and college from a 13-acre campus at Survey No. 156, Meghpar (Kumbhardi), Anjar, offering a continuous education from kindergarten through to a postgraduate diploma, including B.A./B.Com., B.B.A., a PGDHRM with K.S.K.V. Kachchh University, an AGDHRM with B.A.O.U., and a C-DAC computer centre."
    ],
    mission:
      "We exist to keep quality schooling within reach of every family in our community — building knowledge, practical skills and strong values together, so each student can grow into whatever path suits them best.",
    vision:
      "We want to keep widening what learning can look like here, starting with our youngest students and carrying that effort all the way through to a genuinely high standard of education for the whole community.",
    trusteesHeading: "Trustee List",
    trustees: [
      { id: "t1", name: "Chandrakant S. Palan", position: "President" },
      { id: "t2", name: "Kishorebhai M. Daxini", position: "Vice President" },
      { id: "t3", name: "Prafulchandra L. Pandya", position: "Secretary" },
      { id: "t4", name: "Ramniklal V. Bhatt", position: "Joint Secretary" },
      { id: "t5", name: "Kiranbhai C. Shah", position: "Joint Secretary" },
      { id: "t6", name: "Mukeshbhai J. Shah", position: "Treasurer" },
      { id: "t7", name: "Nikhilbhai D. Chhaya", position: "Executive Member" },
      { id: "t8", name: "Pratimaben Vora", position: "Executive Member" },
      { id: "t9", name: "Sharadbhai H. Bhatiya", position: "Executive Member" },
      { id: "t10", name: "Prakashbhai N. Buch", position: "Executive Member" },
      { id: "t11", name: "Maheshbhai C. Ahir", position: "Executive Member" },
      { id: "t12", name: "Hasmukhbhai D. Kodrani", position: "Executive Member" }
    ],
    staffHeading: "Society Staff",
    staff: [
      { id: "s1", name: "Dr. Shilpa Bhatt", designation: "Director", doj: "18-04-2016" },
      { id: "s2", name: "Harish Chawda", designation: "Head of IT Department", doj: "01-11-1999" },
      { id: "s3", name: "Paresh Palan", designation: "Head Accountant", doj: "—" },
      { id: "s4", name: "Varsha Solanki", designation: "Accounts Assistant & Store Keeper", doj: "—" },
      { id: "s5", name: "Bhargav Nimavat", designation: "Relations Manager", doj: "—" },
      { id: "s6", name: "Jyotshna Chawda", designation: "Admin Assistant", doj: "—" },
      { id: "s7", name: "Shankar Gusai", designation: "Multimedia Manager", doj: "15-12-2019" },
      { id: "s8", name: "Rana Mata", designation: "Campus Curator", doj: "—" }
    ],
    boxColor: "#0E2A47"
  },

  institutions: [
    {
      id: "smart-kids",
      stage: "Pre Primary",
      name: "Smt. V. J. Wadhwa Smart Kids Pre-Primary English School",
      established: "1990",
      description:
        "An English-medium pre-primary school built around holistic early development, blending academics, play and creative activity with experienced, dedicated staff.",
      boxColor: "#0E2A47",
      staff: [
        { id: "1", name: "Hetal Doshi", designation: "Co-ordinator", doj: "01-06-2025" },
        { id: "2", name: "Jighnasha Raval", designation: "Pre-Primary Incharge", doj: "01-07-1992" },
        { id: "3", name: "Shraddha D. Upadhyay", designation: "Assistant Teacher", doj: "15-06-1998" },
        { id: "4", name: "Rita H. Bhatt", designation: "Assistant Teacher", doj: "11-06-2007" }
      ],
      notices: ["Field trip — Bhuj airport & a local food factory"]
    },
    {
      id: "shaishav",
      stage: "Pre Primary",
      name: "Shaishav Pre-Primary Gujarati Medium School",
      established: "1990s",
      description:
        "A Gujarati-medium pre-primary school offering young learners a nurturing first step into formal education.",
      boxColor: "#C99A3C",
      staff: [
        { id: "1", name: "Staff Member", designation: "Pre-Primary Incharge", doj: "—" }
      ],
      notices: []
    },
    {
      id: "kg-manek",
      stage: "Primary",
      name: "Smt. K. G. Manek English School",
      established: "1990",
      description:
        "Anjar's first English-medium school, and the institution that started the Society's expansion into formal schooling.",
      boxColor: "#0E2A47",
      staff: [
        { id: "1", name: "Staff Member", designation: "Principal", doj: "—" }
      ],
      notices: []
    },
    {
      id: "shilpa-anjali",
      stage: "Primary",
      name: "Shilpa-Anjali Vidya Mandir",
      established: "1996",
      description:
        "A Gujarati-medium primary school (originally Anjar Vidyalaya) focused on building strong academic foundations.",
      boxColor: "#C99A3C",
      staff: [
        { id: "1", name: "Staff Member", designation: "Principal", doj: "—" }
      ],
      notices: []
    },
    {
      id: "shree-uttam",
      stage: "Secondary",
      name: "Shree Uttam Secondary English School",
      established: "1998",
      description:
        "An English-medium secondary school preparing students for board examinations through structured academics and extracurricular activity.",
      boxColor: "#0E2A47",
      staff: [
        { id: "1", name: "Staff Member", designation: "Principal", doj: "—" }
      ],
      notices: []
    },
    {
      id: "npn-high-school",
      stage: "Secondary",
      name: "Th. N. P. N. High School",
      established: "2000",
      description:
        "A Gujarati-medium secondary school continuing the Society's commitment to affordable, quality education.",
      boxColor: "#C99A3C",
      staff: [
        { id: "1", name: "Staff Member", designation: "Principal", doj: "—" }
      ],
      notices: []
    },
    {
      id: "svs-higher-secondary",
      stage: "Higher Secondary",
      name: "Southampton Vedic Society Higher Secondary English School",
      established: "2004",
      description:
        "An English-medium higher secondary school offering science and commerce streams to prepare students for college.",
      boxColor: "#0E2A47",
      staff: [
        { id: "1", name: "Staff Member", designation: "Principal", doj: "—" }
      ],
      notices: []
    },
    {
      id: "ssgm-uchhtar",
      stage: "Higher Secondary",
      name: "Smt. Sulochnaben Gulabray Mankodi Uchhtar Madhyamik Vidhyalay",
      established: "2005",
      description:
        "A Gujarati-medium higher secondary school rounding out the Society's pathway from kindergarten to college.",
      boxColor: "#C99A3C",
      staff: [
        { id: "1", name: "Staff Member", designation: "Principal", doj: "—" }
      ],
      notices: []
    },
    {
      id: "hb-palan-college",
      stage: "College",
      name: "Smt. H. B. Palan College of Arts & Commerce",
      established: "2006",
      description:
        "The Society's first degree college, offering B.A., B.Com. and B.B.A. programmes so that a student can complete an entire education on one campus.",
      boxColor: "#0E2A47",
      staff: [
        { id: "1", name: "Staff Member", designation: "Principal", doj: "—" }
      ],
      notices: []
    },
    {
      id: "pgdhrm",
      stage: "College",
      name: "AES College of Human Resource Management",
      established: "—",
      description:
        "Runs a Post Graduate Diploma in Human Resource Management affiliated with K.S.K.V. Kachchh University.",
      boxColor: "#C99A3C",
      staff: [
        { id: "1", name: "Staff Member", designation: "Co-ordinator", doj: "—" }
      ],
      notices: []
    },
    {
      id: "pgdspm",
      stage: "College",
      name: "AES College of Port & Shipping Management",
      established: "—",
      description:
        "Runs a Post Graduate Diploma in Shipping & Port Management, reflecting Kachchh's strong maritime and port-led economy.",
      boxColor: "#2C7A72",
      staff: [
        { id: "1", name: "Staff Member", designation: "Co-ordinator", doj: "—" }
      ],
      notices: []
    }
  ],

  gallery: {
    heading: "Photo Gallery",
    albums: [
      { id: "p1", title: "Gujarati Medium Annual Function 2025", boxColor: "#0E2A47" },
      { id: "p2", title: "English Medium Annual Function 2025", boxColor: "#C99A3C" },
      { id: "p3", title: "Women's Day", boxColor: "#2C7A72" },
      { id: "p4", title: "Grandparents' Day", boxColor: "#7A4E9E" },
      { id: "p5", title: "Independence Day Celebration", boxColor: "#B0473C" },
      { id: "p6", title: "Annual Sports Meet", boxColor: "#0E2A47" }
    ]
  },

  videoGallery: {
    heading: "Video Gallery",
    videos: [
      { id: "vg1", title: "Gujarati Medium Annual Function 2025", boxColor: "#0E2A47" },
      { id: "vg2", title: "English Medium Annual Function 2025", boxColor: "#C99A3C" },
      { id: "vg3", title: "Campus Tour", boxColor: "#2C7A72" },
      { id: "vg4", title: "Annual Sports Meet Highlights", boxColor: "#7A4E9E" }
    ]
  },

  alumni: {
    heading: "Our Alumni",
    registerCta: "Register here",
    members: [
      { id: "a1", name: "Sky Thakkar", school: "Smt. K. G. Manek English School", year: "2020", profession: "Business Owner", boxColor: "#0E2A47" }
    ]
  },

  contact: {
    heading: "Contact Us",
    welcomeHeading: "Welcome to Anjar Education Society",
    address: "GMDC Educational Campus, Survey No. 156, Meghpar Kumbhardi, Anjar – Kachchh, Gujarat - 370110",
    email: "aes@aes.edu.in",
    phone: "(02836) - 244908, 240908",
    extensionsHeading: "School / college phone extensions",
    extensions: [
      { id: "x1", name: "Smart Kids (Pre-Primary, English Medium)", value: "Extn. 217" },
      { id: "x2", name: "Shaishav (Pre-Primary, Gujarati Medium)", value: "(02836) 242908" },
      { id: "x3", name: "Smt. K. G. Manek English School (Primary)", value: "Extn. 201" },
      { id: "x4", name: "Shilpa-Anjali Vidya Mandir (Primary, Gujarati Medium)", value: "Extn. 207" },
      { id: "x5", name: "Shree Uttam Secondary English School", value: "Extn. 222" },
      { id: "x6", name: "Th. N.P.N. High School", value: "Extn. 208" },
      { id: "x7", name: "S.V.S. Higher Secondary English School", value: "Extn. 222" },
      { id: "x8", name: "S.S.G.M. Uchhtar Madhyamik Vidyalaya", value: "Extn. 208" },
      { id: "x9", name: "Smt. H.B. Palan College of Arts & Commerce", value: "Extn. 213" },
      { id: "x10", name: "PGDHRM", value: "Extn. 213" },
      { id: "x11", name: "PGDSPM", value: "Extn. 213" }
    ]
  },

  footer: {
    usefulLinksHeading: "Useful Links",
    getInTouchHeading: "Get In Touch",
    copyright: "© 2026 Anjar Education Society. All rights reserved."
  }
};

export default defaultContent;
