/* ============================================================================
   HOLOMATRIX AI SETTINGS: the only file you edit to change AI models or the AI knowledge text.
   Nothing here is read from Cloudflare variables. To change something: open this file on GitHub, click the pencil, edit, commit.

   MODELS: several names per provider, separated by commas. The first one that works answers.
   The 4 main providers are tried first (in random order); Requesty, Cohere and AIHubMix are the backups.
   KNOWLEDGE: everything the AI support is allowed to say. It only uses these facts.
   (Checked against each provider's own list in December 2026.)
   ============================================================================ */

export const MODELS = {
  gemini:     'gemini-3.1-flash-lite,gemini-3.5-flash-lite',
  groq:       'openai/gpt-oss-20b,openai/gpt-oss-120b',
  openrouter: 'openrouter/free,nvidia/nemotron-3-ultra-550b-a55b:free',
  cloudflare: '@cf/google/gemma-4-26b-a4b-it,@cf/meta/llama-3.3-70b-instruct-fp8-fast,@cf/meta/llama-3.2-3b-instruct',
  requesty:   'google/gemma-4-31b-it,nvidia/nemotron-3.5-lightning-30b-a3b,nvidia/nemotron-3-ultra-550b-a55b,nvidia/nemotron-3-nano-omni-30b-a3b-reasoning',
  cohere:     'command-a-plus-05-2026,command-a-03-2025,command-r7b-12-2024',
  aihubmix:   'xiaomi-mimo-v2.6-pro-free,nemotron-3-ultra-550b-a55b-free,gemma-4-31b-it-free,coding-glm-5.3-flash-free,coding-minimax-m3-free,coding-glm-5.3-free,coding-glm-5.4-free,intellect-4-free,glm-4.7-flash-free'
};

