import { writeFileSync } from "node:fs";

const services = [
  {
    slug: "domestic-electrical",
    title: "Domestic Electrical",
    eyebrow: "Electrical work around the home",
    description: "Sockets, switches, indoor and outdoor lighting, general installations and practical upgrades for homes across Carlisle, Cumbria and South West Scotland.",
    intro: "Whether you need one small change or a list of improvements, Lewis can look at the existing installation, explain what is involved and quote the work before it starts.",
    image: "sockets",
    imageAlt: "Additional sockets on a kitchen wall",
    imageFlag: "Stand-in — replace with Lewis’s domestic work",
    need: "Domestic Electrical — sockets, switches, lighting, general installations and upgrades",
    includes: [
      "Additional or replacement sockets and switches",
      "Indoor and outdoor lighting and fittings",
      "New electrical points for home improvements",
      "General electrical installations and upgrades",
      "Fault finding and repairs around the home"
    ],
    note: "Not sure what to call the job? Describe what is not working or what you want to add. A photo of the area is useful, but a simple message is enough to start.",
    send: ["Your area or postcode", "Which room or part of the property is involved", "What you want added, changed or repaired", "Photos of the existing fitting or area, if useful"],
    faqs: [
      ["Can I ask about a small electrical job?", "Yes. Send the details of what you need, or call Lewis to talk it through. He can explain the next step and quote before work starts."],
      ["Can you help if I am not sure what service I need?", "Yes. Describe the problem or the change you want, and Lewis can point you towards the right domestic service."],
      ["Do you cover areas outside Carlisle?", "Yes. LRM covers Carlisle, Cumbria and South West Scotland. Send the postcode if you are unsure."]
    ]
  },
  {
    slug: "rewires",
    title: "Full & Partial Rewires",
    eyebrow: "Rewiring for homes",
    description: "Full and partial home rewires across Carlisle, Cumbria and South West Scotland, with the scope explained and quoted before work starts.",
    intro: "A rewire is easier to plan when you know what you want to keep, move or add. Lewis can discuss the rooms involved, the existing installation and the changes you want before preparing a clear quote.",
    image: "rewire",
    imageAlt: "Cabling during a home rewire",
    imageFlag: "Stand-in — replace with Lewis’s rewire work",
    need: "Rewires — full or partial home rewire",
    includes: [
      "Full home rewires",
      "Partial rewires for selected areas",
      "Rewiring planned alongside home improvements",
      "New socket, switch and lighting positions discussed as part of the work",
      "Testing and certification when the work requires it"
    ],
    note: "Start with the property type, the rooms involved and any work already planned. If the home is occupied, mention that too so the first conversation is realistic.",
    send: ["The property location and type", "Whether you need a full or partial rewire", "The rooms or areas involved", "Any planned changes to sockets, switches or lighting"],
    faqs: [
      ["Do you carry out partial rewires?", "Yes. Lewis takes on both full and partial rewires and can discuss which areas of the home are involved."],
      ["Can I include new socket and lighting positions?", "Yes. Describe the changes you want when you request a quote so Lewis can include them in the discussion."],
      ["How do I start a rewire quote?", "Send the property location, the rooms involved and what you want to change. Lewis will explain the next step and quote before work starts."]
    ]
  },
  {
    slug: "consumer-unit-upgrades",
    title: "Consumer Unit Upgrades",
    eyebrow: "Replacing and modernising your board",
    description: "Consumer unit replacements and upgrades for homes across Carlisle, Cumbria and South West Scotland, with the proposed work explained before it starts.",
    intro: "If the existing board is dated, damaged or no longer suits the home, Lewis can look at what is there and explain the options before quoting. A clear photo is a useful way to start.",
    image: "hero-consumer-unit",
    imageAlt: "Consumer unit with labelled circuits",
    imageFlag: "Stand-in — replace with Lewis’s consumer unit work",
    need: "Consumer Unit Upgrades — replacement or modernisation",
    includes: [
      "Consumer unit replacements",
      "Modernisation of an existing board",
      "Review of the existing installation before quoting",
      "Clear explanation of the proposed work and next steps",
      "Testing and certification when required"
    ],
    note: "A photo of the current consumer unit and the surrounding area can make the first conversation much more useful. Add the property location and anything you have been told about the board.",
    send: ["A clear photo of the current consumer unit", "Your property location", "Anything you have been told about the existing board", "Any electrical issues you want Lewis to know about"],
    faqs: [
      ["Can Lewis look at my current consumer unit first?", "Yes. Send a photo and explain why you are considering an upgrade. Lewis can then talk through the next step."],
      ["Will I get a quote before the work starts?", "Yes. Quotes are free and the proposed work is explained before it starts."],
      ["Do you cover homes outside Carlisle?", "Yes. LRM covers Carlisle, Cumbria and South West Scotland. Send the postcode if you are unsure."]
    ]
  },
  {
    slug: "inspection-testing",
    title: "Inspection & Testing",
    eyebrow: "Understand the condition of your electrics",
    description: "Electrical inspections, testing and certification for homeowners across Carlisle, Cumbria and South West Scotland.",
    intro: "Tell Lewis what needs checking and why. He can explain the suitable next step, what the inspection involves and what information you will receive before the work begins.",
    image: "testing",
    imageAlt: "Electrical testing equipment in use",
    imageFlag: "Stand-in — replace with Lewis’s testing work",
    need: "Inspection & Testing — electrical inspection, testing or certification",
    includes: [
      "Electrical inspections",
      "Testing of domestic electrical installations",
      "Checks connected with planned electrical work",
      "Clear explanation of findings and recommended next steps",
      "Certification when the work requires it"
    ],
    note: "Say what you need the inspection for and include any deadline you are working towards. Lewis can then explain the appropriate route and what to send first.",
    send: ["The property location and type", "What you need checked", "Why you need the inspection or test", "Any known problems or previous information"],
    faqs: [
      ["What information should I send first?", "Explain what you need checked, why you need it, where the property is and any deadline you are working towards."],
      ["Will Lewis explain the findings?", "Yes. Clear communication and plain English are part of the service, including an explanation of what the findings mean."],
      ["Will I receive a certificate?", "When the work needs one, Lewis will explain which certificate applies when he quotes."]
    ]
  },
  {
    slug: "ev-charger-installation",
    title: "EV Charger Installation",
    eyebrow: "Home charging points",
    description: "Home EV charger installation across Carlisle, Cumbria and South West Scotland, planned around your parking position and existing electrics.",
    intro: "To start a useful quote, Lewis needs to understand where the vehicle is parked, where the consumer unit sits and whether you already have a charger in mind. A few photos can help show the route.",
    image: "ev-charger",
    imageAlt: "Wall-mounted EV charger",
    imageFlag: "Stand-in — replace with Lewis’s EV charger work",
    need: "EV Charger Installation — home charging point",
    includes: [
      "Home EV charging point installation",
      "Discussion of the proposed charger position",
      "Review of the route from the consumer unit to the charger",
      "Clear quotation before installation",
      "Testing and certification when required"
    ],
    note: "Photos showing the parking position, proposed charger wall and consumer unit help Lewis understand the layout before visiting. If you have chosen a model, include that too.",
    send: ["Your property location", "Where the vehicle is normally parked", "Photos of the proposed charger position and consumer unit", "The charger model, if you have already chosen one"],
    faqs: [
      ["Can you install a home EV charger?", "Yes. Home charging points are one of LRM’s domestic electrical services."],
      ["Do I need to choose a charger first?", "If you already have one in mind, include the model. If not, explain how you want to use the charger when you contact Lewis."],
      ["What helps with an EV charger quote?", "Send the property location, parking position and photos of the proposed charger wall and consumer unit if you can. Lewis quotes before the work starts."]
    ]
  },
  {
    slug: "fault-finding-repairs",
    title: "Fault Finding & Repairs",
    eyebrow: "When something electrical is not working",
    description: "Call-outs, fault finding and electrical repairs for homes across Carlisle, Cumbria and South West Scotland.",
    intro: "If a circuit, socket or light is behaving unexpectedly, explain what you can see, where it is happening and when it started. Lewis can then talk you through the next step.",
    image: "testing",
    imageAlt: "Electrical testing equipment used for fault finding",
    imageFlag: "Stand-in — replace with Lewis’s fault-finding work",
    need: "Fault Finding & Repairs — electrical fault at home",
    includes: [
      "Electrical fault finding",
      "Repairs to domestic electrical installations",
      "Call-outs across the coverage area",
      "Clear explanation of what has been found",
      "A quote before any additional planned work"
    ],
    note: "Call-outs are available. Call Lewis and explain what is happening, or send a photo and the property location so he can discuss the next step with you.",
    send: ["Your location", "What is not working", "Which rooms, sockets, lights or circuits are affected", "When it started and anything that happened beforehand"],
    faqs: [
      ["Do you take call-outs?", "Yes. Call 07526 371410 or send the details to Lewis, including what is not working and where it is happening."],
      ["What should I explain on the phone?", "Say what is not working, which rooms or circuits are affected, when it began and anything that happened beforehand."],
      ["Which areas do you cover?", "LRM covers Carlisle, Cumbria and South West Scotland. Send the postcode if you are unsure."]
    ]
  },
  {
    slug: "smoke-heat-alarms",
    title: "Smoke & Heat Alarms",
    eyebrow: "Installation and upgrades",
    description: "Smoke and heat alarm installation and upgrades for homes across Carlisle, Cumbria and South West Scotland.",
    intro: "Tell Lewis what alarms are already in the property, where they are fitted and what you want to add or change. He can explain the proposed work and provide a free quote before it starts.",
    image: "smoke-alarm",
    imageAlt: "Smoke alarm fitted to a ceiling",
    imageFlag: "Stand-in — replace with Lewis’s alarm work",
    need: "Smoke & Heat Alarms — installation or upgrade",
    includes: [
      "Smoke alarm installation",
      "Heat alarm installation",
      "Upgrades to existing alarm arrangements",
      "Review of the planned alarm positions",
      "Testing and certification when required"
    ],
    note: "Photos of the existing alarms and a short description of the property help Lewis understand what is already fitted. Include the areas you want to protect or change.",
    send: ["Your property location and type", "What alarms are currently fitted", "What you want to add or change", "Photos of existing alarms, if available"],
    faqs: [
      ["Can Lewis upgrade existing alarms?", "Yes. Smoke and heat alarm installation and upgrades are listed services. Send a photo of what is fitted now if useful."],
      ["What details help with the quote?", "Explain what is fitted now, what you want changed, where the property is and which areas are involved."],
      ["Do you provide free quotes?", "Yes. Lewis explains the proposed work and provides a free quote before it starts."]
    ]
  }
];

