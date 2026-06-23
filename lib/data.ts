export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  btn?: string;
  price?: number;
  category: string;
  details?: {
    fullDescription: string;
    requiredDocuments: string[];
    process: string[];
    businessTypeDocuments?: { type: string; documents: string[] }[];
    faqs?: { question: string; answer: string }[];
  };
}

export const SERVICE_CATEGORIES = [
  { id: 'business-registration', title: 'Business & Startup Registration' },
  { id: 'government-licenses', title: 'Government Registrations & Licenses' },
  { id: 'taxation', title: 'Taxation Services' },
  { id: 'accounting', title: 'Accounting & Bookkeeping' },
  { id: 'auditing', title: 'Auditing Services' },
  { id: 'compliance', title: 'Compliance Services' },
  { id: 'intellectual-property', title: 'Intellectual Property Services' },
  { id: 'legal-documentation', title: 'Legal Documentation' },
  { id: 'litigation', title: 'Litigation & Legal Support' },
  { id: 'property-legal', title: 'Property Legal Services' },
  { id: 'family-legal', title: 'Family Legal Services' },
  { id: 'business-advisory', title: 'Financial & Business Advisory' },
  { id: 'startup-investor', title: 'Startup & Investor Services' },
  { id: 'hr-labour-compliance', title: 'HR & Labour Compliance' },
  { id: 'certifications', title: 'Certification Services' },
  { id: 'online-consultation', title: 'Online Consultation' },
];

