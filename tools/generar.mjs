// Ejecutar desde la raíz con node tools/generar.mjs. El sitio publicado solo requiere HTML, CSS y JS.
import { readFileSync, writeFileSync } from "node:fs";
const read = (file) => readFileSync(file, "utf8").replaceAll("\r\n", "\n");
const write = (file, s) => writeFileSync(file, s.trimEnd() + "\n");
const base = "https://www.serendipiacreaciones.cl/";
const brand = "Serendipia Creaciones";
const org = {
  "@type": "Organization",
  "@id": base + "#taller",
  name: brand,
  url: base,
  telephone: "+56942992424",
  logo: base + "assets/images/logo-serendipia.png",
  sameAs: ["https://www.instagram.com/serendipiacreaciones.cl/"],
  location: {
    "@type": "City",
    name: "Chillán",
    containedInPlace: { "@type": "AdministrativeArea", name: "Ñuble, Chile" },
  },
};
const groups = {
  servicios: "Servicios",
  proyectos: "Proyectos realizados",
  guias: "Guías del taller",
};
const pages = Object.keys(groups).flatMap((group) =>
  read("tools/" + group + ".txt")
    .trim()
    .split("\n")
    .map((line) => {
      const [id, name, pic, alt, desc, q1, a1, q2, a2, links] = line.split("|");
      if (!links) throw Error(line);
      return {
        group,
        id,
        name,
        pic,
        alt,
        desc,
        q1,
        a1,
        q2,
        a2,
        links: links.split(","),
        file: id + ".html",
      };
    }),
);
const find = (id) => pages.find((p) => p.id === id);
const path = (pic) => "assets/images/" + pic + ".webp";
const link = (p) =>
  `<a href="${p.file}">${p.name} <span aria-hidden="true">↗</span></a>`;
const sitemap = [];
const home = read("index.html");
const header = home
  .match(/<header>[\s\S]*?<\/header>/)[0]
  .replaceAll('href="#', 'href="index.html#');
const footer = home
  .match(/<footer[\s\S]*?<\/footer>/)[0]
  .replace('href="#inicio"', 'href="index.html"');
