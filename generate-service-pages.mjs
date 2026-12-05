import { writeFileSync } from "node:fs";

const services = [
  {
    slug: "domestic-electrical",
    title: "Domestic Electrical",
    eyebrow: "Electrical work around the home",
    description: "Sockets, switches, lighting and practical electrical upgrades for homes across Carlisle, Cumbria and South West Scotland.",
    intro: "From one extra socket to a list of improvements, Lewis will assess what is already there, explain the safest and most practical option, and provide a clear quote before the work starts.",
    image: "domestic-electrical",
    imageAlt: "Domestic electrical controls, sockets and fused connection unit installed on a tiled wall",
    imageFlag: "Supplied domestic electrical photo",
    imageWidth: 1448,
    imageHeight: 1086,
    need: "Domestic Electrical — sockets, switches, lighting, installations or upgrades",
    includes: [
      "Extra or replacement sockets and switches",
      "Indoor and outdoor lighting",
      "Electrical points for kitchens, offices and home improvements",
      "Upgrades to existing domestic installations",
      "Everyday electrical repairs and fault finding"
    ],
    note: "You do not need to know the technical name for the job. Tell Lewis what you want to add, change or repair, and send a photo if it helps show the area.",
    send: ["Your area or postcode", "The room or part of the property involved", "What you want added, changed or repaired", "A photo of the fitting or area, if useful"],
    faqs: [
      ["Can I ask about a small electrical job?", "Yes. LRM takes on domestic work ranging from individual sockets and lights to larger upgrades. Send the details and Lewis will explain the next step."],
      ["What if I do not know which service I need?", "Describe what is happening or what you want to change. Lewis will identify the right service and let you know what information is needed for a quote."],
      ["Do you work outside Carlisle?", "Yes. LRM covers Carlisle, Cumbria and South West Scotland. Send your postcode if you are unsure whether your property is within the coverage area."]
    ]
  },
  {
    slug: "rewires",
    title: "Full & Partial Rewires",
    eyebrow: "Rewiring planned around your home",
    description: "Full and partial rewires planned around your property, the rooms involved and the changes you want to make.",
    intro: "A rewire affects more than the cables behind the walls. Lewis will discuss how the property is used, where you need sockets and lighting, and whether the work covers the whole home or selected areas before setting out the proposed work.",
    image: "rewire",
    imageAlt: "Electrical cables routed during a home rewire",
    imageFlag: "Illustrative stock image",
    need: "Rewires — full or partial home rewire",
    includes: [
      "Full home rewires",
      "Partial rewires for selected rooms or circuits",
      "Rewiring alongside renovations and home improvements",
      "Planning new socket, switch and lighting positions",
      "Testing and certification when required"
    ],
    note: "Tell Lewis whether the property is occupied and about any renovation work already planned. That context helps make the first conversation and quote more realistic.",
    send: ["The property location and type", "Whether you expect a full or partial rewire", "The rooms or circuits involved", "Any planned changes to sockets, switches or lighting"],
    faqs: [
      ["Do you carry out partial rewires?", "Yes. Lewis carries out full and partial rewires and can help define which areas need to be included."],
      ["Can new socket and lighting positions be planned at the same time?", "Yes. Include the changes you want when you enquire so the proposed layout can be discussed as part of the work."],
      ["What should I send for a rewire quote?", "Start with the property type, location, rooms involved and whether it is occupied. Add any plans or photos that help explain the changes you want."]
    ]
  },
  {
    slug: "consumer-unit-upgrades",
    title: "Consumer Unit Upgrades",
    eyebrow: "Replacing and modernising your board",
    description: "Consumer unit replacements and upgrades, with your existing installation checked and the proposed work explained clearly.",
    intro: "If your consumer unit is dated, damaged or no longer suitable for the property, Lewis can review what is fitted, explain the available route and provide a clear quote for the work required.",
    image: "consumer-unit-supplied",
    imageAlt: "Consumer unit installation with protective devices and wiring",
    imageFlag: "Supplied consumer unit photo",
    imageWidth: 1560,
    imageHeight: 878,
    need: "Consumer Unit Upgrades — replacement or modernisation",
    includes: [
      "Replacement of older consumer units",
      "Modernisation of an existing board",
      "Review of the current installation before work is agreed",
      "Clear explanation of the proposed upgrade",
      "Testing and certification when required"
    ],
    note: "A clear photo of the existing consumer unit and the area around it is the best place to start. Include any faults, recent test results or advice you have already received.",
    send: ["A clear photo of the current consumer unit", "Your area or postcode", "Why you are considering an upgrade", "Any faults or previous test information"],
    faqs: [
      ["Can Lewis look at my current consumer unit before I decide?", "Yes. Send a clear photo and explain why you are considering an upgrade. Lewis can then advise on the next step."],
      ["Will the existing installation be considered?", "Yes. A consumer unit upgrade is discussed in the context of the installation already in the property, with the necessary checks and work explained before you proceed."],
      ["Will I receive a quote first?", "Yes. Lewis explains the proposed work and provides a free, no-obligation quote before the job starts."]
    ]
  },
  {
    slug: "inspection-testing",
    title: "Inspection & Testing",
    eyebrow: "Understand the condition of your electrics",
    description: "Domestic electrical inspections and testing, with clear findings and practical next steps for your property.",
    intro: "Whether you need an inspection for peace of mind, planned work or a specific concern, Lewis will establish what needs checking, explain what the inspection covers and talk you through the findings in plain English.",
    image: "inspection-testing-supplied",
    imageAlt: "Electrical installation testing instrument",
    imageFlag: "Supplied inspection and testing photo",
    imageWidth: 800,
    imageHeight: 450,
    need: "Inspection & Testing — electrical inspection, testing or certification",
    includes: [
      "Inspection of domestic electrical installations",
      "Testing linked to planned electrical work",
      "Investigation of known concerns",
      "Clear explanation of findings and recommended actions",
      "Certification when required"
    ],
    note: "Tell Lewis why you need the inspection and whether you are working towards a deadline. Any previous certificates or information about known issues can also help.",
    send: ["The property location and type", "What you need checked", "Why you need the inspection or test", "Any deadline, known fault or previous information"],
    faqs: [
      ["What information should I send first?", "Explain what you need checked, why you need it, where the property is and whether you have a deadline or previous electrical information."],
      ["Will the findings be explained clearly?", "Yes. Lewis will explain what has been found, what it means for the property and any recommended next step."],
      ["Will I receive a certificate?", "Where the inspection or work requires certification, Lewis will explain which document applies before the job is agreed."]
    ]
  },
  {
    slug: "ev-charger-installation",
    title: "EV Charger Installation",
    eyebrow: "Home charging planned properly",
    description: "Home EV charger installation planned around your parking position, chosen charger and existing electrical installation.",
    intro: "A useful EV charger quote starts with the layout of the property. Lewis will consider where the vehicle is parked, the proposed charger position, the cable route and the existing consumer unit before explaining the installation.",
    image: "ev-charger",
    imageAlt: "Home EV charger mounted on a white brick wall",
    imageFlag: "Supplied EV charger photo",
    imageWidth: 1280,
    imageHeight: 853,
    need: "EV Charger Installation — home charging point",
    includes: [
      "Home EV charging point installation",
      "Planning the charger position and cable route",
      "Review of the existing consumer unit and electrical supply",
      "Installation of a chosen suitable charger",
      "Testing and certification when required"
    ],
    note: "Photos of the parking space, proposed charger wall and consumer unit help Lewis understand the layout. If you have already chosen a charger, include the make and model.",
    send: ["Your area or postcode", "Where the vehicle is normally parked", "Photos of the charger position and consumer unit", "The charger make and model, if already chosen"],
    faqs: [
      ["Can LRM install a home EV charger?", "Yes. Lewis installs home EV charging points across Carlisle, Cumbria and South West Scotland."],
      ["Do I need to choose a charger before I enquire?", "No. If you have already chosen one, send the make and model. Otherwise, explain your vehicle, parking position and how you expect to use the charger."],
      ["What helps with an EV charger quote?", "Send your postcode and photos showing the parking space, proposed charger position and consumer unit. This helps Lewis understand the likely route before discussing the job."]
    ]
  },
  {
    slug: "fault-finding-repairs",
    title: "Fault Finding & Repairs",
    eyebrow: "When something electrical is not working",
    description: "Domestic call-outs, fault finding and repairs, with the cause investigated and the next step explained clearly.",
    intro: "Intermittent power, a tripping circuit or a fitting that has stopped working can have several causes. Tell Lewis what is happening, where it is happening and when it started so he can arrange the right next step.",
    image: "fault-finding",
    imageAlt: "LRM electrician investigating an external electrical fault at a home",
    imageFlag: "LRM fault-finding call-out",
    imagePosition: "50% 80%",
    imageWidth: 1152,
    imageHeight: 1536,
    need: "Fault Finding & Repairs — electrical fault at home",
    includes: [
      "Domestic electrical fault finding",
      "Investigation of tripping circuits and loss of power",
      "Repairs to sockets, lighting and fixed electrical installations",
      "Call-outs across the LRM coverage area",
      "Clear explanation of the fault and repair options"
    ],
    note: "Call-outs are available. Describe what has stopped working, which rooms or circuits are affected and anything that happened immediately beforehand.",
    send: ["Your location", "What is not working or what keeps happening", "Which rooms, sockets, lights or circuits are affected", "When it started and anything that happened beforehand"],
    faqs: [
      ["Does LRM take electrical call-outs?", "Yes. Call Lewis on 07526 371410 or send the details, including what is affected and where the property is."],
      ["What should I explain when I call?", "Say what is not working, whether anything is tripping, which areas are affected and when the problem started."],
      ["Can I send a photo or video?", "Yes. WhatsApp is useful for showing the fitting, consumer unit or visible signs of the problem before Lewis responds."]
    ]
  },
  {
    slug: "smoke-heat-alarms",
    title: "Smoke & Heat Alarms",
    eyebrow: "Installation and upgrades",
    description: "Smoke and heat alarm installation and upgrades planned around the property and the alarms already fitted.",
    intro: "Lewis can install new alarms or review an existing arrangement. Start by explaining the property type, what is currently fitted and which rooms or areas you want to cover.",
    image: "smoke-alarm",
    imageAlt: "Smoke alarm installed on a ceiling",
    imageFlag: "Illustrative stock image",
    need: "Smoke & Heat Alarms — installation or upgrade",
    includes: [
      "New smoke alarm installation",
      "Heat alarms for suitable areas",
      "Upgrades to existing alarm arrangements",
      "Planning alarm positions around the property",
      "Testing and certification when required"
    ],
    note: "Photos of the existing alarms and a short description of the property help Lewis understand what is already fitted and what you want to improve.",
    send: ["Your property location and type", "What alarms are currently fitted", "What you want to add or change", "Photos of the existing alarms, if available"],
    faqs: [
      ["Can Lewis upgrade alarms that are already fitted?", "Yes. Send a photo of the existing alarms and explain what you want to change so Lewis can advise on the next step."],
      ["What details help with the quote?", "Include the property type, the alarms currently fitted, the areas involved and whether you want a new installation or an upgrade."],
      ["Do you provide free quotes?", "Yes. Lewis explains the proposed work and provides a free, no-obligation quote before it starts."]
    ]
  }
];

