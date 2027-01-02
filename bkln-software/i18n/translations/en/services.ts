import type { ServiceText } from '../../content'

export const services: Record<string, ServiceText> = {
  'desarrollo-web': {
    title: 'Websites and online stores',
    description: 'Websites to present your business, online stores and platforms with user accounts, designed for mobile and for slow connections.',
    longDescription:
      'From a simple website so people can find you on Google to a platform with user accounts, payments and an admin dashboard. We work out together what you really need: we don’t sell templates, we build what your project calls for.\n\nAll our websites are designed for mobile first, load quickly even on a poor connection and include a WhatsApp button. If you need it, they come with a dashboard so your team can change text, prices or photos without depending on anyone, and they can be in several languages.',
    forWho: [
      'Your customers search for you on Google and can’t find you.',
      'You answer the same questions on WhatsApp every day.',
      'You need a website and a professional email address to work with companies or institutions.',
      'You want to sell online or take orders and bookings outside opening hours.',
      'You have an idea for a platform (marketplace, job board, bookings) and want to launch it.',
    ],
    examples: [
      { title: 'Information website', description: 'Present your business or institution: who you are, what you offer, where you are and how to reach you.' },
      { title: 'Website with a dashboard', description: 'Your team publishes news, changes prices or uploads photos without touching code.' },
      { title: 'Catalogue or online store', description: 'Products with photos, categories and orders, with payment options for customers who don’t have a card.' },
      { title: 'Platforms with user accounts', description: 'Marketplaces, job or service portals, with accounts, roles, messaging and subscription plans.' },
    ],
    deliverables: [
      'Website published on your domain',
      'Full source code',
      'Basic user guide',
      '1–2 hours of training for your team',
      '30 days of post-launch support',
    ],
    pricingFactors: [
      'Type of website: informational, with a dashboard, store or platform with user accounts',
      'Number of pages and sections',
      'User accounts and roles',
      'Payments, maps, email, WhatsApp or other integrations',
      'Multiple languages',
      'Custom design or built on an existing base',
      'Visual identity (logo, colours and typeface), if you don’t have one yet',
    ],
    timeline: '2 to 12 weeks depending on scope',
    faqs: [
      {
        question: 'Can I update the website myself?',
        answer: 'Yes, if we include a dashboard. We decide this when defining the scope, depending on how often you’ll change the content.',
      },
      {
        question: 'Can you help me with the domain and a professional email address?',
        answer: 'Yes. We guide you through registering your domain and setting up an email address with your name. If you already have them, we work with those.',
      },
      {
        question: 'What if I don’t have a logo yet?',
        answer: 'We can take care of it. Before starting the website, we work with you on a basic visual identity: logo, colours and typeface. It’s an optional extra, quoted separately: if you already have your own, you don’t pay for it.',
      },
      {
        question: 'How do I get paid if my customers don’t have cards?',
        answer: 'There are several options: orders paid by bank transfer, in cash or by mobile payment and confirmed from the dashboard, or a payment gateway when it makes sense. We look at it based on your business.',
      },
      {
        question: 'Do I own the website?',
        answer: 'Yes. Once payment is complete, the code and the content are yours.',
      },
    ],
  },
  'apps-moviles': {
    title: 'Mobile apps',
    description: 'Android and iPhone apps for your customers, your team or your delivery riders, that work well even when the connection drops.',
    longDescription:
      'We develop native Android apps, which is where most of your users are, and cross-platform apps with Flutter when you also need to reach iPhone users without doubling the budget. They almost always come with a server and an admin dashboard, and we take care of all of it.\n\nWe design every app for real-world use: mid-range phones, mobile data that comes and goes, notifications that arrive and processes that aren’t lost if the connection cuts out.',
    forWho: [
      'You want your customers to order, book or buy from their phones.',
      'Your team works out in the field (riders, sales reps, technicians) and needs a tool.',
      'You need to reach your users with notifications.',
      'Your customers mostly use their phones and your website is no longer enough.',
    ],
    examples: [
      { title: 'App for your customers', description: 'Orders, bookings, catalogue, tracking and notifications.' },
      { title: 'App for your team', description: 'For riders, sales reps or field staff, with features that remain available offline.' },
      { title: 'Management app', description: 'Your business on your phone: sales, cash register and statistics in real time.' },
      { title: 'App connected to devices', description: 'Point-of-sale terminals, receipt printers or scanners, integrated through their development kits.' },
    ],
    deliverables: [
      'Signed app ready to publish',
      'Full source code',
      'Technical documentation',
      'Publishing on Google Play (optional)',
      '30 days of post-launch support',
    ],
    pricingFactors: [
      'Android only or iPhone too',
      'Number of screens and flows',
      'Server and admin dashboard: new or existing',
      'Payments, maps, camera, notifications or other integrations',
      'Offline operation',
      'Custom design or one you provide',
    ],
    timeline: '4 to 16 weeks depending on complexity',
    faqs: [
      {
        question: 'Android, iPhone or both?',
        answer: 'In Equatorial Guinea most users have Android, so that is usually the starting point. If you also need iPhone, we use Flutter to build both from a single codebase.',
      },
      {
        question: 'Does it work without internet?',
        answer: 'It can be designed to store data on the phone and sync it when the connection comes back. We decide this at the start, because it changes how the app is built.',
      },
      {
        question: 'Who publishes the app on Google Play?',
        answer: 'We can do it. We recommend that the Google developer account is in your name, so the app belongs to you.',
      },
      {
        question: 'Do I need a website as well?',
        answer: 'Not always. Sometimes a well-built mobile-friendly website is enough to get started; we’ll tell you honestly before quoting.',
      },
    ],
  },
  'sistemas-de-gestion': {
    title: 'Custom management systems',
    description: 'Software to organise your business or your school: cash register and sales, stock, students and enrolment, orders and dashboards, even without internet.',
    longDescription:
      'We replace notebooks, spreadsheets and phone calls with a system where every piece of data lives in one place and each person sees what they need. A cash register that balances, stock that is always up to date, reports that generate themselves and your business on your phone even when you’re away.\n\nWe adapt it to the way you work: roles and permissions for each job, offline operation when the connection isn’t reliable, and use from a computer, a browser or an Android app. We start from systems that already work, such as GestEscolar or our point-of-sale system, or build it from scratch.',
    forWho: [
      'The cash register doesn’t balance at closing time and nobody knows why.',
      'You keep track of students, payments, stock or orders in Excel or in notebooks.',
      'You want to know how the business is doing from your phone without calling anyone.',
      'Each employee needs to see and do different things.',
      'The connection fails and you can’t afford to stop working.',
    ],
    examples: [
      { title: 'Point of sale and cash register', description: 'Sales, end-of-shift cash-ups, receipts and operators with PINs, for shops, pharmacies and restaurants.' },
      { title: 'Inventory and purchasing', description: 'Stock deducted with every sale, low-stock alerts, goods received and suppliers.' },
      { title: 'School management', description: 'Students, enrolment and fees, grades and report cards ready to print, without depending on the internet.' },
      { title: 'Dashboards', description: 'Sales, users, orders or content with date filters, on the web or in an Android app.' },
    ],
    deliverables: [
      'System installed on your computers or published in the cloud',
      'Full source code',
      'User manual',
      'Staff training',
      '30 days of post-launch support',
    ],
    pricingFactors: [
      'Modules needed: cash register, stock, students, orders, reports…',
      'Number of users, roles and locations',
      'Offline operation',
      'Connection to printers, barcode scanners or scales',
      'Importing the data you already have',
      'Custom reports',
    ],
    timeline: '4 to 14 weeks depending on modules',
    faqs: [
      {
        question: 'In the cloud or installed on my premises?',
        answer: 'It depends on your connection and whether you want to check the data from elsewhere. Installed on your local network, it works without internet; in the cloud, you can see it from anywhere. The two can also be combined: the local system keeps working and syncs when there is a connection.',
      },
      {
        question: 'Can you transfer the data I already have in Excel?',
        answer: 'We look into it at the start of the project. Importing what you already have saves typing everything in again by hand.',
      },
      {
        question: 'What equipment do I need?',
        answer: 'For most businesses a computer or a tablet, a receipt printer and, if you sell many products, a barcode scanner are enough. We tell you what to buy before we start.',
      },
      {
        question: 'What happens if the power or the internet goes down?',
        answer: 'If the system is designed to work offline, transactions are saved on the device and synced when the connection returns. For power cuts we recommend a UPS or a terminal with a battery.',
      },
    ],
  },
  'oficina-digital-microsoft-365': {
    title: 'Digital office with Microsoft 365',
    description: 'Your organisation’s case files, approvals, documents and email in Microsoft 365, with Teams as the office: every matter with its own number, owner and deadline.',
    longDescription:
      'For institutions, companies and organisations where matters still travel in folders from desk to desk. We build a system on Microsoft 365 in which every request gets a registration number and a case file, reaches the person who has to act on it automatically, and management can approve, return or sign it from a computer or a phone. Everything is recorded: who received each matter, who reviewed it and when it was decided.\n\nStaff work from Microsoft Teams and don’t need to know what runs behind it: SharePoint, Microsoft Lists and Power Automate. We build it inside your organisation’s own Microsoft 365 and in its name, with role-based permissions and two-step verification, and hand it over fully documented. We start with what is used most, phase out paper step by step and train your team in person.',
    forWho: [
      'Matters circulate in folders and nobody knows where each one is until someone asks.',
      'Management has to be in the office to decide or sign, and a trip brings everything to a halt.',
      'Documents are scattered across filing cabinets, personal email accounts and WhatsApp.',
      'When someone changes roles or leaves, the information leaves with them.',
      'Your team uses personal email addresses instead of one with your organisation’s name.',
    ],
    examples: [
      { title: 'Digital registry and case files', description: 'Every request, letter or document that comes in gets a number and a case file that brings everything together, from arrival to archive.' },
      { title: 'Management approvals', description: 'One inbox with everything awaiting a decision and a traffic-light view of deadlines, to approve, return or request information from a phone.' },
      { title: 'Automatic tasks and reminders', description: 'Every decision becomes tasks with an owner and a deadline, and the system warns you when something falls behind.' },
      { title: 'Online desk for external requests', description: 'A web form where partners, suppliers or members of the public submit requests with documents and check their status.' },
      { title: 'Shared email and documents', description: 'Email on your organisation’s domain, Teams for meetings and chat, and documents in SharePoint with versions and permissions.' },
      { title: 'Progress dashboards', description: 'What is pending, what is late and how each department is doing, on a single screen.' },
    ],
    deliverables: [
      'System set up in your organisation’s own Microsoft 365, in its name',
      'Teams apps for staff and for management',
      'Role-based permissions and two-step verification',
      'User manual and short guides for each process',
      'In-person training by role',
      '30 days of support after handover',
    ],
    pricingFactors: [
      'Number of departments, processes and users',
      'Whether you already have Microsoft 365 or are starting from scratch',
      'Online desk for external requests',
      'Migration of existing email and documents',
      'Electronic signature, advanced dashboards or other components with an additional Microsoft cost',
      'Number of people and training sessions',
    ],
    timeline: 'From 1 week (email and Teams) to 4 months (full system)',
    faqs: [
      {
        question: 'Do I need to buy Microsoft licences?',
        answer: 'Everyone who uses the system needs a Microsoft 365 licence. If you already have them, we use them; if not, we work out how many you need and of which type before you buy anything, and you pay Microsoft or its reseller directly. If your organisation is a non-profit, Microsoft offers free or discounted licences: we help you check whether you qualify.',
      },
      {
        question: 'Why Microsoft 365 rather than custom software?',
        answer: 'Because many organisations already pay for it or need it for email, and their staff already know Teams, Word and Excel. Building on top of it is faster, comes with the vendor’s support and doesn’t depend on your own server. If your case calls for a custom system, we’ll tell you.',
      },
      {
        question: 'Do we have to stop using paper overnight?',
        answer: 'No. First, paper that arrives is scanned at reception and handled in the system; then internal copies are no longer printed; and finally processes are handled only digitally, with whatever exceptions you decide.',
      },
      {
        question: 'Does approval in the system replace a signature?',
        answer: 'An approval records who decided what, and when. Signing contracts or resolutions with legal validity requires an electronic signature solution, which we integrate once your legal department has approved it.',
      },
      {
        question: 'Who owns the system?',
        answer: 'Your organisation does. It is built inside its own Microsoft 365, with institutional accounts, and handed over documented so that any technician can maintain it.',
      },
    ],
  },
  'ia-y-automatizacion': {
    title: 'AI assistants and automation',
    description: 'Assistants that serve your customers on WhatsApp and on your website using your own information, and automation of the repetitive tasks you do by hand today.',
    longDescription:
      'An AI assistant answers your customers at any time of day using only the information you give it: catalogue, prices, opening hours, frequently asked questions. If it doesn’t know something, it says so and hands the conversation over to a person. It takes orders, sends you reports and only does what you allow it to.\n\nWe also automate processes: reports that are generated and sent on their own, data that moves from one system to another without copying and pasting, and alerts when something isn’t right. Tasks that cost you hours every week today and that a program does in seconds.',
    forWho: [
      'You answer the same questions on WhatsApp all day long.',
      'You lose customers who write outside opening hours.',
      'You prepare the same report by hand every week.',
      'You copy data from one place to another: Excel, email, systems that don’t talk to each other.',
    ],
    examples: [
      { title: 'Assistant for WhatsApp and the web', description: 'Answers with your business information, takes orders and hands over to a person when needed.' },
      { title: 'Automatic reports', description: 'Sales, activity or key figures delivered to your inbox as a PDF every week.' },
      { title: 'Data collection and organisation', description: 'Information from websites, documents or files, organised and ready to use.' },
      { title: 'Alerts and monitoring', description: 'A WhatsApp message if your website goes down or a key figure goes out of the normal range.' },
    ],
    deliverables: [
      'Working assistant or automation',
      'Dashboard to manage documents and review conversations (assistants)',
      'Documentation and user guide',
      'Training for your team',
      '30 days of post-launch support',
    ],
    pricingFactors: [
      'Channels: web, WhatsApp, email',
      'Volume of conversations (AI usage costs and some WhatsApp message fees)',
      'Connections to your systems: orders, calendar, email',
      'Amount and organisation of the starting information',
      'Complexity of the process to automate',
      'Frequency: on demand, scheduled or real time',
    ],
    timeline: 'Automations: 1 to 6 weeks · Assistants and AI: 4 to 16 weeks',
    faqs: [
      {
        question: 'Does the assistant make up answers?',
        answer: 'It is configured to answer only with your information. If it can’t find the answer, it says so and hands the conversation over to a person. We review the first conversations with you.',
      },
      {
        question: 'Can it answer on my WhatsApp?',
        answer: 'It connects through Meta’s WhatsApp Business API, which normally uses a dedicated number. We help you with the setup and with verifying your business.',
      },
      {
        question: 'How much does it cost to run?',
        answer: 'Besides the setup, there is a usage cost for the AI service and, on WhatsApp, for some messages. We estimate it based on your volume before we start.',
      },
      {
        question: 'What information does it need?',
        answer: 'Whatever you already have: catalogue, prices, opening hours, frequently asked questions and terms, in documents, on your website or in a spreadsheet.',
      },
    ],
  },
  'medios-de-comunicacion': {
    title: 'Platforms for media outlets',
    description: 'Websites and apps for radio and television: live streaming, podcasts and a content library, with your outlet’s identity.',
    longDescription:
      'We take your radio or TV station online: live streaming on the web and on mobile, on-demand programmes, podcasts and a well-organised content library, all with your outlet’s identity.\n\nIf you don’t yet have the infrastructure to broadcast online, we plan it from scratch with you. And since your audience will mostly watch or listen on their phones, everything is designed for mobile first.',
    forWho: [
      'Your audience wants to watch or listen on their phones, including from abroad.',
      'Your programmes are lost once they have aired.',
      'Your website doesn’t reflect your outlet’s image or is hard to update.',
      'You want to start broadcasting online and don’t know where to begin.',
    ],
    examples: [
      { title: 'Live streaming', description: 'Live radio and television on the web and in an app.' },
      { title: 'On demand and podcasts', description: 'Programmes, interviews and podcasts organised to watch or listen to whenever you like.' },
      { title: 'News portal', description: 'With a dashboard so the newsroom can publish without depending on a developer.' },
      { title: 'Your outlet’s app', description: 'Live broadcast, schedule, news and notifications on your audience’s phones.' },
    ],
    deliverables: [
      'Website and/or app with your outlet’s identity',
      'Content management dashboard',
      'Live streaming set up and running',
      'Team training',
      '30 days of post-launch support',
    ],
    pricingFactors: [
      'Website, app or both',
      'Live radio, live TV or both',
      'Audience size and volume of content',
      'Whether online broadcasting infrastructure already exists',
      'Number of languages',
      'Existing content to migrate',
    ],
    timeline: 'Defined in the proposal according to scope',
    faqs: [
      {
        question: 'Do we need our own servers to broadcast?',
        answer: 'Not necessarily. There are streaming services you pay for by usage; we recommend the option that best fits your audience and budget, or we build it from scratch if you prefer.',
      },
      {
        question: 'Can people watch from abroad?',
        answer: 'Yes. Online broadcasting reaches any country, unless rights over some content prevent it.',
      },
      {
        question: 'Who publishes the content?',
        answer: 'Your team, from a simple dashboard. We train them so they can work on their own.',
      },
    ],
  },
  'ciberseguridad-para-negocios': {
    title: 'Cybersecurity for businesses',
    description: 'We check your website and your business accounts, clean up anything infected and put the basic protections in place. Even if we didn’t build the website.',
    longDescription:
      'Hardly any attack on a small business is aimed at that business in particular. They are programs that roam the internet trying doors: a reused password, an outdated plugin, the account of someone who no longer works with you. They go in wherever they find one open.\n\nWe start by looking at where you stand: the website, the domain, the backups and who has access to what. You get a report you can understand without being technical, with the urgent things first, and you decide what we fix.\n\nIf something has already happened, the order changes. First the website is closed so nobody else is at risk, then a copy is kept as evidence, and only then is it cleaned. So if you suspect something, write to us before deleting anything.',
    forWho: [
      'Your website shows things you didn’t put there, or Google warns that it’s dangerous.',
      'Someone built the website years ago and nobody has updated it since.',
      'You don’t know how many people can get into the admin panel, the email or the business’s social media.',
      'You keep data about customers, students or patients and don’t know whether it’s protected.',
      'Someone has tried to scam a member of your team by WhatsApp or email.',
    ],
    examples: [
      { title: 'Security review', description: 'We look at the website, the domain, the email and the backups, and tell you what’s fine, what’s urgent and what can wait.' },
      { title: 'Cleaning an infected website', description: 'We find every piece, remove them all at once so they can’t reinstall themselves, and check the doors they may have used to get in.' },
      { title: 'Accounts and access', description: 'One account per person, two-step verification, and no more access for people who have left.' },
      { title: 'Backups that can be restored', description: 'Automatic backups outside the server and a restore test, so you know they work.' },
      { title: 'Training for your team', description: 'A hands-on session to spot scams and protect accounts, using the exercises from our free book (in Spanish).' },
    ],
    deliverables: [
      'A report in plain language, with the urgent things first',
      'A list of who has access, where and with what permissions',
      'A written explanation of what we changed',
      'A one-page sheet with what to do and who to call if something happens',
    ],
    pricingFactors: [
      'Size of the website and what it’s built with',
      'Whether it’s a review or there’s already an infection',
      'Whether there’s a clean backup to start from',
      'Number of accounts and people with access',
      'Hours of training, if you want it',
    ],
    timeline: 'Review: about a week · Clean-up: depends on the state of the website',
    faqs: [
      {
        question: 'I think my website has been hacked. What do I do right now?',
        answer: 'Don’t delete anything and stay out of the admin panel. Ask your hosting company to close the website from their side and write to us on WhatsApp. The rest of the steps, in order, are in our guide “Has your website been hacked?”.',
      },
      {
        question: 'Do you need my passwords?',
        answer: 'No. You create a separate account for us and delete it when we finish. If anyone asks for yours, even if they say they’re calling from BKLN, don’t give it to them.',
      },
      {
        question: 'Do you work on websites you didn’t build?',
        answer: 'Yes. We ask for your written permission, as the owner of the website, and tell you before we start what we’re going to look at.',
      },
      {
        question: 'Can you guarantee it won’t happen again?',
        answer: 'No, and be wary of anyone who does. What we do is make it much harder for whoever tries, and leave you ready to recover quickly if it happens.',
      },
      {
        question: 'Do you do penetration tests or certifications?',
        answer: 'No. We review, clean and protect. If your company needs a penetration test or a certification, we help you ask for it properly and understand what you’re given.',
      },
      {
        question: 'And who looks after it afterwards?',
        answer: 'You can do it yourself with the list we leave you, or we can take care of it for a maintenance fee.',
      },
    ],
  },
  'mantenimiento-y-soporte': {
    title: 'Maintenance and support',
    description: 'We look after your website or app after launch, even if we didn’t build it: updates, backups, fixes and small changes.',
    longDescription:
      'A website or app without maintenance deteriorates even if nobody touches it: certificates expire, outdated components break, Google Play rules change and security flaws appear. We make sure it keeps working so you can focus on your business.\n\nWe work with a monthly or yearly fee depending on what you need, and we also take over projects built by another provider: first we check what state they are in and tell you clearly what needs fixing.',
    forWho: [
      'Your website or app was built by someone who is no longer available.',
      'You don’t know whether your data is backed up.',
      'You need small changes from time to time and have nobody to ask.',
      'Your website is slow, shows errors or something has stopped working.',
    ],
    examples: [
      { title: 'Updates and security', description: 'We keep components, certificates and dependencies up to date.' },
      { title: 'Backups', description: 'Regular backups of data and files, and checks that they can actually be restored.' },
      { title: 'Monitoring', description: 'We let you know if the website goes down or something stops working, often before your customers notice.' },
      { title: 'Changes and improvements', description: 'Hours every month for changes to text, prices, sections or small features.' },
      { title: 'Hosting and domain', description: 'We handle renewals and configuration so nothing expires by oversight.' },
    ],
    deliverables: [
      'Initial review of the state of the project',
      'Written maintenance plan',
      'Regular report of the work done',
      'Priority handling of incidents',
    ],
    pricingFactors: [
      'Size and technology of the project',
      'The state we receive it in',
      'Frequency of backups and reviews',
      'Hours of changes included each month',
      'Response time for incidents',
    ],
    timeline: 'Monthly or yearly fee',
    faqs: [
      {
        question: 'Will you take over a website you didn’t build?',
        answer: 'Yes. We start with a review to see what state it is in and what risks it carries, and from there we propose a plan.',
      },
      {
        question: 'What happens if something breaks at the weekend?',
        answer: 'It depends on the plan you choose. Response times are agreed in writing from the start.',
      },
      {
        question: 'Do I need maintenance if my website is simple?',
        answer: 'It needs less, but not none: the domain and the certificate expire and components get old. For a simple website a light plan is usually enough.',
      },
    ],
  },
  'consultoria-y-formacion': {
    title: 'Consulting and training',
    description: 'A second opinion before you invest, a technical review of what you already have, and training: classes for your team or for you, including preparation for a certification.',
    longDescription:
      'Sometimes you don’t need us to build anything, but someone experienced to tell you whether you’re on the right track. We review another provider’s quote before you sign, audit a website or app you already have, or help you decide which technology suits your project.\n\nWe also train and support people: staff who will use a new system, developers who want to improve their practices and anyone preparing for a certification, such as Odoo 19. We start from our free books and the real projects we build: we explain, practise with you and answer your questions until you master it.\n\nClasses can be for one person or for a team, online or in person, at your premises or at our office in Banapa (Malabo). The price depends on the hours and we agree it with you.',
    forWho: [
      'You have a quote from another provider and don’t know whether it’s reasonable.',
      'You’re about to invest in a digital project and want to make the right decisions before starting.',
      'Your website or app keeps failing and you want to know why.',
      'Your team needs training to make the most of a tool or to grow as developers.',
      'You’re preparing for a certification, such as Odoo’s, and want someone to guide you.',
    ],
    examples: [
      { title: 'Second opinion on quotes', description: 'We review the scope, price, timelines and terms of a proposal before you sign it.' },
      { title: 'Technical audit', description: 'Security, performance, code quality and risks of an existing website or app, with a prioritised report.' },
      { title: 'Project planning', description: 'We help you define scope, priorities and technology before you request quotes.' },
      { title: 'Team training', description: 'Hands-on sessions for staff who will use a system or for development teams, at your premises, at ours or online.' },
      { title: 'Certification preparation', description: 'Classes and guided practice for the Odoo 19 exam, with our free book, mock exams and answers to your questions, for one person or for a team.' },
    ],
    deliverables: [
      'Report with findings and recommendations',
      'Prioritised action plan',
      'Classes for one person or a team, in person or online',
      'Follow-up afterwards (optional)',
    ],
    pricingFactors: [
      'One-off review or ongoing support',
      'Size of the system or project to review',
      'Number of hours or sessions',
      'Written report or sessions only',
      'Online or in person, at your premises or ours',
      'Number of people to train',
    ],
    timeline: '1 to 8 weeks depending on scope',
    faqs: [
      {
        question: 'Do you review other companies’ quotes even if we don’t end up working together?',
        answer: 'Yes. The review is a service in its own right and doesn’t commit you to anything else.',
      },
      {
        question: 'Is the training in person?',
        answer: 'As you prefer: at your premises, at our office in Banapa (Malabo) or online.',
      },
      {
        question: 'How much does a training session or class cost?',
        answer: 'It depends on the hours and the number of people. We propose a plan based on what you need and agree the price with you.',
      },
      {
        question: 'Can you help me prepare for the Odoo certification?',
        answer: 'Yes. The book is free and enough to prepare on your own; if you’d rather have support, we run classes with practice on a test database and mock exams up to the exam.',
      },
      {
        question: 'Do you train developers?',
        answer: 'Yes: best practices, code review and specific technologies. You can also find our courses on this website.',
      },
    ],
    technologies: ['Code review', 'Architecture', 'Security', 'Performance', 'DevOps'],
  },
  'erp-odoo-sap': {
    title: 'ERP: Odoo and SAP',
    description: 'Purchasing, warehouses, sales, invoicing and accounting in a single system. We implement Odoo with Equatorial Guinea’s accounting, and we develop and integrate SAP.',
    longDescription:
      'An ERP is the system where the whole company lives: what you buy, what you have in each warehouse, what you sell, what you are owed and what you owe. When goods come in, stock goes up and the accountant sees the supplier’s bill; when a sale goes out, stock goes down and the invoice is created automatically. Nobody copies data from one spreadsheet to another.\n\nWe implement Odoo from start to finish: we analyse how you work, configure what Odoo already includes (Equatorial Guinea’s SYSCOHADA accounting, CFA francs, euros and dollars, several warehouses), move your data over from Excel, train each team and stay with you after go-live. We also use it in our own company, so we show it to you working before we start.\n\nIf your company already runs SAP, we develop in ABAP, connect SAP to your other applications and build the reports and screens you are missing. And if you are still choosing, we tell you frankly what suits you: Odoo, SAP or something simpler.',
    forWho: [
      'Every department keeps its own spreadsheet and the numbers don’t add up at the end of the month.',
      'You import goods and don’t know what each product really costs once freight and customs are added.',
      'You buy in euros or dollars, sell in CFA francs, and everyone works out the exchange rate their own way.',
      'You have warehouses in Malabo and Bata and nobody knows what is in each one without phoning.',
      'You bill hours or services per project and some hours never get invoiced.',
      'Your accountant re-types everything into another program to close the month.',
      'You already use SAP and need a development, a report or a connection to another application.',
    ],
    examples: [
      { title: 'Purchasing and imports', description: 'Supplier orders in euros or dollars, receipt into the warehouse, and freight, customs and transport spread over the cost of each product.' },
      { title: 'Warehouses and traceability', description: 'Stock per warehouse, transfers between Malabo and Bata, serial and lot numbers, and alerts when something drops below the minimum.' },
      { title: 'Sales and invoicing', description: 'Quotations, orders, deliveries and invoices with your logo, in CFA francs or foreign currency, with payments and amounts due always in view.' },
      { title: 'Equatorial Guinea accounting', description: 'SYSCOHADA chart of accounts, VAT and currencies set up from day one, so the accounts come out of the daily work itself.' },
      { title: 'Projects and billable hours', description: 'Each service order creates its project; the team logs its hours and you invoice what was done, not what was estimated.' },
      { title: 'Maintenance, expenses and staff', description: 'Scheduled servicing for vehicles, generators and equipment, travel expenses with approval, and employee records.' },
      { title: 'Several companies in one system', description: 'Groups with more than one company: each with its own accounts and permissions, and management with the overall view.' },
      { title: 'SAP development and integration', description: 'ABAP programs and reports, enhancements, connections to other applications through OData services, BAPI/RFC or IDoc, and Fiori screens.' },
    ],
    deliverables: [
      'Analysis of your processes and a fixed proposal before anything is configured',
      'System set up in your company’s name, with your data migrated',
      'Role-based permissions and document templates with your branding',
      'Manuals and role-based training: purchasing, warehouse, sales, accounting and management',
      'Support after go-live',
    ],
    pricingFactors: [
      'Number of companies, departments and users',
      'Which Odoo apps you need and which edition (Community or Enterprise)',
      'Hosting: Odoo’s cloud or your own server',
      'Data to migrate and what state it is in',
      'Custom developments and integrations with other systems',
      'For SAP: scope of the development or integration and access to your environments',
    ],
    timeline: '6 to 12 weeks for a company with 4–6 departments; SAP developments depending on scope',
    faqs: [
      {
        question: 'Odoo or SAP?',
        answer: 'For most small and mid-sized companies and groups, Odoo: it is implemented in weeks, costs much less and covers purchasing, warehouse, sales, accounting and projects. SAP makes sense for large companies or when the parent company requires it. If you already have SAP, we work on it; if you are choosing, we tell you frankly after looking at your processes.',
      },
      {
        question: 'Does it work for Equatorial Guinea’s accounting?',
        answer: 'Yes. Odoo includes the official localisation for Equatorial Guinea, with the SYSCOHADA chart of accounts, and handles CFA francs, euros and dollars. Before filing any returns we validate it with your accountant or auditor.',
      },
      {
        question: 'Do I have to pay for licences?',
        answer: 'It depends on the edition. Odoo Community is free and is installed on your own server; Enterprise is paid per user per month directly to Odoo and includes more apps and updates. We recommend the one that fits what you need and work out how many users you need before you buy anything.',
      },
      {
        question: 'What happens if the internet goes down?',
        answer: 'Odoo’s cloud needs a connection. If your connection is unreliable, it can be installed on a server inside your office, with backups kept off-site. We decide together after looking at your connection, your power supply and the UPS units or generators you have.',
      },
      {
        question: 'Does it include payroll?',
        answer: 'Odoo does not yet include ready-made payroll for Equatorial Guinea. It can be set up as a custom configuration, but we recommend leaving it for a second phase and starting with purchasing, warehouse, sales and accounting.',
      },
      {
        question: 'We are a group with several companies. Do we do everything at once?',
        answer: 'We don’t recommend it. We start with one company and a few departments, go live, and then add the rest. Trying to do everything at once is the number one reason ERP projects fail.',
      },
      {
        question: 'We already use SAP. What can you do?',
        answer: 'ABAP developments (programs, reports, forms and enhancements), integrations with other applications through OData, BAPI/RFC or IDoc, and Fiori screens. We work in your development environment and move changes to production following your procedure.',
      },
      {
        question: 'Can you prepare our team for the Odoo certification?',
        answer: 'Yes. Besides the role-based training that comes with the implementation, we run classes for the Odoo 19 Functional Certification exam, with our free book and mock exams, online or at your premises.',
      },
    ],
  },
}