const common = home.slice(
  home.indexOf("<!-- Favicons"),
  home.indexOf('href="css/theme.css" />') + 'href="css/theme.css" />'.length,
);
function meta(file, title, desc, pics, type, extra = {}) {
  const url = base + (file === "index.html" ? "" : file);
  const images = [...new Set(pics)].map((pic) => base + path(pic));
  sitemap.push(
    `  <url><loc>${url}</loc>${images.map((src) => "<image:image><image:loc>" + src + "</image:loc></image:image>").join("")}</url>`,
  );
  const entity = {
    "@type": type,
    name: title,
    description: desc,
    url,
    image: images,
    inLanguage: "es-CL",
    ...extra,
  };
  if (type === "Service") {
    delete entity.inLanguage;
    entity.provider = { "@id": org["@id"] };
    entity.areaServed = "Chile";
  }
  const graph = [org, entity];
  if (url === base) {
    const clean = (html) =>
      html
        .replace(/<[^>]+>/g, "")
        .replace(/\s+/g, " ")
        .trim();
    const questions = [
      ...home.matchAll(
        /<summary class="faq-question">([\s\S]*?)<\/summary>\s*<div class="faq-answer">([\s\S]*?)<\/div>/g,
      ),
    ];
    if (questions.length)
      graph.push({
        "@type": "FAQPage",
        "@id": base + "#faq",
        mainEntity: questions.map(([, q, a]) => ({
          "@type": "Question",
          name: clean(q),
          acceptedAnswer: { "@type": "Answer", text: clean(a) },
        })),
      });
    org.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: "Servicios del taller",
      itemListElement: pages
        .filter((p) => p.group === "servicios")
        .map((p) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: p.name, url: base + p.file },
        })),
    };
  }
  if (url !== base)
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        ["Inicio", base],
        [title, url],
      ].map(([name, item], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item,
      })),
    });
  return `<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${url}">
<meta property="og:locale" content="es_CL">
<meta property="og:site_name" content="${brand}">
<meta property="og:type" content="${type === "Article" ? "article" : "website"}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${images[0]}">
<meta property="og:url" content="${url}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2)}</script>`;
}
const groupPages = (g) => pages.filter((p) => p.group === g);
const destinations = {
  servicios: "index.html#servicios",
  guias: "guias.html",
  proyectos: "proyectos.html",
};
function render(file, head, content) {
  write(
    file,
    `<!doctype html>
<html lang="es-CL"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
${head}
${common}
<link rel="stylesheet" href="css/taller.css">
</head><body id="inicio">
${header}
<main class="wrap taller">${content}</main>
${footer}
<script src="js/menu.js"></script>${content.includes("data-back=") ? '<script src="js/prendas.js"></script>' : ""}</body></html>`,
  );
}
const backs = {
  "poleron-cafe": "espalda-cafe",
  "portada-celeste": "espalda-celeste",
  "portada-americano-azul": "espalda-americano-azul",
  "americano-negro": "espalda-americano-negro",
  "portada-deportivo": "espalda-deportiva",
};
for (const p of pages) {
  const back = backs[p.pic];
  const workwear = p.id === "ropa-de-trabajo";
  const service = p.group === "servicios";
  const target = service ? p : find(p.links[0]);
  const wa =
    "https://wa.me/56942992424?text=" +
    encodeURIComponent(
      "Hola Serendipia, me interesa el servicio de " +
        target.name +
        ". ¿Podemos cotizar?",
    );
  const head = meta(
    p.file,
    p.name + " | Serendipia",
    p.desc,
    workwear ? [p.pic, "polera-pique", "pantalon-cargo"] : back ? [p.pic, back] : [p.pic],
    service ? "Service" : "Article",
    service
      ? { serviceType: p.name }
      : { headline: p.name, author: { "@id": org["@id"] } },
  );
  render(
    p.file,
    head,
    `<div class="trail"><a href="index.html">Inicio</a> / <a href="${destinations[p.group]}">${groups[p.group]}</a></div>
 <div class="feature"><div><strong class="eyebrow">Chillán · Ñuble</strong>
 <h1>${p.name}</h1><p>${p.desc}</p>
 <div class="options">${target.id === "polerones-generacionales" ? '<a class="btn" href="personalizador.html">Diseña tu polerón</a>' : ""}
 <a class="btn dark" href="${wa}"><img class="wa-icon" src="assets/images/whatsapp.svg" alt="">Cotizar por WhatsApp</a></div></div>
 <div class="sample"${back ? ' data-back="' + back + '"' : ""}><img src="${path(p.pic)}" alt="${p.alt}" fetchpriority="high"></div></div>
${workwear ? ` <section class="feature notes">
 <div class="sample"><img src="assets/images/polera-pique.webp" alt="Polera piqué azul marino con el logo de Serendipia bordado en el pecho" loading="lazy"></div>
 <div><h2>Poleras piqué con logo bordado</h2>
 <p>Personalizamos poleras piqué de manga corta con el logo de tu empresa bordado en el pecho. Para cotizar, envíanos el logo, el color de la polera y la cantidad por talla.</p>
 <a class="btn dark" href="https://wa.me/56942992424?text=Hola%20Serendipia%2C%20quisiera%20cotizar%20poleras%20piqu%C3%A9%20con%20logo%20bordado%20en%20el%20pecho."><img class="wa-icon" src="assets/images/whatsapp.svg" alt="">Cotizar poleras piqué</a></div></section>
 <section class="feature notes">
 <div class="sample"><img src="assets/images/pantalon-cargo.webp" alt="Pantalón cargo azul marino con bolsillos laterales, rodillas reforzadas y bandas reflectantes" loading="lazy"></div>
 <div><h2>Pantalones de trabajo tipo cargo</h2>
 <p>Para cotizar pantalones para tu equipo, indica cuántos necesitas por talla y si prefieres bolsillos laterales, refuerzos en las rodillas o bandas reflectantes.</p>
 <a class="btn dark" href="https://wa.me/56942992424?text=Hola%20Serendipia%2C%20quisiera%20cotizar%20pantalones%20de%20trabajo%20tipo%20cargo."><img class="wa-icon" src="assets/images/whatsapp.svg" alt="">Cotizar pantalones</a></div></section>
` : ""} <div class="notes"><section><h2>${p.q1}</h2><p>${p.a1}</p></section><section><h2>${p.q2}</h2><p>${p.a2}</p></section></div>
 <section class="related"><h2>También te puede <em>interesar</em></h2><div class="paths">${p.links.map((id) => link(find(id))).join("")}<a href="${service ? "proyectos" : "guias"}.html">${service ? "Proyectos realizados" : "Más guías"} ↗</a></div></section>`,
  );
}
for (const g of ["proyectos", "guias"]) {
  const list = groupPages(g);
  const desc =
    g === "guias"
      ? "Consejos para organizar pedidos de curso, elegir tallas, preparar logos y cuidar tus estampados."
      : "Conoce trabajos de Serendipia Creaciones en Chillán, desde polerones de curso hasta parches e insignias bordadas.";
  const file = destinations[g];
  render(
    file,
    meta(
      file,
      groups[g] + " | Serendipia Creaciones",
      desc,
      list.map((p) => p.pic),
      "CollectionPage",
    ),
    `<div class="trail"><a href="index.html">← Inicio</a></div><h1>${groups[g]}</h1><p>${desc}</p><div class="library">${list.map((p) => `<a href="${p.file}">${g === "proyectos" ? '<img loading="lazy" src="' + path(p.pic) + '" alt="' + p.alt + '">' : ""}<h2>${p.name} ↗</h2><p>${p.desc}</p></a>`).join("")}</div>`,
  );
}
const intro = meta(
  "index.html",
  "Taller de confección y bordados en Chillán | Serendipia",
  "Confeccionamos polerones generacionales, buzos y uniformes en Chillán. Bordados y estampados DTF en tus prendas o las nuestras. Envíos a todo Chile.",
  [...home.matchAll(/src="assets\/images\/([\w-]+)\.webp"/g)]
    .map((m) => m[1])
    .concat([
      "portada-deportivo",
      "portada-americano-azul",
      "bordadora-marley",
      "poleron-cafe",
      "espalda-cafe-lete",
      ...Object.values(backs),
    ]),
  "WebSite",
  { name: brand, publisher: { "@id": org["@id"] } },
);
const directory = Object.keys(groups)
  .map(
    (g) =>
      `<div><h3>${groups[g]}</h3>${groupPages(g).map(link).join("")}${g === "servicios" ? '<a href="personalizador.html">Diseña tu polerón ↗</a>' : '<a href="' + destinations[g] + '">Ver todo ↗</a>'}</div>`,
  )
  .join("");
