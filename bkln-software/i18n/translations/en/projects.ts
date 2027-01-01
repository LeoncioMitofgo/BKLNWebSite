import type { ProjectText } from '../../content'

export const projects: Record<string, ProjectText> = {
  'bkln-en-odoo': {
    title: 'BKLN on Odoo',
    description: 'We run our own company on Odoo, with Equatorial Guinea’s accounting, and we have a complete demo company: imported purchases at their real cost, warehouses in Malabo and Bata, sales, invoices, projects billed by the hour and maintenance.',
    longDescription:
      'Before implementing Odoo in an organisation, we use it in our own. BKLN Software & Systems is run on Odoo with the official localisation for Equatorial Guinea: the SYSCOHADA chart of accounts, VAT and the CFA franc as the main currency, with the euro at its fixed parity and the dollar at its exchange rate for purchases from abroad.\n\nAlongside it we have a demo company that buys, stores and sells, which we show live to anyone who asks, so they can see what their day-to-day would look like before deciding. An opportunity comes into the CRM, becomes a quotation and then an order, the warehouse delivers and the invoice is created automatically. What has been paid and what is still due are always in view.\n\nWhere it shows most is in the cost of imported goods. Freight, customs and transport from the port arrive on separate bills, sometimes weeks after the purchase. Odoo spreads them over the goods received and updates the cost of each product: in the demo, a laptop bought for 410,000 FCFA actually costs 544,436 FCFA once it is in the warehouse. Margins are calculated with that figure, not with the purchase price.\n\nStock is kept per warehouse, in Malabo and in Bata, with a serial number for the equipment that needs one. Services are invoiced for what was done: when an installation order is confirmed, the project is created, the team logs its hours on each task and the invoice picks up the real hours (42 of the 60 quoted in the example). The same system schedules maintenance for generators, vehicles and servers, and collects staff travel expenses with their approval.\n\nWe don’t load data by hand: we bring it in with programs that check every step, just as we do when we move a client’s spreadsheets into Odoo. The screenshots come from our Odoo with demo data: the customers, products, amounts and people are made up.',
    sector: 'Business management (ERP)',
    tagline: 'Imported purchases at their real cost, warehouses in Malabo and Bata, and Equatorial Guinea’s accounting in one system.',
    challenges: [
      'Equatorial Guinea accounting (SYSCOHADA, VAT, CFA francs) with suppliers who invoice in euros and dollars',
      'Knowing the real cost of imported goods when freight, customs and transport arrive on separate bills, weeks later',
      'Two warehouses in different cities and equipment that has to be tracked one by one by serial number',
      'Invoicing services for the hours actually worked, without parallel spreadsheets',
      'Loading master data and documents without typing errors, in a repeatable way',
    ],
    solutions: [
      'Official Equatorial Guinea localisation; euro at the fixed parity of 655.957 FCFA and dollar with a dated exchange rate',
      'Landed costs spread by value or by quantity over each receipt, with average cost per product',
      'One warehouse per city with internal transfers, receipts and deliveries, and serial numbers from receipt onwards',
      'Services that create their project when the order is confirmed; hours logged on tasks flow straight into the invoice',
      'Data and documents loaded over XML-RPC with idempotent scripts that check every step',
    ],
  },
  'bkln-marketplace': {
    description: 'A classified ads website for the whole of Equatorial Guinea: buying and selling between individuals and businesses, real-time chat, Premium shops and a moderation panel. Built for mobile phones and slow connections.',
    longDescription:
      'Equatorial Guinea had no buy-and-sell website built for its market: prices in CFA francs, buyers who almost always browse on their phones and very few card payments. BKLN Marketplace is our own product to fill that gap: ads of every kind, from cars and flats to phones, furniture or services, in Malabo, Bata and the rest of the country.\n\nAnyone can browse the ads without an account. With an account, people post an ad in four steps from their phone, save favourites and talk to the seller in a real-time chat with photos, without giving out their phone number. If the seller wants, a WhatsApp button appears too, but only for signed-in users: the phone number is never public and never shows up on Google.\n\nThere are two plans. Normal is free. Premium, from 1 to 12 months, gives more ads at once, more photos, a place among the featured ads and a shop with its own address. As hardly anyone pays by card, Premium is paid at our office in Malabo or, from elsewhere, through a money transfer agency, and we activate it from the admin panel. The platform is ready to add mobile payments later.\n\nTo keep the site trustworthy, any user can report an ad or a conversation: after three reports, the ad is hidden automatically until a moderator reviews it. Ads with banned terms are not published, and the panel brings together payments, reports and users, with a log of every action.\n\nEverything is designed for a basic Android phone on 3G: photos are compressed on the phone itself before uploading, each screen comes from the server in a single round trip, and the website can be installed on the home screen like an app, with alerts for new messages. More than 500 automated checks run through its real flows, from signing up to moderating from the panel.',
    sector: 'Classified ads',
    tagline: 'Ads for the whole country, built for a basic Android phone on 3G: photos compressed on the phone itself and chat without sharing your number.',
    status: 'In development',
    challenges: [
      'Users on low-end phones with slow, expensive 3G connections: every photo and every trip to the server counts',
      'Putting buyers and sellers in touch without exposing their phone numbers',
      'Charging for a paid plan in a market where hardly anyone uses a card',
      'Keeping the site free of scams, banned ads and spam without a large moderation team',
    ],
    solutions: [
      'Photos converted to WebP and resized on the phone itself, with location data removed; pages built on the server with their data fetched in parallel',
      'An in-app real-time chat with photos and push notifications; the WhatsApp button is only visible to signed-in users and only if the seller turns it on',
      'Payment at the office or through a money transfer agency and activation from the panel, with each plan’s limits in an editable configuration rather than in the code',
      'Reports with automatic hiding after the third one, banned terms matched as whole words, blocking, and permissions enforced in the database itself (Row Level Security)',
    ],
  },
  pasa: {
    title: 'Tickets for Crazy December',
    description: 'QR ticket sales and door control for Crazy December, the two parties +240 Dream Team Party held in Accra (Ghana) in December 2026: each seller recorded the payment, the buyer got the ticket on WhatsApp and the doormen scanned it with their phones.',
    longDescription:
      '+240 Dream Team Party, a group of Equatoguinean students in Accra (Ghana), organised Crazy December: two back-to-back parties on 25 and 26 December 2026. Tickets were sold by hand and paid for through MoMo, Ghana’s mobile money, or in cash. They needed to know how much each seller had taken, get the tickets to the buyers and control the door on both nights without paper lists.\n\nWe built them a web app with the event’s look that opened in the phone’s browser, with nothing to install. The seller entered the buyer’s name and WhatsApp number, the ticket type (VIP, Local or Guest), the amount and the payment method. The app created a unique QR code and wrote the WhatsApp message with the link to the ticket, and the buyer received it in their chat.\n\nAt the door, each doorman scanned with their phone. The whole screen turned green or red and showed the ticket type in large letters, so each person could be sent to the right area. The same ticket was valid for both parties, once at each, and nobody could get in twice on the same night, even if two doormen scanned the same QR code at the same time. The organiser chose which party was on, because the night ran past midnight and the phone’s date couldn’t tell.\n\nEach member of the team logged in with their PIN and only saw what concerned them. The organiser followed live what had been taken, each seller’s takings, with cash and MoMo shown separately, and how many people had come in each night.\n\nThe app was used for everything: selling the tickets, sending them and controlling the door on both nights. In total, more than 100 tickets. This project gave rise to Pasa, our ticketing system for any organiser. The screenshots come from a copy with made-up data: real guests’ details never leave the app.',
    sector: 'Events',
    tagline: 'Two parties back to back, a single QR ticket sent on WhatsApp and the door controlled from each doorman’s phone.',
    challenges: [
      'Hand sales, by MoMo or cash, spread across several sellers: they needed to know at all times how much each one had taken',
      'Two parties on the same ticket: each QR code had to work once on each night, and never twice on the same night',
      'Doormen in a hurry, at night and with loud music: the scan result had to be understood without reading',
      'Sending each ticket on WhatsApp without the paid WhatsApp API and without saving the buyer’s number to the contacts',
    ],
    solutions: [
      'Each ticket stores who sold it, the amount paid and the payment method; the summary adds up each seller’s takings live',
      'One entry per ticket and per night, guaranteed in the database: even if two doormen scan the same QR code at once, only one gets through',
      'A full-screen green or red result, with vibration and sound, and the ticket type in large letters in its colour',
      'A WhatsApp link that opens the buyer’s chat with the message and the link to their ticket already written',
    ],
  },
  brookai: {
    description: 'An AI assistant that already serves the customers of a clothing shop. It answers on the website and on WhatsApp at any time, using each organisation’s own information, and when it doesn’t know something it hands the conversation to a person.',
    longDescription:
      'BrookAI is an AI assistant that serves customers when nobody is available: at night, at weekends or when the team is busy. It answers on the organisation’s website and on WhatsApp. A clothing shop uses it today to serve its customers.\n\nIt answers with what the organisation gives it: catalogues, prices, opening hours, rules or FAQs. It looks for the answer in those documents and, if it can’t find it, says so and hands the conversation to someone on the team instead of making something up.\n\nFrom a dashboard, the organisation uploads its documents, chooses the assistant’s name and tone, reads the conversations and sees which questions it couldn’t answer, which is the best clue to what information is missing. Adding it to a website takes a single line, with nothing else to change.\n\nEach organisation has its own space, with its documents, its conversations and its settings, and none of them sees the others’ data. That is also why agencies and consultants can offer it to their own clients, each under their own brand.',
    sector: 'Customer service',
    tagline: 'Already serving the customers of a clothing shop. It answers on the website and on WhatsApp at any time, using your own documents, and if it doesn’t know something it says so and alerts someone on the team.',
    challenges: [
      'Making the assistant answer only with each client’s real information, without making things up or mixing it with other clients’ data',
      'Complete separation between clients: documents, searches and conversations invisible to the others',
      'A widget that can be embedded in any website without breaking its styles or its code',
      'WhatsApp Business API integration: checking that each message comes from Meta and following each number’s conversation',
    ],
    solutions: [
      'Semantic search (RAG with pgvector and LangChain) always filtered by client: each query only sees the passages from that client’s own documents',
      'Row Level Security in Supabase and API keys stored as hashes per client: even if a request is tampered with, other clients’ data can’t be reached',
      'The widget runs inside a Shadow DOM: its styles and scripts stay isolated from the host website',
      'A webhook that checks Meta’s X-Hub-Signature-256 signature and stores each conversation by phone number',
    ],
  },
  gestescolar: {
    description: 'A complete school management system for schools in Equatorial Guinea — students, enrolment, grades, payments and printable documents. Works without internet and installs in under five minutes.',
    longDescription:
      'Most schools in Equatorial Guinea manage their students in Excel, their payments in notebooks and their report cards by hand. GestEscolar digitises that whole workflow in a system any school secretary can learn to use in a day.\n\nFrom day one, the school can register students with a full record (medical details, guardian, documents), manage enrolment with payment tracking, enter grades by term and generate report cards ready to print. Student ID cards are produced automatically. So are class lists. All from the browser, without installing anything on each computer.\n\nThe system works completely without internet — it runs on the school’s local network. If the server is switched off, nobody loses data: everything is in the local database. To use it from another computer in the school, you just open the browser and type the server’s IP address.\n\nThe full installation takes less than 5 minutes: a .bat file sets up the Python environment, creates the database and starts the server. No IT knowledge is needed to install it or maintain it.',
    sector: 'Education',
    challenges: [
      'Schools with no internet or cloud server — everything has to work offline on the local network',
      'Non-technical staff: installation cannot require any IT knowledge',
      'A complex academic hierarchy: Level → Grade → Class → Subject → Student, with history preserved',
      'Report cards, lists and ID cards that can be printed straight from the browser',
    ],
    solutions: [
      'Local SQLite accessed over the LAN — no external dependencies, no subscriptions, no cloud',
      'A .bat script that installs Python and the dependencies and starts the server with a double click',
      'A 14-table data model with soft deletes — deleted records are kept in the history',
      'CSS @media print with .no-print classes to produce clean documents from any view',
    ],
  },
  'sistema-pos-android-comercios': {
    title: 'POS for the airport trolleys',
    description: 'The POS WallBlue uses to charge for the airport trolley service: Android payment terminals taking cash and card, printed receipts, an owner’s dashboard and cash-ups validated on the server.',
    longDescription:
      'WallBlue runs the airport trolley service. To charge for it, we built a POS for Android payment terminals and a mobile admin dashboard that share the same backend: products, operators, terminals, sales and revenue in one place. Today it processes thousands of payments.\n\nOn the terminal, the operator logs in with a PIN validated on the server, takes payment in cash or by card and hands over a printed receipt. If the connection drops or slows down, the sale is stored on the terminal and sent as soon as the network is back. The owner follows sales, revenue and terminals from the dashboard on their phone, without interrupting the operators.\n\nThe hardware integration covers the receipt printer and the contactless card reader, through the manufacturer’s SDK. Every cash-up is validated on the server: the device never assumes a cash-up went through.\n\nUnder the contract, the code, designs and interface belong to WallBlue. The screens on this page are a recreation with demo data.\n\nStack: Kotlin · Jetpack Compose · Hilt · Room · Retrofit · WorkManager · Supabase · PostgreSQL.',
    sector: 'WallBlue · Airport',
    tagline: 'It processes thousands of payments at the airport: operators charge for each trolley in cash or by card and hand over a printed receipt. The owner follows sales from a dashboard, and every cash-up is validated on the server. If the internet drops or slows down, the sale is stored on the terminal and sent later.',
    challenges: [
      'Keeping the sales flow available when the connection is intermittent',
      'Preventing two counters from claiming the same terminal or duplicating a sale if the connection drops mid-transaction',
      'A cash-up that always balances, even if the device loses its connection right as the shift closes',
      'A second management app that reflects the business in real time without slowing down the card terminal at the counter',
    ],
    solutions: [
      'Integration with the terminal’s SDK for printing and contactless reading, with clear feedback on errors and timeouts',
      'A local queue with WorkManager that syncs in the background, with terminal assignment resolved atomically on the backend',
      'Cash-up validated on the server — the remote state always wins, and the device never “assumes” a cash-up went through',
      'A management dashboard on the same backend with its own sync cycle — the owner sees the business in real time without touching the counter flow',
    ],
  },
  'gestion-despacho-abogados': {
    title: 'Running a law firm',
    description: 'An internal system to run a law firm end to end, together with the firm’s website. In use since July 2026.',
    longDescription:
      'For a law firm we built its website and an internal management system (a Legal Practice Management System) to run the firm end to end, from the first client contact to the invoice. It has been in use since July 2026.\n\nThe system brings together clients, case files and court proceedings, documents, deadlines, calendar and tasks, fees and invoicing, and the tracking of every case. Documents are kept in private storage, legal documents are generated in PDF from templates, and alerts go out by email and WhatsApp.\n\nWe do not name the firm or show screenshots of the system.\n\nStack: Next.js · TypeScript · Tailwind CSS · NestJS · PostgreSQL · Supabase (Auth and private Storage) · Vercel · Resend · WhatsApp Business API.',
    sector: 'Law firms',
    tagline: 'An internal system to run the whole firm: case files and court proceedings, deadlines and calendar, documents, fees and invoicing, with email and WhatsApp alerts and documents generated in PDF from templates. Together with the firm’s website.',
    challenges: [],
    solutions: [],
  },
  'plataforma-delivery-multivertical': {
    title: 'Multi-category delivery platform',
    description: 'A web and mobile ecosystem for orders, merchants and delivery riders, with assignment, delivery fees and real-time tracking.',
    longDescription:
      'We designed an on-demand logistics platform with separate apps for customers and riders, plus dashboards for operations. The system covers food, groceries, pharmacy and parcels from a common architecture.\n\nThe main flow covers the catalogue, cart, checkout, order creation, time-limited offers to riders, delivery statuses, earnings and real-time tracking. Sensitive logic runs in server-side functions, and the apps share types, rules and domain components.\n\nThe project was built with particular attention to the local context: whole-number amounts in XAF, variable connectivity, explicit cancellation rules and permissions enforced in the database.',
    sector: 'Logistics and delivery',
    status: 'In development',
    challenges: ['Coordinating customers, merchants and riders with valid, consistent statuses', 'Assigning orders with timed offers without relying on constant polling', 'Calculating delivery fees and protecting critical operations on the server', 'Sharing data contracts between Flutter apps and web dashboards'],
    solutions: ['Edge Functions to create orders, calculate fees and assign riders', 'Supabase Realtime for tracking and offers, with RLS and triggers to enforce permissions', 'Shared packages for enums, constants, theme and business rules', 'Main flows verified end to end on a physical device'],
  },
  'suite-herramientas-web-privadas': {
    title: 'Private web tools suite',
    description: 'A platform of online utilities for productivity, documents, development and local data processing.',
    longDescription:
      'We built the foundation of a platform of fast, accessible digital tools, designed to solve specific tasks without forcing users to create an account. The technical priority is for every tool to load quickly and process data in the browser whenever possible, reducing infrastructure and the exposure of sensitive information.',
    sector: 'Digital tools',
    challenges: ['Designing many independent utilities without losing a consistent experience', 'Processing files and text while respecting privacy and performance', 'Creating pages that are useful for search engines without sacrificing accessibility', 'Growing the catalogue only when each tool adds real value'],
    solutions: ['Shared components and patterns to speed up new tools', 'Local processing on the client when an operation doesn’t need a backend', 'An SEO-first structure with clear routes, metadata and specialised content', 'Linting, type checking and tests built in from the start'],
  },
}