const esc = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

const page = (service) => {
  const canonical = `https://lrm-electrical-solutions.co.uk/${service.slug}.html`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: canonical,
    areaServed: ["Carlisle", "Cumbria", "South West Scotland"],
    provider: {
      "@type": "Electrician",
      name: "LRM Electrical Solutions",
      telephone: "+447526371410",
      email: "Info@lrm-electrcial-solutions.co.uk"
    }
  };
  const otherLinks = services
    .filter((item) => item.slug !== service.slug)
    .map((item) => `<a href="./${item.slug}.html"><span>${esc(item.title)}</span><span aria-hidden="true">→</span></a>`)
    .join("\n              ");
  const faqMarkup = service.faqs
    .map(([question, answer], index) => `<details${index === 0 ? " open" : ""}><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`)
    .join("\n              ");

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>${esc(service.title)} in Carlisle | LRM Electrical Solutions</title>
  <meta name="description" content="${esc(service.description)} Free quotes from Lewis Mitchinson. Call 07526 371410." />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:title" content="${esc(service.title)} | LRM Electrical Solutions" />
  <meta property="og:description" content="${esc(service.description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="https://lrm-electrical-solutions.co.uk/assets/logo-512.png" />
  <meta name="twitter:card" content="summary" />
  <meta name="theme-color" content="#07080A" />
  <link rel="icon" type="image/png" href="./assets/favicon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&amp;family=Outfit:wght@600;700;800&amp;family=Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400&amp;display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./css/site.css?v=31" />
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
  <noscript><style>.reveal{opacity:1;transform:none}</style></noscript>