const esc = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

const formMarkup = (service) => `<form class="form reveal" id="quote" data-enquiry="quote" data-default-need="${esc(service.need)}" action="https://formsubmit.co/info@lrm-electrical-solutions.co.uk" method="post">
          <h2>Request a free quote</h2>
          <p class="form__lede">This enquiry is set to ${esc(service.title)}. Add your contact details, location and a short description so Lewis can understand the job and reply directly.</p>
          <p class="form__selection" id="quote-selection" aria-live="polite" hidden></p>
          <p class="form__prompt" id="quote-guidance"><strong>Useful details:</strong> ${esc(service.send.join(" · "))}.</p>
          <input type="hidden" name="_subject" value="LRM website quote request — ${esc(service.title)}" />
          <input type="hidden" name="_template" value="basic" />
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_next" value="https://lrm-electrical-solutions.co.uk/?enquiry=sent#quote" />
          <label class="form__honeypot" aria-hidden="true">Website<input type="text" name="website" tabindex="-1" autocomplete="off" /></label>
          <label for="q-name">Name<input type="text" name="name" id="q-name" autocomplete="name" required /></label>
          <label for="q-phone">Phone<input type="tel" name="phone" id="q-phone" autocomplete="tel" inputmode="tel" required /></label>
          <label for="q-area">Area or postcode<input type="text" name="area" id="q-area" autocomplete="postal-code" required placeholder="Example: Carlisle or CA3" /></label>
          <label for="q-email">Email <span>(optional)</span><input type="email" name="email" id="q-email" autocomplete="email" inputmode="email" /></label>
          <label for="q-need">What do you need?<textarea name="message" id="q-need" required aria-describedby="quote-guidance" placeholder="Tell Lewis what you want changed, what is happening now and anything useful about the property…"></textarea></label>
          <div class="form__status" id="quote-status" aria-live="polite" tabindex="-1" hidden></div>
          <button class="btn btn--primary" type="submit"><span>Send quote request</span></button>
          <p class="form__alternate">Want to share photos? <a href="https://wa.me/447526371410">Message Lewis on WhatsApp</a>.</p>
          <p class="form__note">Your enquiry is sent securely to LRM through FormSubmit. Please do not include payment or identity documents. See the <a href="./privacy.html">privacy note</a>.</p>
        </form>`;