export const SERVICES: Service[] = [
  // Business & Startup Registration
  {
    id: 'pvt-ltd-registration',
    title: 'Private Limited Company Registration',
    description: 'The most popular legal structure for startups and growing businesses.',
    icon: 'Building2',
    price: 12999,
    btn: "https://u.payu.in/oIDPC0LOROYc",
    category: 'business-registration',
    details: {
      fullDescription: 'A Private Limited Company is a privately held small business entity. It is one of the most highly recommended ways to start a business in India for startups and companies with higher growth aspirations.',
      requiredDocuments: ['PAN Card of Directors', 'Aadhaar Card of Directors', 'Address Proof (Voter ID/Passport/DL)', 'Office Address Proof (Electricity Bill/Rent Agreement)'],
      process: ['Consultation', 'DSC & DIN Application', 'Name Approval', 'MoA & AoA Drafting', 'Certificate of Incorporation'],
    }
  },
  {
    id: 'opc-registration',
    title: 'One Person Company (OPC) Registration',
    description: 'Perfect for solo entrepreneurs who want limited liability.',
    icon: 'User',
    btn: "https://u.payu.in/3I0nG6vbTdcW",
    price: 9999,
    category: 'business-registration'
  },
  {
    id: 'llp-registration',
    title: 'LLP Registration',
    description: 'Combines the benefits of a partnership and a company.',
    icon: 'Users',
    btn: "https://u.payu.in/krh27KSWgzLF",
    price: 7999,
    category: 'business-registration'
  },
  {
    id: 'partnership-firm', 
    title: 'Partnership Firm Registration',
    description: 'Traditional business structure for two or more partners.',
    icon: 'Handshake',
    btn: "https://u.payu.in/HrF7AHNLVnAt",
    price: 4999,
    category: 'business-registration'
  },
  {
    id: 'sole-proprietorship',
    title: 'Sole Proprietorship Registration',
    description: 'Simplest form of business owned and run by one person.',
    btn: "https://u.payu.in/mrW2hKde0U6R"
    price: 299,
    icon: 'UserCheck',
    category: 'business-registration'
  },
  {
    id: 'section-8-company',
    title: 'Section 8 (NGO) Registration',
    description: 'For non-profit organizations and charitable institutions.',
    icon: 'Heart',
    price: 14999,
    btn:"https://u.payu.in/pJcy8blQFnYo",
    category: 'business-registration'
  },
  {
    id: 'nidhi-company',
    title: 'Nidhi Company Registration',
    description: 'For mutual benefit societies and non-banking finance.',
    icon: 'Coins',
    category: 'business-registration'
  },
  {
    id: 'producer-company',
    title: 'Producer Company Registration',
    description: 'For farmers and primary producers to form a corporate body.',
    icon: 'Sprout',
    category: 'business-registration'
  },
  {
    id: 'startup-india-registration',
    title: 'Startup India Registration',
    description: 'Get recognized by DPIIT and avail tax benefits and exemptions.',
    icon: 'Rocket',
    price: 2999,
    category: 'business-registration'
  },
  {
    id: 'virtual-office-address',
    title: 'Virtual Office Address',
    description: 'Get a professional business address for company registration and GST compliance.',
    icon: 'Building2',
    price: 2999,
    category: 'business-registration'
  },

  // Government Registrations & Licenses
  {
    id: 'msme-registration',
    title: 'MSME / Udyam Registration',
    description: 'Avail government benefits and subsidies for small businesses.',
    icon: 'Briefcase',
    btn: "https://u.payu.in/mrW2hKde0U6R",
    price: 299,
    category: 'government-licenses',
    details: {
      fullDescription: 'Udyam Registration is a simple process for MSMEs to avail various government schemes and benefits.',
      requiredDocuments: ['Aadhaar Number', 'PAN Number', 'Bank Details', 'Business Details'],
      process: ['Online Application', 'Verification', 'Udyam Certificate Generation'],
    }
  },
  {
    id: 'iec-code',
    title: 'Import Export Code(IEC)',
    description: 'Mandatory for businesses involved in import or export of goods.',
    icon: 'Globe',
    price: 999,
    btn: "https://u.payu.in/lI4bGmHyLLid",
    category: 'government-licenses'
  },
  {
    id: 'fssai-license',
    title: 'FSSAI Registration',
    description: 'Food safety license mandatory for all food-related businesses.',
    icon: 'Utensils',
    btn:"https://u.payu.in/3IKbomJyljxu",
    price: 999,
    category: 'government-licenses'
  },
  {
    id: 'trade-license',
    title: 'Trade License',
    description: 'Permission from local municipal corporation to carry out trade.',
    icon: 'Store',
    category: 'government-licenses'
  },
  {
    id: 'shop-establishment',
    title: 'Shop & Establishment Registration',
    description: 'Mandatory for every shop or commercial establishment.',
    icon: 'Building',
    btn:"https://u.payu.in/rrK2pKdW656X",
    price: 999,
    category: 'government-licenses'
  },
  {
    id: 'professional-tax',
    title: 'Professional Tax Registration',
    description: 'Tax levied by state governments on professions and employment.',
    icon: 'Stethoscope',
    category: 'government-licenses'
  },
  {
    id: 'dsc-certificate',
    title: 'Digital Signature Certificate (DSC)',
    description: 'Secure digital key for signing electronic documents.',
    icon: 'Key',
    btn: "https://u.payu.in/OIAPF02O9xDt",
    price: 1499,
    category: 'government-licenses'
  },
  {
    id: 'pan-tan-registration',
    title: 'PAN & TAN Registration',
    description: 'Essential tax identification numbers for business operations.',
    icon: 'CreditCard',
    category: 'government-licenses'
  },

  // Taxation Services
  {
    id: 'gst-registration',
    title: 'GST Registration',
    description: 'Mandatory tax registration for businesses exceeding turnover limits.',
    icon: 'FileText',
    price: 599,
    category: 'taxation',
    btn: "https://u.payu.in/NrspVWHlAuVZ",
    details: {
      fullDescription: 'Goods and Services Tax, or GST, is a tax levied on all products and services purchased in India. Taxation, value-added tax, and services tax are some indirect taxes replaced in India by the goods and services tax (GST), which is also an indirect tax. According to the Goods and Service Tax Act, which the Indian Government approved on March 29, 2017, the Goods and Service Tax (GST) has been in effect since July 1, 2017. As per GST jurisdiction, if you do business without GST registration, it is considered an offence.',
      requiredDocuments: [
        'PAN Card of Business',
        'Aadhaar Card of Promoters',
        'Proof of Business Address',
        'Bank Account Details'
      ],
      businessTypeDocuments: [
        {
          type: 'Private Limited Company',
          documents: [
            'Certificate of Incorporation',
            'PAN Card of Company',
            'Articles of Association (AOA)',
            'Memorandum of Association (MOA)',
            'Resolution signed by board members',
            'Identity and address proof of directors',
            'Digital Signature',
            'Director\'s Proof'
          ]
        },
        {
          type: 'LLP',
          documents: [
            'PAN Card of LLP',
            'LLP Agreement',
            'Partner\'s names and address proof',
            'Director\'s Proof'
          ]
        },
        {
          type: 'Individual/Proprietorship',
          documents: [
            'PAN Card',
            'Address proof of proprietor'
          ]
        }
      ],
      process: [
        'PAN Verification',
        'Address Verification',
        'Document Collection',
        'Application Filing',
        'Verification by Dept',
        'GST Certificate Issuance'
      ],
      faqs: [
        {
          question: 'Can I get registered for GST voluntarily?',
          answer: 'Yes, any person, though not legally responsible as per the GST Act can get registered for GST voluntarily. After obtaining a GST registration, even those voluntarily registered under the Act must file GST returns or pay a penalty of Rs.200 per day of default. Hence, prior to obtaining GST registration, ensure that you have valid reasons for obtaining GST registration.'
        }
      ]
    }
  },
  {
    id: 'gst-return-filing',
    title: 'GST Return Filing (Monthly)',
    description: 'Monthly/Quarterly compliance for GST registered businesses.',
    icon: 'FileCheck',
    btn:"https://u.payu.in/sJcykbBOuU3s",
    price: 499,
    category: 'taxation'
  },
  {
    id: 'gst-amendment',
    title: 'GST Amendment / Cancellation',
    description: 'Update business details or cancel GST registration.',
    icon: 'FileX',
    category: 'taxation'
  },
  {
    id: 'gst-annual-return',
    title: 'GST Annual Return (GSTR-9)',
    description: 'Consolidated annual return for GST compliance.',
    icon: 'Calendar',
    category: 'taxation'
  },
  {
    id: 'itr-business',
    title: 'Income Tax Return (Business)',
    description: 'Annual tax return preparation and filing for businesses, firms, and companies.',
    icon: 'Calculator',
    price: 1999,
    btn: "https://u.payu.in/xIXR5Xhwy7dI",
    category: 'taxation',
    details: {
      fullDescription: 'Timely filing of Business Income Tax Returns is essential for legal compliance and financial credibility of your enterprise.',
      requiredDocuments: ['Profit & Loss Statement', 'Balance Sheet', 'Bank Statements', 'Partner/Director PAN & Aadhaar'],
      process: ['Data Gathering', 'Tax Computation', 'Return Preparation', 'E-filing', 'Verification'],
    }
  },
  {
    id: 'itr-individual',
    title: 'Income Tax Return (Individual)',
    description: 'Annual tax filing for salaried individuals, freelancers, and professionals.',
    icon: 'Calculator',
    price: 499,
    category: 'taxation',
    btn:"https://u.payu.in/GJYyDbtQgNol",
    details: {
      fullDescription: 'Timely filing of Income Tax Returns is essential for individual legal compliance and building financial creditability.',
      requiredDocuments: ['Form 16/16A', 'Bank Statements', 'Investment Proofs'],
      process: ['Data Gathering', 'Tax Computation', 'Return Preparation', 'E-filing', 'Verification'],
    }
  },
  {
    id: 'tds-return-filing',
    title: 'TDS Return Filing',
    description: 'Quarterly filing for Tax Deducted at Source.',
    icon: 'Percent',
    category: 'taxation'
  },
  {
    id: 'advance-tax',
    title: 'Advance Tax Calculation',
    description: 'Estimation and payment of tax in installments.',
    icon: 'TrendingUp',
    category: 'taxation'
  },
  {
    id: 'tax-notice-handling',
    title: 'Tax Notice Handling',
    description: 'Expert representation and response to tax department notices.',
    icon: 'AlertCircle',
    category: 'taxation'
  },

  // Accounting & Bookkeeping
  {
    id: 'accounting-services',
    title: 'Accounting & Bookkeeping',
    description: 'Professional bookkeeping and financial record maintenance.',
    icon: 'BookOpen',
    category: 'accounting',
    details: {
      fullDescription: 'Proper accounting is the backbone of any successful business. We provide end-to-end bookkeeping services.',
      requiredDocuments: ['Bank Statements', 'Purchase Invoices', 'Sales Invoices', 'Expense Vouchers'],
      process: ['Data Entry', 'Ledger Maintenance', 'Reconciliation', 'Financial Reporting'],
    }
  },
  {
    id: 'monthly-bookkeeping',
    title: 'Monthly Bookkeeping',
    description: 'Regular maintenance of business financial records.',
    icon: 'ClipboardList',
    category: 'accounting'
  },
  {
    id: 'bank-reconciliation',
    title: 'Bank Reconciliation',
    description: 'Matching bank statements with internal accounting records.',
    icon: 'RefreshCw',
    category: 'accounting'
  },

  // Auditing Services
  {
    id: 'statutory-audit',
    title: 'Statutory Audit',
    description: 'Mandatory audit as per Companies Act requirements.',
    icon: 'Search',
    category: 'auditing'
  },
  {
    id: 'tax-audit',
    title: 'Tax Audit (Sec 44AB)',
    description: 'Audit required for businesses exceeding tax threshold limits.',
    icon: 'FileSearch',
    category: 'auditing'
  },
  {
    id: 'gst-audit',
    title: 'GST Audit',
    description: 'Verification of GST records and returns.',
    icon: 'CheckSquare',
    category: 'auditing'
  },

  // Compliance Services
  {
    id: 'roc-compliance',
    title: 'Annual ROC Filing',
    description: 'Filing of annual returns and forms with Registrar of Companies.',
    icon: 'Gavel',
    btn:"https://u.payu.in/FrZ2oKKd47DZ",
    price: 9999,
    category: 'compliance'
  },
  {
    id: 'annual-compliance',
    title: 'Annual Compliance (Pvt Ltd / LLP)',
    description: 'End-to-end annual regulatory compliance package.',
    icon: 'Shield',
    category: 'compliance'
  },
  {
    id: 'director-kyc',
    title: 'Director KYC Filing',
    description: 'Annual verification of director identification numbers.',
    icon: 'UserCheck',
    category: 'compliance'
  },

  // Intellectual Property Services
  {
    id: 'trademark-registration',
    title: 'Trademark Registration(+ Govt Fee)',
    description: 'Protect your brand name, logo, and slogan from infringement.',
    icon: 'ShieldCheck',
    btn:"https://u.payu.in/tJQ9332axsHV",
    price: 1999,
    category: 'intellectual-property',
    details: {
      fullDescription: 'Trademark registration provides legal protection for your brand identity, preventing others from using similar marks.',
      requiredDocuments: ['Logo/Brand Name', 'Identity Proof of Applicant', 'Power of Attorney', 'User Affidavit (if applicable)'],
      process: ['Trademark Search', 'Application Filing', 'Examination', 'Publication in Journal', 'Registration Certificate'],
    }
  },
  {
    id: 'trademark-objection',
    title: 'Trademark Objection Reply',
    description: 'Expert response to trademark office objections.',
    icon: 'MessageSquare',
    category: 'intellectual-property'
  },
  {
    id: 'copyright-registration',
    title: 'Copyright Registration',
    description: 'Protect your creative works, software, and content.',
    icon: 'Copyright',
    category: 'intellectual-property'
  },
  {
    id: 'patent-filing',
    title: 'Patent Filing',
    description: 'Protect your inventions and technical innovations.',
    icon: 'Lightbulb',
    category: 'intellectual-property'
  },

  // Legal Documentation
  {
    id: 'legal-notice',
    title: 'Legal Notice Drafting',
    description: 'Professional drafting of legal notices for various disputes.',
    icon: 'FileText',
    btn:"https://u.payu.in/pIhREXdwY7cG",
    price: 1499,
    category: 'legal-documentation'
  },
  {
    id: 'nda-drafting',
    title: 'Non-Disclosure Agreement (NDA)',
    description: 'Protect your confidential business information.',
    icon: 'Lock',
    category: 'legal-documentation'
  },
  {
    id: 'employment-agreement',
    title: 'Employment Agreement',
    description: 'Standardized contracts for hiring employees.',
    icon: 'FileSignature',
    category: 'legal-documentation'
  },
  {
    id: 'agreement-drafting',
    title: 'Agreement Drafting',
    description: 'Custom drafting of business, partnership, rent and commercial agreements.',
    icon: 'FileSignature',
    btn:"https://u.payu.in/urn2LKTd37pA",
    price: 999,
    category: 'legal-documentation'
  },

  // Litigation & Legal Support
  {
    id: 'civil-case',
    title: 'Civil Case Filing',
    description: 'Legal representation for civil disputes and lawsuits.',
    icon: 'Scale',
    category: 'litigation'
  },
  {
    id: 'debt-recovery',
    title: 'Debt Recovery',
    description: 'Legal assistance in recovering outstanding payments.',
    icon: 'Banknote',
    category: 'litigation'
  },

  // Property Legal Services
  {
    id: 'property-verification',
    title: 'Property Legal Verification',
    description: 'Due diligence on property ownership, titles, and encumbrances.',
    icon: 'Home',
    price: 4999,
    btn: "https://u.payu.in/CJz974q2Q67E",
    category: 'property-legal'
  },
  {
    id: 'sale-deed',
    title: 'Sale Deed Drafting',
    description: 'Drafting and registration of property sale documents.',
    icon: 'FileEdit',
    category: 'property-legal'
  },

  // Family Legal Services
  {
    id: 'divorce-filing',
    title: 'Divorce Filing',
    description: 'Legal assistance in matrimonial disputes and divorce.',
    icon: 'UserMinus',
    category: 'family-legal'
  },

  // Financial & Business Advisory
  {
    id: 'business-planning',
    title: 'Business Financial Planning',
    description: 'Strategic financial roadmap for business growth.',
    icon: 'PieChart',
    category: 'business-advisory'
  },

  // Startup & Investor Services
  {
    id: 'startup-structuring',
    title: 'Startup Structuring',
    description: 'Optimal legal and financial structure for new startups.',
    icon: 'Layers',
    category: 'startup-investor'
  },

  // HR & Labour Compliance
  {
    id: 'pf-esi-registration',
    title: 'PF & ESI Registration',
    description: 'Employee provident fund and state insurance compliance.',
    icon: 'Users2',
    category: 'hr-labour-compliance'
  },
  {
    id: 'labour-law',
    title: 'Labour Law Compliance',
    description: 'Ensure your business follows all state and central labour regulations.',
    icon: 'Gavel',
    category: 'hr-labour-compliance'
  },
  {
    id: 'payroll',
    title: 'Payroll Processing',
    description: 'End-to-end payroll management and salary disbursement solutions.',
    icon: 'Banknote',
    category: 'hr-labour-compliance'
  },

  // Certification Services
  {
    id: 'net-worth-certificate',
    title: 'Net Worth Certificate',
    description: 'Professional certification of individual or business net worth.',
    icon: 'Award',
    category: 'certifications'
  },
  {
    id: 'turnover-certificate',
    title: 'Turnover Certificate',
    description: 'Certified statement of business turnover for tenders and loans.',
    icon: 'TrendingUp',
    category: 'certifications'
  },
  {
    id: 'project-report',
    title: 'Project Report',
    description: 'Detailed project reports for bank loans and investor pitches.',
    icon: 'FileBarChart',
    category: 'certifications'
  },

  // Online Consultation
  {
    id: 'criminal-case-consultation',
    title: 'Criminal Case Consultation',
    description: 'Expert legal consultation and guidance on criminal matters.',
    icon: 'Gavel',
    btn: "https://u.payu.in/jJIyKbrQgmve",
    price: 999,
    category: 'online-consultation'
  },
  {
    id: 'civil-case-consultation',
    title: 'Civil Case Consultation',
    description: 'Professional consultation on property, contract, and civil disputes.',
    icon: 'Scale',
    btn: "https://u.payu.in/IIqbAmiChOQv",
    price: 999,
    category: 'online-consultation'
  },
  {
    id: 'ca-consultation',
    title: 'CA Consultation',
    description: 'Expert advice from qualified Chartered Accountants.',
    icon: 'Headphones',
    category: 'online-consultation'
  },
  {
    id: 'lawyer-consultation',
    title: 'Lawyer Consultation',
    description: 'Legal advice from experienced advocates.',
    icon: 'Mic',
    category: 'online-consultation'
  },
  {
    id: 'advisory-call',
    title: 'Business Advisory Call',
    description: 'One-on-one strategic call with business experts.',
    icon: 'PhoneCall',
    category: 'online-consultation'
  },
];

export const TESTIMONIALS = [
  {
    name: 'Arun Kumar',
    role: 'Founder, TechStart',
    content: 'Vanigasevai made our company registration process incredibly smooth. Their team is professional and very knowledgeable.',
  },
  {
    name: 'Priya S.',
    role: 'Owner, Organic Delights',
    content: 'Excellent service for GST filing and compliance. They always keep me updated on deadlines.',
  },
  {
    name: 'Rajesh V.',
    role: 'Director, BuildRight Construction',
    content: 'Trustworthy partners for all our legal and taxation needs. Highly recommended for SMEs.',
  }
];
