// One source of truth for practice areas. Used by the homepage cards,
// the Practice Areas page and the consultation form.
// Photos go in /public/images/ (see img paths).
export const areas = [
  {
    slug: 'property', t: 'Land and property', icon: 'mdi-home-city-outline', img: '/images/area-property.jpg',
    d: 'Conveyancing, title searches, leases and boundary disputes handled from offer to registration.',
    intro: 'Property is often the largest asset a person or business owns. We make sure every purchase, sale and lease is checked, documented and registered correctly.',
    services: ['Sale and purchase agreements', 'Title searches and due diligence', 'Leases and tenancy agreements', 'Boundary and ownership disputes', 'Registration and transfer']
  },
  {
    slug: 'family', t: 'Family and succession', icon: 'mdi-account-group-outline', img: '/images/area-family.jpg',
    d: 'Wills, probate, divorce and custody matters managed with care and discretion.',
    intro: 'Family matters are personal and often urgent. We give calm, practical advice and protect your interests and those of the people who depend on you.',
    services: ['Wills and estate planning', 'Probate and estate administration', 'Divorce and separation', 'Child custody and maintenance', 'Succession disputes']
  },
  {
    slug: 'corporate', t: 'Corporate and commercial', icon: 'mdi-domain', img: '/images/area-corporate.jpg',
    d: 'Company formation, contracts, compliance and shareholder agreements.',
    intro: 'From start-ups to established companies, we help businesses set up properly, contract clearly and stay compliant as they grow.',
    services: ['Company formation and registration', 'Commercial contracts', 'Shareholder and partnership agreements', 'Regulatory compliance', 'Mergers and acquisitions']
  },
  {
    slug: 'litigation', t: 'Litigation and dispute resolution', icon: 'mdi-gavel', img: '/images/area-litigation.jpg',
    d: 'Representation in court, mediation and arbitration.',
    intro: 'Not every dispute belongs in court. We explain your options, then pursue the route that best protects your position, cost and time.',
    services: ['Civil litigation', 'Mediation and negotiation', 'Arbitration', 'Debt recovery', 'Appeals']
  },
  {
    slug: 'criminal', t: 'Criminal defence', icon: 'mdi-shield-account-outline', img: '/images/area-criminal.jpg',
    d: 'A strong advocate from arrest through trial and appeal.',
    intro: 'If you are facing a criminal charge, early advice matters. We protect your rights from the first police contact through to the final outcome.',
    services: ['Advice at arrest and in custody', 'Bail applications', 'Trial representation', 'Plea negotiations', 'Appeals']
  },
  {
    slug: 'data-protection', t: 'Data protection law', icon: 'mdi-shield-lock-outline', img: '/images/area-data.jpg',
    d: 'Compliance, privacy policies, data breaches and regulatory complaints.',
    intro: 'Organisations hold more personal data than ever, and the rules on how it is collected, used and protected are strict. We help you comply, and respond when something goes wrong.',
    services: ['Data protection compliance reviews', 'Privacy policies and consent notices', 'Data processing and sharing agreements', 'Breach response and regulator engagement', 'Complaints and data subject rights']
  },
  {
    slug: 'children', t: "Children's law", icon: 'mdi-human-male-child', img: '/images/area-children.jpg',
    d: 'Custody, maintenance, guardianship, adoption and child protection matters.',
    intro: 'Decisions affecting children must put their welfare first. We advise parents, guardians and carers with sensitivity, and keep the best interests of the child at the centre.',
    services: ['Custody and access', 'Child maintenance', 'Guardianship', 'Adoption', 'Child protection proceedings']
  },
  {
    slug: 'constitutional', t: 'Constitutional law', icon: 'mdi-bank-outline', img: '/images/area-constitutional.jpg',
    d: 'Human rights claims, public interest litigation and challenges to state action.',
    intro: 'When a law or a public decision affects your fundamental rights, constitutional remedies may be available. We advise individuals, organisations and public bodies on rights and the limits of state power.',
    services: ['Enforcement of fundamental rights', 'Public interest litigation', 'Judicial review of public decisions', 'Constitutional petitions', 'Advice to public bodies and organisations']
  }
]