</head>
<body class="service-page">
  <a class="skip" href="#main">Skip to content</a>
  <svg class="sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <symbol id="zig" viewBox="0 0 28 18" fill="none"><path d="M3 15 H10 L18 3 H25" stroke="currentColor" stroke-width="1.7"/><circle cx="3" cy="15" r="2.1" stroke="currentColor" stroke-width="1.5"/><circle cx="25" cy="3" r="2.1" stroke="currentColor" stroke-width="1.5"/></symbol>
  </svg>
  <header class="nav">
    <a class="nav__brand" href="./index.html#top" aria-label="LRM Electrical Solutions home"><img class="wordmark-lrm" src="./assets/wordmark-lrm.png" alt="" width="688" height="213" /><span class="wordmark-rest">Electrical Solutions</span></a>
    <nav class="nav__links" aria-label="Primary"><a href="./index.html#services">Services</a><a href="./index.html#about">About</a><a href="./index.html#reviews">Reviews</a><a href="./index.html#contact">Contact</a></nav>
    <div class="nav__actions"><a class="nav__call" href="tel:+447526371410"><span class="nav__call-short">Call</span><span class="nav__call-num">07526 371410</span></a><a class="btn btn--primary btn--nav" href="#quote"><span class="btn__short">Free quote</span><span class="btn__full">Get a free quote</span></a><button class="nav__toggle" type="button" aria-expanded="false" aria-controls="nav-panel"><span class="visually-hidden">Menu</span><svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><path d="M0 1h18M0 6h18M0 11h18" stroke="currentColor" stroke-width="1.6"/></svg></button></div>
    <nav class="nav__panel" id="nav-panel" hidden aria-label="Mobile"><a href="./index.html#services">All services</a><a href="./index.html#about">About</a><a href="./index.html#contact">Contact</a><a href="#quote">Get a free quote</a><a href="tel:+447526371410">Call 07526 371410</a><a href="https://wa.me/447526371410">WhatsApp</a></nav>
  </header>
  <nav class="dock" aria-label="Quick contact"><a class="dock__call" href="tel:+447526371410">Call Lewis</a><a class="dock__quote" href="#quote">Get a free quote</a></nav>

  <main id="main">
    <section class="service-hero">
      <figure class="service-hero__media"><img src="./assets/${service.image}.jpg" srcset="./assets/${service.image}-768.jpg 768w, ./assets/${service.image}.jpg 1536w" sizes="(min-width: 48rem) 50vw, 100vw" alt="${esc(service.imageAlt)}" width="1536" height="1024" fetchpriority="high" /><figcaption class="shot__flag">${esc(service.imageFlag)}</figcaption></figure>
      <div class="service-hero__content"><a class="service-breadcrumb" href="./index.html#services"><span aria-hidden="true">←</span> All domestic services</a><p class="service-hero__eyebrow">${esc(service.eyebrow)}</p><h1>${esc(service.title)}</h1><p class="service-hero__lede">${esc(service.description)}</p><div class="cta-row"><a class="btn btn--primary" href="#quote">Get a free quote</a><a class="btn btn--ghost" href="tel:+447526371410">Call 07526 371410</a></div><p class="service-hero__contact-line">Prefer to send a photo? <a href="https://wa.me/447526371410">WhatsApp Lewis <span aria-hidden="true">→</span></a></p></div>
    </section>

    <section class="service-proof" aria-label="Why choose LRM"><div class="service-proof__grid"><span>Fully qualified</span><span>BS7671 Amendment 3</span><span>5+ years</span><span>You deal with Lewis</span></div></section>

    <section class="service-detail">
      <div class="wrap service-detail__grid reveal"><div class="service-detail__intro"><p class="service-hero__eyebrow">Is this what you need?</p><h2>${esc(service.title)}</h2><p>${esc(service.intro)}</p><p class="service-note">${esc(service.note)}</p></div><ul class="service-checklist">${service.includes.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></div>
    </section>

    <section class="service-detail service-detail--white">
      <div class="wrap service-process reveal"><p class="service-hero__eyebrow">From enquiry to quote</p><h2>What happens next</h2><div class="service-process__steps"><div class="service-process__step"><strong>Tell Lewis what you need</strong><p>Share the property location and a few details, or call if it is easier to explain the job.</p></div><div class="service-process__step"><strong>Lewis explains the work</strong><p>You deal directly with the electrician doing the work, so questions and practical details stay in one conversation.</p></div><div class="service-process__step"><strong>Get a free quote</strong><p>You receive a clear quote before the work starts, giving you time to review what is proposed.</p></div></div><aside class="service-details-to-send"><h3>Useful details to send</h3><ul>${service.send.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></aside></div>
    </section>

    <section class="service-detail" aria-labelledby="questions-title"><div class="wrap"><div class="section__head reveal"><p class="service-hero__eyebrow">Before you enquire</p><h2 class="section__title" id="questions-title">Common questions</h2></div><div class="faqs reveal">${faqMarkup}</div></div></section>

    <section class="service-detail service-detail--white"><div class="wrap service-other reveal"><p class="service-hero__eyebrow">More help around the home</p><h2>Other domestic services</h2><div class="service-other__links">${otherLinks}</div></div></section>

    <section class="service-quote" id="contact"><div class="wrap service-quote__grid"><div class="service-quote__copy reveal"><p class="service-hero__eyebrow">Free quote</p><h2>Ask Lewis about ${esc(service.title)}</h2><p>Share your area, the room or circuit involved and a short description of the job. If photos will help, send them on WhatsApp and Lewis can pick up the conversation from there.</p><div class="divider" aria-hidden="true"><span class="divider__line"></span><span class="divider__node"></span><span class="divider__line"></span></div><a class="contact__phone" href="tel:+447526371410">07526 371410</a><div class="cta-row"><a class="btn btn--ghost" href="tel:+447526371410">Call Lewis</a><a class="btn btn--ghost" href="https://wa.me/447526371410">WhatsApp</a></div></div>
        <form class="form reveal" id="quote" data-enquiry="quote" data-default-need="${esc(service.need)}" action="mailto:Info@lrm-electrcial-solutions.co.uk" method="post"><h2>Request a free quote</h2><p class="form__lede">This enquiry is already set to ${esc(service.title)}. Add your area, contact details and a short description of the job; Lewis will use it to understand what you need before quoting.</p><p class="form__selection" id="quote-selection" aria-live="polite" hidden></p><p class="form__prompt" id="quote-guidance"><strong>Useful details:</strong> your area, what needs doing, and what you can see now. The more context you share, the more useful the first reply.</p><label for="q-name">Name<input type="text" name="name" id="q-name" autocomplete="name" required /></label><label for="q-phone">Phone<input type="tel" name="phone" id="q-phone" autocomplete="tel" inputmode="tel" required /></label><label for="q-area">Area or postcode<input type="text" name="area" id="q-area" autocomplete="postal-code" required placeholder="Example: Carlisle or CA3" /></label><label for="q-email">Email (optional)<input type="email" name="email" id="q-email" autocomplete="email" inputmode="email" /></label><label for="q-need">What do you need?<textarea name="need" id="q-need" required aria-describedby="quote-guidance" placeholder="Tell Lewis what is happening, what you want changed and where the property is…"></textarea></label><button class="btn btn--primary" type="submit">Send quote request by email</button><p class="form__alternate">Prefer to message or share photos? <a href="https://wa.me/447526371410">Open WhatsApp with Lewis</a>.</p><p class="form__note">No website account is needed. Your email app opens with the details filled in; review them there and send to Lewis. See the <a href="./privacy.html">privacy note</a>.</p></form>
      </div></section>
  </main>
  <footer class="footer"><div class="wrap"><div class="footer__grid"><div><div class="footer__brand"><img src="./assets/logo-512.png" alt="" width="30" height="30" />LRM Electrical Solutions</div><p>Domestic electrician in Carlisle covering Cumbria and South West Scotland. Power. Precision. Professional. Call Lewis directly for a free quote.</p></div><div><h2>Contact</h2><ul><li><a href="tel:+447526371410">07526 371410</a></li><li><a href="mailto:Info@lrm-electrcial-solutions.co.uk">Info@lrm-electrcial-solutions.co.uk</a></li><li><a href="https://wa.me/447526371410">WhatsApp</a></li></ul></div><div><h2>Services</h2><ul><li><a href="./index.html#services">All domestic services</a></li><li><a href="./index.html#about">About Lewis</a></li><li><a href="./index.html#contact">Contact</a></li></ul></div></div><div class="footer__bottom"><span>© LRM Electrical Solutions. Lewis Mitchinson.</span><a href="./privacy.html">Privacy</a></div></div></footer>
  <script src="./js/site.js?v=4"></script>
</body>
</html>`;
};

for (const service of services) {
  writeFileSync(new URL(`./${service.slug}.html`, import.meta.url), page(service));
}
