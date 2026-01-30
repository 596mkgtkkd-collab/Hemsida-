// Vinebrockers – Luxury Wine Importers
// Author: [Your Name]
// Description: Handles navigation, age verification, and dynamic content

// --- Age Verification ---
const ageOverlay = document.getElementById('age-verification');
const mainContent = document.getElementById('main-content');
const ageYesBtn = document.getElementById('age-yes');
const ageConsentCheckbox = document.getElementById('age-consent-checkbox');

function showMainContent() {
  ageOverlay.style.transition = 'opacity 0.5s';
  ageOverlay.style.opacity = '0';
  setTimeout(() => {
    ageOverlay.classList.add('hidden');
    mainContent.classList.remove('hidden');
  }, 500);
}

function checkAgeVerification() {
  if (localStorage.getItem('ageVerified') === 'true') {
    showMainContent();
  } else {
    ageOverlay.classList.remove('hidden');
    mainContent.classList.add('hidden');
  }
}

ageConsentCheckbox.addEventListener('change', () => {
  ageYesBtn.disabled = !ageConsentCheckbox.checked;
});

ageYesBtn.addEventListener('click', () => {
  if (ageConsentCheckbox.checked) {
    localStorage.setItem('ageVerified', 'true');
    showMainContent();
  }
});

document.getElementById('leave-site').addEventListener('click', (e) => {
  e.preventDefault();
  // För demo, kanske bara alert eller lämna
  alert('Du har valt att lämna sidan.');
  // Eller window.location.href = 'https://www.google.com'; men håll det enkelt
});

checkAgeVerification();

// --- Hamburger Menu ---
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
});