const page = (service) => {
  const canonical = `https://lrm-electrical-solutions.co.uk/${service.slug}.html`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.description,
        url: canonical,
        areaServed: ["Carlisle", "Cumbria", "South West Scotland"],
        provider: {
          "@type": "Electrician",
          "@id": "https://lrm-electrical-solutions.co.uk/#business",
          name: "LRM Electrical Solutions",
          telephone: "+447526371410",
          email: "info@lrm-electrical-solutions.co.uk"
        }
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text }
        }))
      }
    ]
  };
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
  <meta property="og:locale" content="en_GB" />
  <meta property="og:site_name" content="LRM Electrical Solutions" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="https://lrm-electrical-solutions.co.uk/assets/logo-512.png" />
  <meta property="og:image:alt" content="LRM Electrical Solutions" />
  <meta name="twitter:card" content="summary" />
  <meta name="theme-color" content="#07080A" />
  <link rel="icon" type="image/png" sizes="256x256" href="/assets/favicon.png?v=2" />
  <link rel="shortcut icon" href="/favicon.ico?v=2" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&amp;family=Outfit:wght@600;700;800&amp;family=Source+Sans+3:ital,wght@0,400;0,600;0,700;1,400&amp;display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./css/site.css?v=56" />
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
  <noscript><style>.reveal{opacity:1;transform:none}</style></noscript>
