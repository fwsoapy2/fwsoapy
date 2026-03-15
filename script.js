/* ═══════════════════════════════════════════
   fwsoapy.com — Interactive Folder System
   ═══════════════════════════════════════════ */

const DATA = {
  socials: {
    title: 'Socials',
    items: [
      {
        name: 'YouTube',
        handle: '@fwsoapy',
        icon: 'https://media.discordapp.net/attachments/1375463535055998976/1482088275358388344/NicePng_youtube-icon-png-transparent_8035629.png?ex=69b5adc4&is=69b45c44&hm=061ec8d98e0cd28d65549b27aef763e81bbafb82ef215ed2f14509165c8e7cca&=&format=webp&quality=lossless&width=1376&height=982',
        url: 'https://youtube.com/@fwsoapy'
      },
      {
        name: 'TikTok',
        handle: '@fw.soap',
        icon: 'https://media.discordapp.net/attachments/1375463535055998976/1482089411301605421/tiktok-icon-white-logo-tiktok-app-transparent-background-premium-social-media-design-for-digital-download-free-png.png?ex=69b5aed3&is=69b45d53&hm=bd024a895389682dd1d925843e5d57bf63d6abe026e31f90f1e2f4a2e213e733&=&format=webp&quality=lossless',
        url: 'https://tiktok.com/@fw.soap'
      },
      {
        name: 'Twitter / X',
        handle: '@soapyfw',
        icon: 'https://media.discordapp.net/attachments/1375463535055998976/1482089591736635594/twitter-x-white-logo-transparent-background-free-png.png?ex=69b5aefe&is=69b45d7e&hm=14948c6460e38b372247d458d9e4e51d148670c08ea9fdf8513f29cdebd2d317&=&format=webp&quality=lossless',
        url: 'https://x.com/soapyfw'
      },
      {
        name: 'Discord',
        handle: '@fwsoapy',
        icon: 'https://media.discordapp.net/attachments/1451341708892831895/1481820095054614588/discord-white-icon.png?ex=69b4b401&is=69b36281&hm=2eaad3822d5f91737ef81fc1d0aeaa236b69e5a5b7f4378b6cdc9be8de796cc9&=&format=webp&quality=lossless',
        url: null
      }
    ]
  },
  cheats: {
    title: 'Cheats',
    items: [
      {
        name: 'DMA',
        sub: '4 tools',
        type: 'folder',
        icon: 'https://media.discordapp.net/attachments/1375463535055998976/1482090822164943012/wWARtAAAAAZJREFUAwARpBIM8fSS0AAAAABJRU5ErkJggg.png?ex=69b5b023&is=69b45ea3&hm=4636ea0bf34e1a61ef42c84dd597c946575a8bc372d800afaf51ef20bec02c0b&=&format=webp&quality=lossless',
        children: [
          { name: 'Fortnite', sub: 'Blurred.gg', icon: 'https://cdn.discordapp.com/attachments/1375463535055998976/1482115202576023695/ZpmeuQAAAAZJREFUAwCNqIfwt0X1wAAAAABJRU5ErkJggg.png?ex=69b5c6d8&is=69b47558&hm=b5555d0d78d4edb25dcd00c0a6ebe28a519294a89548d0af7769ba22f02ffbd7&', url: 'https://discord.gg/blurredgg' },
          { name: 'Rust', sub: 'Blurred.gg', icon: 'https://cdn.discordapp.com/attachments/1375463535055998976/1482115202576023695/ZpmeuQAAAAZJREFUAwCNqIfwt0X1wAAAAABJRU5ErkJggg.png?ex=69b5c6d8&is=69b47558&hm=b5555d0d78d4edb25dcd00c0a6ebe28a519294a89548d0af7769ba22f02ffbd7&', url: 'https://discord.gg/blurredgg' },
          { name: 'Valorant', sub: 'Sensory', icon: 'https://cdn.discordapp.com/icons/1287347736160505867/61c6157b67060d0f289075f903ee1dd0.webp?size=1024', url: 'https://discord.gg/TqBczrXKVH' },
          { name: 'Firmware', sub: 'Kinetic Slotted', icon: 'https://cdn.discordapp.com/icons/1352781420279365733/1b082cdaf59ddd6648044a345ea909a5.webp?size=1024', url: 'https://discord.gg/c4cndpfzYT' }
        ]
      },
      {
        name: 'Roblox',
        sub: 'Yuna',
        type: 'link',
        icon: 'https://cdn.discordapp.com/icons/1238687715499970640/0603e4de4bdd432fb4f65e695fdaff0f.webp?size=1024',
        url: 'https://discord.gg/vbzcBuScSu'
      },
      {
        name: 'Rocket League',
        sub: 'Botera Multibot',
        type: 'link',
        icon: 'https://cdn.discordapp.com/icons/1362841822065459460/49a2518cbc59337b8569ce875babd5ca.webp?size=1024',
        url: 'https://discord.gg/P2MJjwzA2z'
      },
      {
        name: 'Minecraft',
        sub: 'Vape Client',
        type: 'link',
        icon: 'https://media.discordapp.net/attachments/1375463535055998976/1482117302785806436/Mq7c6AAAABklEQVQDAFu3Z5ZZr8BJAAAAAElFTkSuQmCC.png?ex=69b5c8cd&is=69b4774d&hm=9bc739bbb4e16a7ae93698b76fc468a1bfe7dbfb29bb03fab7355de39bdb92bb&=&format=webp&quality=lossless',
        url: 'https://www.vape.gg/'
      }
    ]
  },
  projects: {
    title: 'Projects',
    items: [
      {
        name: 'YunaBoosts',
        desc: 'Rocket League boosting with fast delivery and guaranteed results.',
        url: 'https://discord.gg/8ayaRxf6jG',
        icon: 'https://cdn.discordapp.com/icons/1451305417459372136/b73d024855d393a88a1ea6a3424dc989.webp?size=512'
      },
      {
        name: "Austin's Marketplace",
        desc: 'Fortnite accounts, Clash Royale accounts, and more coming soon.',
        url: 'https://discord.gg/SzZUQXxktg',
        icon: 'https://cdn.discordapp.com/icons/1352504171361996850/c567f0390ffd47b6d33ba3d764e25ff6.webp?size=1024'
      }
    ]
  }
};