write(
  "index.html",
  home
    .replace(
      /<title>[\s\S]*?<\/head>/,
      intro +
        "\n" +
        common +
        '\n<link rel="stylesheet" href="css/taller.css">\n</head>',
    )
    .replace(
      /<!-- directorio -->[\s\S]*?<!-- fin directorio -->/,
      `<!-- directorio --><section class="wrap block"><h2>Explora el <em>taller</em></h2><div class="directory">${directory}</div></section><!-- fin directorio -->`,
    ),
);
const custom = meta(
  "personalizador.html",
  "Diseña tu polerón de curso online gratis | Serendipia",
  "Prueba cinco modelos de polerones generacionales, combina colores y agrega apodos. Diseña el polerón de 4° medio u 8° básico y cotiza en Chillán.",
  ["poleron-celeste", "americano-azul"],
  "WebApplication",
  {
    name: "Personalizador de polerones generacionales",
    applicationCategory: "DesignApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
  },
);
write(
  "personalizador.html",
  read("personalizador.html").replace(
    /<title>[\s\S]*?<link rel="preload"/,
    custom + '\n<link rel="preload"',
  ),
);
write(
  "sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
    sitemap.join("\n") +
    "\n</urlset>",
);
write(
  "robots.txt",
  "User-agent: *\nAllow: /\n\nSitemap: " + base + "sitemap.xml",
);