// --- Data: Producers & Wines ---
const producers = [
  {
    id: 'chateau-margaux',
    name: 'Château Margaux',
    image: 'https://pixabay.com/get/g35cda4bbd9ad80840e7b8c306d097e12a4fbbc2ed17c7606cd30fdf8cfd83ed0c99daa_1920.jpg',
    desc: 'Frankrike, Bordeaux – Ikoniskt förstklassigt gods, ekologisk filosofi, eleganta och lagringsvärda viner.',
    detail: 'Château Margaux är ett av Bordeaux mest prestigefulla gods, känt för sin historia, terroir och engagemang för ekologisk vinodling. Deras viner hyllas för finess, komplexitet och långlivadhet från de klassiska franska vingårdarna.',
    wines: [
      { name: 'Château Margaux 2015', type: 'Rött', vintage: 2015, price: 9500, image: 'https://freerangestock.com/sample/46811/scenic-vineyard-view-in-the-hills.jpg' },
      { name: 'Pavillon Rouge du Château Margaux 2016', type: 'Rött', vintage: 2016, price: 3200, image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80' },
      { name: 'Château Margaux Blanc de Blancs 2017', type: 'Mousserande', vintage: 2017, price: 2800, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'antinori',
    name: 'Marchesi Antinori',
    image: 'https://pixabay.com/get/gfcef8486b80ed6ec4aa9ec0394154f2b31c72ae4e316e51e21be0cfe176a296eaf6f6bb78f06542738c387e101e224c7_1920.jpg',
    desc: 'Italien, Toscana – 26 generationer, innovation möter tradition, hållbar vinproduktion från de soliga toscanska vingårdarna.',
    detail: 'Marchesi Antinori är ett familjeägt gods med över 600 år av vinmakarhistoria. Deras filosofi förenar tradition med innovation och producerar världsklassviner från Toscana och därutöver.',
    wines: [
      { name: 'Tignanello 2018', type: 'Rött', vintage: 2018, price: 1200, image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=400&q=80' },
      { name: 'Solaia 2017', type: 'Rött', vintage: 2017, price: 2500, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=400&q=80' },
      { name: 'Cervaro della Sala 2019', type: 'Vitt', vintage: 2019, price: 180, image: 'https://images.unsplash.com/photo-1558642084-fd07fae5282e?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'opus-one',
    name: 'Opus One',
    image: 'https://pixabay.com/get/g5c200b89644dd67ead0cdd006b1d51288e0c6d7c344f44a687b8d71589ce41421d4b13acf756b60f8a1a5cdb27a4b21f_1920.jpg',
    desc: 'USA, Napa Valley – Fransk-amerikanskt partnerskap, noggrann vingårdshantering, ikoniska blends från de bördiga kaliforniska vingårdarna.',
    detail: 'Opus One är ett gemensamt företag mellan Robert Mondavi och Baron Philippe de Rothschild, som producerar ett av Napa Valleys mest eftertraktade viner. Godset är känt för sin precision och strävan efter excellens.',
    wines: [
      { name: 'Opus One 2018', type: 'Rött', vintage: 2018, price: 4200, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80' },
      { name: 'Overture 2019', type: 'Rött', vintage: 2019, price: 1800, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'romanee-conti',
    name: 'Domaine de la Romanée-Conti',
    image: 'https://pixabay.com/get/g6e4045ab6dbff0feffac2200163e924c2689fa31608c42d0d8a39e362d175d5d1870de9415c8cc5eee33e94ba863fbac_1920.jpg',
    desc: 'Frankrike, Bourgogne – En av världens mest prestigefulla producenter av Pinot Noir, känd för sina eleganta och åldersvärda viner från de böljande vingårdarna i hjärtat av Frankrike.',
    detail: 'Domaine de la Romanée-Conti är beläget i hjärtat av Bourgogne och är synonymt med några av de finaste Pinot Noir-vinerna i världen. Deras viner är exceptionella och kräver ofta decennier för att nå sin fulla potential.',
    wines: [
      { name: 'Romanée-Conti 2015', type: 'Rött', vintage: 2015, price: 15000, image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80' },
      { name: 'La Romanée 2016', type: 'Rött', vintage: 2016, price: 8000, image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=400&q=80' },
      { name: 'Montrachet 2018', type: 'Vitt', vintage: 2018, price: 5000, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'tenuta-san-guido',
    name: 'Tenuta San Guido',
    image: 'https://pixabay.com/get/g53f4c830bcb542ff4f5044c70499d8ecc5a95c460a0f7a855a4822abd317118b701bf549263e6456544cb72851c85079_1920.jpg',
    desc: 'Italien, Toscana – Ikoniska Supertuscans, banbrytande vinmakning utanför DOC-zoner.',
    detail: 'Tenuta San Guido är hem för den legendariska Sassicaia, en av de första Supertuscan-vinerna. Godset ligger i Bolgheri och producerar viner som har revolutionerat italiensk vinindustri.',
    wines: [
      { name: 'Sassicaia 2016', type: 'Rött', vintage: 2016, price: 3500, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=400&q=80' },
      { name: 'Guidalberto 2018', type: 'Rött', vintage: 2018, price: 800, image: 'https://images.unsplash.com/photo-1558642084-fd07fae5282e?auto=format&fit=crop&w=400&q=80' },
      { name: 'Le Difese 2019', type: 'Rött', vintage: 2019, price: 600, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'penfolds',
    name: 'Penfolds',
    image: 'https://pixabay.com/get/g30bc11be323e29462450b23abba03cc3a131b998d67d9e138846c440e16df82ae73ec06573ce64a3732b3973adaf77ca_1920.jpg',
    desc: 'Australien – Shiraz & Cabernet, kända för Grange och Bin-serien.',
    detail: 'Penfolds är Australiens äldsta vinproducent och känd för sina ikoniska viner som Grange. Deras Bin-serie erbjuder en mängd olika stilar från olika regioner.',
    wines: [
      { name: 'Grange 2015', type: 'Rött', vintage: 2015, price: 2500, image: 'https://images.unsplash.com/photo-1558642084-fd07fae5282e?auto=format&fit=crop&w=400&q=80' },
      { name: 'Bin 389 Cabernet Shiraz 2018', type: 'Rött', vintage: 2018, price: 300, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80' },
      { name: 'Bin 28 Kalimna Shiraz 2017', type: 'Rött', vintage: 2017, price: 400, image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'bollinger',
    name: 'Champagne Bollinger',
    image: 'https://pixabay.com/get/g8333bcb65b45e3ec27ec4f47f7602796df1f53596968ec9e775f95d2e5a084f8bda0cdf450ffce897d84630f2d52e52d_1920.jpg',
    desc: 'Frankrike, Champagne – Lyxig Champagne, känd för sin kraftfulla stil och lång lagring.',
    detail: 'Champagne Bollinger är ett familjeägt hus som producerar några av världens finaste Champagne-viner. Deras viner kännetecknas av rikedom, komplexitet och elegans.',
    wines: [
      { name: 'Bollinger La Grande Année 2012', type: 'Champagne', vintage: 2012, price: 1800, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80' },
      { name: 'Bollinger Special Cuvée', type: 'Champagne', vintage: null, price: 1200, image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'vega-sicilia',
    name: 'Vega Sicilia',
    image: 'https://pixabay.com/get/g875d8fdc7d85eba02514dd982ffe005f397c59014c0a869b38300f31d290d3c24856e2267793dcab848787cb7d9b4dd4_1920.jpg',
    desc: 'Spanien, Ribera del Duero – En av Spaniens mest prestigefulla viner, känt för sin långa lagring.',
    detail: 'Vega Sicilia är synonymt med spanskt vin och producerar några av de mest eftertraktade vinerna i världen. Deras viner kräver ofta decennier för att nå sin topp.',
    wines: [
      { name: 'Vega Sicilia Único 2010', type: 'Rött', vintage: 2010, price: 5000, image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=400&q=80' },
      { name: 'Vega Sicilia Valbuena 2015', type: 'Rött', vintage: 2015, price: 800, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'caymus',
    name: 'Caymus',
    image: 'https://pixabay.com/get/g0630e24dcbd9c805a821cca64ab7b640a558786bae201a471b9638a55225f4f1b1f9a1d20960ae984433647fa2b93def_1920.jpg',
    desc: 'USA, Napa Valley – Cabernet Sauvignon-specialist, känd för sin fylliga stil.',
    detail: 'Caymus är en familjeägd vingård i Napa Valley som fokuserar på Cabernet Sauvignon. Deras viner är rika, fruktiga och mycket populära.',
    wines: [
      { name: 'Caymus Cabernet Sauvignon 2018', type: 'Rött', vintage: 2018, price: 1500, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80' },
      { name: 'Caymus Special Selection 2017', type: 'Rött', vintage: 2017, price: 2000, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80' }
    ]
  },
  {
    id: 'torres',
    name: 'Torres',
    image: 'https://pixabay.com/get/g850f192701229b1cb37121fa71e2c75d481ce115e01dd06c372941af00b9a6469a5042a4fd9be29cd5ef30ea37bcde50_1920.jpg',
    desc: 'Spanien, Penedès – Innovativ producent med lång historia, känd för Mas La Plana.',
    detail: 'Familjen Torres har producerat vin i över 140 år och är kända för sin innovation och hållbarhet. Deras viner kombinerar tradition med modern teknik.',
    wines: [
      { name: 'Torres Mas La Plana Cabernet 2016', type: 'Rött', vintage: 2016, price: 600, image: 'https://images.unsplash.com/photo-1558642084-fd07fae5282e?auto=format&fit=crop&w=400&q=80' },
      { name: 'Torres Viña Sol 2019', type: 'Vitt', vintage: 2019, price: 200, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80' }
    ]
  }
];

// --- Navigation & Page Rendering ---
const pageContent = document.getElementById('page-content');
const navLinks = document.querySelectorAll('.nav-link');

function renderHome() {
  let grid = '<section class="producers-grid">';
  producers.forEach(prod => {
    grid += `
      <div class="producer-card" data-id="${prod.id}">
        <img class="producer-image" src="${prod.image}" alt="${prod.name}">
        <div class="producer-info">
          <div class="producer-name">${prod.name}</div>
          <div class="producer-desc">${prod.desc}</div>
        </div>
      </div>
    `;
  });
  grid += '</section>';
  pageContent.innerHTML = `
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h1>Vinebrockers</h1>
        <p>Lyxiga vinimportörer från Italiens hjärta till Sveriges finaste restauranger</p>
      </div>
    </section>
    ${grid}
  `;
  // Add click listeners for producer cards
  document.querySelectorAll('.producer-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      renderProducerDetail(id);
    });
  });
}

function renderProducers() {
  let grid = '<section class="producers-grid">';
  producers.forEach(prod => {
    grid += `
      <div class="producer-card" data-id="${prod.id}">
        <img class="producer-image" src="${prod.image}" alt="${prod.name}">
        <div class="producer-info">
          <div class="producer-name">${prod.name}</div>
          <div class="producer-desc">${prod.desc}</div>
        </div>
      </div>
    `;
  });
  grid += '</section>';
  pageContent.innerHTML = grid;
  // Add click listeners for producer cards
  document.querySelectorAll('.producer-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      renderProducerDetail(id);
    });
  });
}

function renderProducerDetail(id) {
  const prod = producers.find(p => p.id === id);
  if (!prod) return renderProducers();
  let winesHtml = '';
  prod.wines.forEach(wine => {
    winesHtml += `
      <div class="wine-item">
        <div class="wine-info">
          <span class="wine-name">${wine.name}</span>
          <span class="wine-type">${wine.type}${wine.vintage ? ' • ' + wine.vintage : ''}</span>
        </div>
        <span class="wine-price">${wine.price} SEK</span>
      </div>
    `;
  });
  pageContent.innerHTML = `
    <div class="producer-detail">
      <img class="producer-detail-image" src="${prod.image}" alt="${prod.name}">
      <div class="producer-detail-name">${prod.name}</div>
      <div class="producer-detail-desc">${prod.detail}</div>
      <div class="wines-list">
        <h3>Tillgängliga Viner</h3>
        ${winesHtml}
      </div>
      <button class="back-btn">← Tillbaka till Producenter</button>
    </div>
  `;
  document.querySelector('.back-btn').addEventListener('click', renderProducers);
}

function renderCategory() {
  pageContent.innerHTML = `
    <section class="category-section">
      <h2>Välj Kategori</h2>
      <div class="category-buttons">
        <button class="category-btn" data-type="Rött">Röda Viner</button>
        <button class="category-btn" data-type="Vitt">Vita Viner</button>
        <button class="category-btn" data-type="Mousserande">Mousserade Viner</button>
      </div>
      <div id="category-wines"></div>
    </section>
  `;
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const type = e.target.getAttribute('data-type');
      renderWinesByType(type);
    });
  });
}

function renderWinesByType(type) {
  let winesHtml = '';
  producers.forEach(prod => {
    prod.wines.forEach(wine => {
      if (wine.type === type) {
        winesHtml += `
          <div class="wine-item">
            <img src="${wine.image}" alt="${wine.name}">
            <div class="wine-info">
              <span class="wine-name">${wine.name} (${prod.name})</span>
              <span class="wine-type">${wine.type}${wine.vintage ? ' • ' + wine.vintage : ''}</span>
            </div>
            <span class="wine-price">${wine.price} SEK</span>
          </div>
        `;
      }
    });
  });
  document.getElementById('category-wines').innerHTML = `
    <h3>${type} Viner</h3>
    ${winesHtml}
  `;
}

function renderContact() {
  pageContent.innerHTML = `
    <section class="contact-section">
      <h2>Kontakta Vinebrockers</h2>
      <p>För frågor, beställningar eller partnerskapsmöjligheter, vänligen mejla oss på <a href="mailto:info@vinebrockers.com">info@vinebrockers.com</a>.</p>
      <p>Vi arbetar exklusivt med restauranger och professionella.</p>
      <p>Kontakta våra representanter: Magnus Fjällborg och Simon Lahiti.</p>
    </section>
  `;
}

function renderAbout() {
  pageContent.innerHTML = `
    <section class="about-section">
      <h2>Om Oss</h2>
      <p>Vinebrockers grundades 2020 av en grupp vinentusiaster med målet att föra Sveriges finaste restauranger närmare världens mest exklusiva viner. Vi började som ett litet importföretag och har vuxit till att bli en ledande aktör inom lyxvinimport.</p>
      <p>Vi jobbar genom att noga kuratera vårt sortiment från de bästa producenterna världen över. Vårt fokus ligger på hållbarhet, kvalitet och långsiktiga relationer med våra kunder. Varje vin väljs ut för sin unika smakprofil och förmåga att komplettera kulinariska upplevelser.</p>
    </section>
  `;
}

function handleNav(e) {
  e.preventDefault();
  const page = e.target.getAttribute('data-page');
  if (page === 'home') renderHome();
  else if (page === 'producers') renderProducers();
  else if (page === 'category') renderCategory();
  else if (page === 'about') renderAbout();
  else if (page === 'contact') renderContact();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navLinks.forEach(link => link.addEventListener('click', handleNav));

// Initial page load
renderHome();