// ── Elements
const overlay = document.getElementById('modalOverlay');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const modalBreadcrumb = document.getElementById('modalBreadcrumb');
const modalBack = document.getElementById('modalBack');
const modalClose = document.getElementById('modalClose');
const folderCards = document.querySelectorAll('.folder-card');

let navStack = [];

// ── Arrow SVG
const arrowSVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`;

const folderSVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`;

const linkSVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;

// ── Render functions
function renderSocials() {
  return `<div class="modal-items">${DATA.socials.items.map(s => {
    const tag = s.url ? 'a' : 'div';
    const href = s.url ? ` href="${s.url}" target="_blank" rel="noopener noreferrer"` : '';
    const zoomClass = s.name === 'TikTok' ? ' social-icon--zoomed' : '';
    return `<${tag} class="social-item"${href}>
      <div class="social-icon${zoomClass}"><img src="${s.icon}" alt="${s.name}" loading="lazy" /></div>
      <div class="social-info">
        <div class="social-name">${s.name}</div>
        <div class="social-handle">${s.handle}</div>
      </div>
      <div class="social-arrow">${arrowSVG}</div>
    </${tag}>`;
  }).join('')}</div>`;
}

function renderCheats() {
  return `<div class="modal-items">${DATA.cheats.items.map(c => {
    if (c.type === 'folder') {
      return `<div class="cheat-item" data-action="open-dma">
        <div class="cheat-icon"><img src="${c.icon}" alt="${c.name}" /></div>
        <div class="cheat-info">
          <div class="cheat-name">${c.name}</div>
          <div class="cheat-sub">${c.sub}</div>
        </div>
        <span class="cheat-badge">Folder</span>
        <div class="cheat-arrow">${arrowSVG}</div>
      </div>`;
    }
    return `<a class="cheat-item" href="${c.url}" target="_blank" rel="noopener noreferrer">
      <div class="cheat-icon">${c.icon ? `<img src="${c.icon}" alt="${c.name}" />` : folderSVG}</div>
      <div class="cheat-info">
        <div class="cheat-name">${c.name}</div>
        <div class="cheat-sub">${c.sub}</div>
      </div>
      <div class="cheat-arrow">${linkSVG}</div>
    </a>`;
  }).join('')}</div>`;
}