</head>
<body class="service-page">
  <a class="skip" href="#main">Skip to content</a>
  <svg class="sprite" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><symbol id="zig" viewBox="0 0 28 18" fill="none"><path d="M3 15 H10 L18 3 H25" stroke="currentColor" stroke-width="1.7"/><circle cx="3" cy="15" r="2.1" stroke="currentColor" stroke-width="1.5"/><circle cx="25" cy="3" r="2.1" stroke="currentColor" stroke-width="1.5"/></symbol></svg>
  <header class="nav">
    <a class="nav__brand" href="./index.html#top" aria-label="LRM Electrical Solutions home"><img class="wordmark-lrm" src="./assets/wordmark-lrm.png" alt="" width="688" height="213" /><span class="wordmark-rest">Electrical Solutions</span></a>
    <nav class="nav__links" aria-label="Primary"><a href="./index.html#services">Services</a><a href="./index.html#about">About</a><a href="./index.html#contact">Contact</a></nav>
    <div class="nav__actions"><a class="nav__call" href="tel:+447526371410"><span class="nav__call-short">Call</span><span class="nav__call-num">07526 371410</span></a><a class="btn btn--primary btn--nav" href="#quote"><span class="btn__short">Free quote</span><span class="btn__full">Get a free quote</span></a><button class="nav__toggle" type="button" aria-expanded="false" aria-controls="nav-panel"><span class="visually-hidden">Menu</span><svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><path d="M0 1h18M0 6h18M0 11h18" stroke="currentColor" stroke-width="1.6"/></svg></button></div>
    <nav class="nav__panel" id="nav-panel" hidden aria-label="Mobile"><a href="./index.html#services">All services</a><a href="./index.html#about">About Lewis</a><a href="./index.html#contact">Contact</a><a href="#quote">Get a free quote</a><a href="tel:+447526371410">Call 07526 371410</a><a href="https://wa.me/447526371410">WhatsApp Lewis</a></nav>
  </header>
  <nav class="dock" aria-label="Quick contact"><a class="dock__call" href="tel:+447526371410">Call</a><a class="dock__wa" href="https://wa.me/447526371410" target="_blank" rel="noopener noreferrer">WhatsApp</a><a class="dock__quote" href="#quote">Free quote</a></nav>

  <main id="main">
    <section class="service-hero">
      <figure class="service-hero__media"><img src="./assets/${service.image}.jpg" srcset="./assets/${service.image}-768.jpg 768w, ./assets/${service.image}.jpg ${service.imageWidth ?? 1536}w" sizes="(min-width: 48rem) 40vw, 100vw" alt="${esc(service.imageAlt)}" width="${service.imageWidth ?? 1536}" height="${service.imageHeight ?? 1024}" style="object-position: ${service.imagePosition ?? "50% 50%"};" fetchpriority="high" /><figcaption class="shot__flag">${esc(service.imageFlag)}</figcaption></figure>
      <div class="service-hero__content"><a class="service-breadcrumb" href="./index.html#services"><span aria-hidden="true">←</span> All domestic services</a><p class="service-hero__eyebrow">${esc(service.eyebrow)}</p><h1>${esc(service.title)}</h1><p class="service-hero__lede">${esc(service.description)}</p><div class="cta-row"><a class="btn btn--primary" href="#quote">Get a free quote</a><a class="btn btn--ghost" href="tel:+447526371410">Call 07526 371410</a></div><p class="service-hero__contact-line">Want to send a photo first? <a href="https://wa.me/447526371410" target="_blank" rel="noopener noreferrer">WhatsApp Lewis <span aria-hidden="true">→</span></a></p></div>
    </section>

    <section class="service-proof" aria-label="Why choose LRM"><div class="service-proof__grid"><span>Fully qualified</span><span>Free quote before work starts</span><span>Lewis handles your job directly</span></div></section>

    <section class="service-detail">
      <div class="wrap service-detail__grid reveal"><div class="service-detail__intro"><p class="service-hero__eyebrow">What the service covers</p><h2>${esc(service.title)}</h2><p>${esc(service.intro)}</p><p class="service-note">${esc(service.note)}</p></div><ul class="service-checklist">${service.includes.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></div>
    </section>

    <section class="service-detail service-detail--white">
      <div class="wrap service-process reveal"><p class="service-hero__eyebrow">How it works</p><h2>A clear route from enquiry to quote</h2><div class="service-process__steps"><div class="service-process__step"><strong>Share the job</strong><p>Tell Lewis what you need, where the property is and send any useful photos.</p></div><div class="service-process__step"><strong>Discuss the options</strong><p>Lewis explains the likely work and asks for anything else needed to quote accurately.</p></div><div class="service-process__step"><strong>Review the quote</strong><p>You receive a clear proposal before any work is agreed or started.</p></div></div><p class="service-details-inline"><strong>Useful first details:</strong> ${esc(service.send.join(" · "))}.</p></div>
    </section>

    <section class="service-detail" aria-labelledby="questions-title"><div class="wrap"><div class="section__head reveal"><p class="service-hero__eyebrow">Before you enquire</p><h2 class="section__title" id="questions-title">Common questions</h2></div><div class="faqs reveal">${faqMarkup}</div></div></section>

    <section class="service-quote" id="contact"><div class="wrap service-quote__grid"><div class="service-quote__copy reveal"><p class="service-hero__eyebrow">Free, no-obligation quote</p><h2>Talk to Lewis about ${esc(service.title)}</h2><p>Share the property location and a short description of the job. Lewis will reply directly, explain the next step and provide a quote before work starts.</p><div class="divider" aria-hidden="true"><span class="divider__line"></span><span class="divider__node"></span><span class="divider__line"></span></div><a class="contact__phone" href="tel:+447526371410">07526 371410</a><div class="cta-row"><a class="btn btn--ghost" href="tel:+447526371410">Call 07526 371410</a><a class="btn btn--ghost" href="https://wa.me/447526371410" target="_blank" rel="noopener noreferrer">WhatsApp Lewis</a></div></div>
        ${formMarkup(service)}
      </div></section>
  </main>
  <footer class="footer"><div class="wrap"><div class="footer__grid"><div><div class="footer__brand"><img src="./assets/logo-512.png" alt="" width="30" height="30" />LRM Electrical Solutions</div><p>Domestic electrical work across Carlisle, Cumbria and South West Scotland. Clear advice, careful workmanship and free quotes directly from Lewis.</p></div><div><h2>Contact</h2><ul><li><a href="tel:+447526371410">07526 371410</a></li><li><a href="mailto:info@lrm-electrical-solutions.co.uk">info@lrm-electrical-solutions.co.uk</a></li><li><a href="https://wa.me/447526371410">WhatsApp Lewis</a></li></ul></div><div><h2>Explore</h2><ul><li><a href="./index.html#services">All domestic services</a></li><li><a href="./index.html#about">About Lewis</a></li><li><a href="./index.html#contact">Get a free quote</a></li></ul></div></div><div class="footer__bottom"><span>© LRM Electrical Solutions. Lewis Mitchinson.</span><a href="./privacy.html">Privacy</a></div></div></footer>
  <a class="whatsapp-tab" href="https://wa.me/447526371410" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Lewis at LRM Electrical Solutions (opens in a new tab)">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.496.099-.198.05-.372-.025-.52-.074-.149-.669-1.612-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.078 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.273-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.437-9.884 9.893-9.884a9.83 9.83 0 0 1 6.99 2.898 9.83 9.83 0 0 1 2.893 6.994c-.003 5.45-4.438 9.884-9.892 9.884m8.413-18.297A11.82 11.82 0 0 0 12.06 0C5.51 0 .175 5.335.172 11.887c0 2.096.547 4.142 1.588 5.946L.062 24l6.31-1.656a11.87 11.87 0 0 0 5.684 1.448h.005c6.552 0 11.888-5.335 11.891-11.887a11.82 11.82 0 0 0-3.488-8.417"/></svg>
    <span>WhatsApp Lewis</span>
  </a>

  <script src="./js/site.js?v=10"></script>
</body>
</html>`;
};

for (const service of services) writeFileSync(`${service.slug}.html`, page(service));
console.log(`Generated ${services.length} service pages.`);