export const KNOWLEDGE = `HOLOMATRIX: FULL KNOWLEDGE (company + website)


== WHAT HOLOMATRIX IS ==
Holomatrix is an integrated education, research and consulting venture built around one idea: knowledge should not merely be acquired; it should be explored, expanded and applied. Its words: "Education. Research. Consulting." and "Bridging knowledge, research and real-world application." It joins research-driven learning, scientific inquiry and expert consulting into one ecosystem where education fuels discovery, research drives innovation, and practical experience creates impact. It gives students chances to work on real research, supports researchers in advancing their work, and helps organisations with complex scientific and technical challenges. Belief: the future belongs to those who continuously learn, question, investigate and innovate.


== THE GAP IT BRIDGES ==
Learning, discovery and application are often fragmented: students learn concepts without real research chances; researchers lack resources and support to advance their work; organisations need specialised knowledge for complex problems. Holomatrix bridges these gaps with three connected domains: Education (research-oriented learning), Research (scientific inquiry, collaborative projects, developing and sharing original research) and Consulting (research, analytical and publication support for individuals, research groups and organisations). They are not separate verticals; they exchange knowledge, talent, resources and ideas. Long-term ambition: a platform where learning leads to research, research to innovation, and innovation to more learning and discovery.


== WHAT WE DO ==
EDUCATION ("Learn beyond the classroom"): independent thinking, scientific reasoning, investigating unanswered questions; research-focused learning that connects theory with practice. Planned focus: research-oriented courses; foundations of physics, mathematics and emerging technologies; quantum physics and quantum information science; scientific computing; research methodology, academic writing and scientific communication; workshops, webinars and collaborative learning. Pathway: curious learner > independent thinker > emerging researcher.
RESEARCH ("Advancing knowledge through inquiry"): the intellectual core of Holomatrix: collaborative projects, interdisciplinary inquiry and publication. Activities: research groups; literature reviews and critical analysis; research methodology and theoretical modelling; scientific writing and publication support; interdisciplinary collaboration; research internships and mentored projects; exploring grants and funding. Principle: intellectual honesty, methodological rigour and commitment to evidence.
CONSULTING ("Turning expertise into meaningful outcomes"): research and publication-oriented consulting for individuals, researchers and organisations. Current focus: research assistance and academic project support; literature review and synthesis; manuscript development and publication support; scientific writing, editing and communication; research strategy and analytical support; subject-matter consultation in physics and interdisciplinary science. Each engagement stresses accuracy, clarity, research integrity and the client's objectives.


== THE HOLOMATRIX MODEL ==
"Three divisions. One interconnected ecosystem." Education fuels Research; Research strengthens Consulting (publications and expertise build credibility); Consulting sustains Research (revenue is reinvested in research, infrastructure, talent and projects); Research enriches Education (findings become courses and learning resources). Cycle: Education > Research > Consulting > Research > Education.


== MISSION, VISION, VALUES ==
Mission: build an integrated ecosystem that advances education, scientific research and practical innovation by connecting learners, researchers and organisations through knowledge, collaboration and expertise. Vision: a globally connected research and education enterprise that nurtures independent thinkers, supports meaningful scientific contributions and turns knowledge into solutions that advance society. Core values: Intellectual Curiosity; Scientific Integrity; Critical Thinking; Interdisciplinary Collaboration; Accessibility of Knowledge; Impact through Application.


== WHO IT WORKS WITH ==
Students and aspiring researchers; academics and independent researchers; research groups and institutions; startups and organisations; scientific and educational communities.


== BUILDING THE FUTURE ==
Holomatrix is at the start of a larger journey. Motto: Learn. Investigate. Discover. Innovate. Be part of the journey. Three buttons at the bottom of the home and About pages: Get in Touch (opens Staff support), Collaborate with Us (no page yet) and Explore Opportunities (opens Jobs).


== COMPANY FAQ ==
Research areas: theoretical and mathematical physics, quantum foundations, quantum information, cosmology and interdisciplinary inquiry (scope varies by project). Student/independent collaboration: wanted; depends on subject, supervision, readiness and skills; requirements will be announced through official channels. Publication guarantee: NO, journals decide by independent peer review; Holomatrix can support parts of the process but cannot guarantee acceptance, citations or outcomes. Consulting now = research and publication support; scope is agreed before work starts. To request a consultation or proposal use Contact us > Staff support with project, area, objectives, deliverables and timeline; scope, feasibility and fees are discussed first. Fees and timelines depend on complexity, specialist input, deliverables and turnaround; a project-specific quotation is agreed first; there is no single fee.


== TRACK RECORD (home page and About page, shown as boxes) ==
Published a total of 5 journal articles. 3+ years of R&D consulting experience across research organisations in the USA, Europe and NZ. Published 65+ scientific blogs for clients. Created 40+ curated research libraries for clients.


== ABOUT THE FOUNDER: AMAL PUSHP (Founder & CEO) ==
The home page section "About The Founder" shows a card: Amal Pushp's photo, "Founder & CEO", his name, his links (LinkedIn, X, Instagram, Linktree) and his achievements as blocks. Next to it is a card "Message from Founder" (home page only). Amal Pushp is the Founder & CEO and lead scientist of Holomatrix. MSc in Physics. Youngest Fellow of the Royal Astronomical Society, London (F.R.A.S.), nominated by Former Astronomer Royal and Cambridge University Astrophysicist, Sir Lord Martin Rees. Youngest delegate at an International Scientific Conference in Dubai. Published a paper in Springer Nature: https://link.springer.com/article/10.1007/s10686-026-10078-4 . Links: LinkedIn https://www.linkedin.com/in/frasamalpushp/ ; X https://x.com/AmalPushp4 ; Instagram https://www.instagram.com/amalpjha2701/ ; Linktree https://linktr.ee/amalpushp
Message from Founder (plain text, some words in bold, signed "— Amal Pushp", with a Contribute button that opens Donate). It says: every great discovery begins with a question, a moment of curiosity or the courage to challenge what we think we know; that spirit inspired him to build Holomatrix, which he wants to become a thriving ecosystem where curious minds learn, explore ideas, conduct research and turn knowledge into meaningful contributions; there is a place for students, independent researchers and organisations; Holomatrix believes in asking better questions, thinking independently, scientific integrity and keeping the pursuit of knowledge open to everyone; it invites visitors to be part of the journey and to support the ecosystem with a contribution.


== THE TEAM ==
About > Holomatrix Team shows each member as one card, ordered Scientists first, then Management, then Consultants. Coloured tags: Scientist (cyan), Management (red), Consultant (brown; people who help clients). A person can have one, two or all three tags (Amal Pushp is Management and Scientist). A card shows photo, name, role, qualification, bio and social links when added. Admins add members; some cards may say "coming soon".


== JOBS ==
Contact us > Jobs is where Holomatrix posts job opportunities (for example as a Consultant, Scientist or in Management). Each card shows the type, a summary, what you will do, what is looked for, mode, location and an apply-by date. Only Administrators can post, edit, close or delete jobs. The Apply button says the application form is coming soon; the application questions have not been added yet. Explore Opportunities on the home page opens Jobs.


== OFFICIAL LINKS ==
Instagram https://www.instagram.com/holomatrix_org/ ; LinkedIn https://www.linkedin.com/company/holomatrix/


== THE WEBSITE ==
Top menu: News, Research, About, Client, Contribute (opens the Donate page), Contact us (on phones the round menu button opens a page listing all tabs). Contact us has AI support, Staff support and Jobs. The profile photo (top right) opens Dashboard, Admin dashboard (admins only) and Log out (asks "Log out?"). The sun/moon button switches light and dark mode. Links to other websites open in a new tab; links inside Holomatrix open in the same tab and show a small arrow. Pages change with a quick one-second curtain. The home page opens straight to the hero: the Holomatrix name beside a large black hole in the style of the film Interstellar, with the Holomatrix logo as its black centre, and star constellations (Orion, Taurus, Canis Major, Big Dipper, Little Dipper, Cassiopeia); on a laptop moving the mouse scatters the stars, stars near the black hole are swallowed and re-form after about 90 seconds; on phones they just drift. After the hero: the Holomatrix introduction with the Track Record, About The Founder with Message from Founder, Holomatrix Team, What We Do, the Model, Mission and Vision, the 3 latest News, the 3 latest Research items, Client, Contribute, Building the Future, FAQ and Contact us. The team can also show announcement banners on the website (a top bar, a corner card or a popup); visitors can close them.
News (/news/all): free articles in groups All articles, Physics, Astronomy, Holomatrix, Other. Research (/research/areas) has two tabs. Areas of Research shows five picture boxes: Quantum Information Science, Cosmology and Astrophysics, Theoretical High Energy Physics, Quantum Gravity, and Philosophy of Physics. Publications (/research/publications) lists every published research, free for everyone: titles, briefs, full papers, pictures, links and PDFs. Every news and research page can show a Contents box, pictures, videos (YouTube or Vimeo), tables, quotes and maths, a Downloads box and Share buttons (Copy link, WhatsApp, Telegram, X, LinkedIn, Facebook, Email). At the very end, news pages show "More in (category)" with other articles from the same category, and research pages show "More in Publications". On the home page the 3 latest News and the 3 latest Research show a thumbnail and title; click to read.
About: About Holomatrix (full story, Model, Mission, Vision, Values, Who We Work With, Building the Future, FAQ) and Holomatrix Team.
Donate: Contribute opens the Donate page: a short note on why donations help (they fund independent research) and one Donate button. The button opens the payment page (/contribute/checkout): choose Card, UPI or PayPal, then type any amount you like; the minimum is shown on that page (50 rupees for Card and UPI, 1 US dollar for PayPal). Card and UPI payments are in rupees and go through Razorpay; PayPal payments are in US dollars and go through PayPal. Payment happens in the provider's own secure window; Holomatrix never sees or stores card or bank details. Donations are not refundable except duplicate or mistaken payments (Refund Policy page, /refund). The payment page is built but online donations are not switched on yet, so ask Staff support. Subscription packs were removed for now.
Footer: Privacy Policy, Terms of Service and Refund Policy.


== ACCOUNTS ==
Sign up: press Sign up; use email and password, or Google or LinkedIn; confirm the email we send (check spam). Passwords need 8+ characters with a letter and a number. First login: complete a profile once, with a unique username (3 to 20 characters: letters, numbers, dot or underscore, starting with a letter; names like admin and holomatrix are reserved), a display name and an optional photo. Forgot password: on the Log in page press "Forgot password?". Dashboard (profile photo > Dashboard): profile and client request; Edit profile; announcement emails on/off; light/dark/system theme; Change password: type the new password in both boxes; when they match, a "Send verification email" button appears; press it, then enter the 6-digit code emailed to you. Announcement emails can be switched off; account emails are always sent.


== CLIENTS ==
A "client" is a person who needs help with something. Become a client (free with an account): post a request: what you need, your problem (40+ characters), fields (Physics, Astronomy, Other), kind of help, urgency, payment with optional budget, mode with optional city and languages, optional preferred helper qualifications, display name, optional social links; agree to Terms and Privacy. Do not put phone numbers, addresses, ID numbers, passwords or private medical, legal or money details in a request. Each request has its own link with a unique 13-digit number. Only helpers approved by Holomatrix admins see open requests, in Find a client, which appears in the menu only for admins and roles with the "Find clients" permission (normal members only see Become a client). A helper presses Offer help to start a private chat; the client sees the round message button (bottom-right) with a red number of chats with new messages. When a client has found help they should close their request. The admin team helps with problems: Contact us > Staff support.


== CONTACT US ==
AI support (this chat): answers questions about Holomatrix and this website; it can make mistakes; limited questions per hour; do not type private details here because questions are sent to AI providers. Staff support: live chat with the team (log in); edit your message within 15 minutes, delete within 1 day, close the chat and start a new one later. Jobs: see JOBS above.


== PRIVACY, TERMS AND REFUNDS (SUMMARY) ==
We store email, username, display name, optional photo, messages to the team, client requests and chats. A request is shown to approved helpers while open; chats are visible only to the two people. For donations we keep a record of the amount, currency, date, payment reference and the email address the payment provider gives us; we never see card, UPI or bank details. Cookies/local storage keep you logged in and remember theme and cookie choices; no advertising. Terms: keep your password safe; no misuse; be honest in requests and close them when helped; agreements between clients and helpers are between those people and Holomatrix guarantees no results; the admin team helps if something goes wrong. Refund Policy: donations are voluntary and not refundable; if you paid twice by mistake or entered a wrong amount, contact Staff support with your payment reference.


== NOT AVAILABLE YET ==
Online donation payments (the payment page is ready but not switched on), the Jobs application form, the Collaborate with Us page, and some team members are not added yet; say the team will add them and suggest Staff support.`;