function renderDMA() {
  const dma = DATA.cheats.items.find(c => c.name === 'DMA');
  return `<div class="modal-items">${dma.children.map(d => {
    return `<a class="cheat-item" href="${d.url}" target="_blank" rel="noopener noreferrer">
      <div class="cheat-icon">${d.icon ? `<img src="${d.icon}" alt="${d.name}" />` : linkSVG}</div>
      <div class="cheat-info">
        <div class="cheat-name">${d.name}</div>
        <div class="cheat-sub">${d.sub}</div>
      </div>
      <div class="cheat-arrow">${arrowSVG}</div>
    </a>`;
  }).join('')}</div>`;
}

function renderProjects() {
  return `<div class="modal-items">${DATA.projects.items.map(p => {
    return `<div class="project-item">
      <div class="project-top">
        <div class="project-badge project-badge--img"><img src="${p.icon}" alt="${p.name}" /></div>
        <div class="project-details">
          <div class="project-name">${p.name}</div>
          <div class="project-desc">${p.desc}</div>
        </div>
      </div>
      <div class="project-actions">
        <a class="project-btn project-btn-primary" href="${p.url}" target="_blank" rel="noopener noreferrer">
          ${linkSVG} Visit
        </a>
      </div>
    </div>`;
  }).join('')}</div>`;
}

// ── Breadcrumb
function updateBreadcrumb() {
  const parts = navStack.map((s, i) => {
    const isLast = i === navStack.length - 1;
    return isLast
      ? `<span class="breadcrumb-current">${s.title}</span>`
      : `<span>${s.title}</span>`;
  });
  modalBreadcrumb.innerHTML = parts.join('<span class="breadcrumb-sep">/</span>');
  modalBack.style.display = navStack.length > 1 ? 'flex' : 'none';
}

// ── Navigate
function navigateTo(screen) {
  navStack.push(screen);
  updateBreadcrumb();

  // Animate content swap
  modalBody.style.opacity = '0';
  modalBody.style.transform = 'translateX(12px)';

  setTimeout(() => {
    modalBody.innerHTML = screen.render();
    bindModalEvents();
    modalBody.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    modalBody.style.opacity = '1';
    modalBody.style.transform = 'translateX(0)';
  }, 150);
}

function navigateBack() {
  if (navStack.length <= 1) return;

  modalBody.style.opacity = '0';
  modalBody.style.transform = 'translateX(-12px)';

  setTimeout(() => {
    navStack.pop();
    const current = navStack[navStack.length - 1];
    updateBreadcrumb();
    modalBody.innerHTML = current.render();
    bindModalEvents();
    modalBody.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    modalBody.style.opacity = '1';
    modalBody.style.transform = 'translateX(0)';
  }, 150);
}

// ── Open / Close modal
function openModal(folder) {
  navStack = [];

  const screens = {
    socials: { title: 'Socials', render: renderSocials },
    cheats: { title: 'Cheats', render: renderCheats },
    projects: { title: 'Projects', render: renderProjects }
  };

  const screen = screens[folder];
  if (!screen) return;

  navigateTo(screen);
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.remove('active');
  document.body.style.overflow = '';
  navStack = [];
}

// ── Bind events inside modal
function bindModalEvents() {
  const dmaBtn = modalBody.querySelector('[data-action="open-dma"]');
  if (dmaBtn) {
    dmaBtn.addEventListener('click', () => {
      navigateTo({ title: 'DMA', render: renderDMA });
    });
  }
}

// ── Event listeners
folderCards.forEach(card => {
  card.addEventListener('click', () => {
    const folder = card.dataset.folder;
    openModal(folder);
  });
});

modalClose.addEventListener('click', closeModal);
modalBack.addEventListener('click', navigateBack);

overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ── Intersection observer for scroll animations
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.folder-card').forEach(el => observer.observe(el));
