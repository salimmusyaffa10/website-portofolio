
// ====== DATA (edit di sini) ======
const COL = ['#FF8FAB', '#FF9F43', '#FFE66D', '#8B5CF6', '#4361EE'];

const EXP = [
  ['MySkill Campus Ambassador 2026 — Batch 4', 'Campus Ambassador', 'November 2026 – Present', ['Promoted MySkill\'s career development platform to encourage students to prepare for the professional world.', 'Introduced students to over 1,400 e-learning courses and e-certificates.']],
  ['Ikatan Keluarga Alumni PRIMAGO', 'Chairman of IKAGO', 'August 2026 – Present', ['Lead the IKAGO management team in developing an alumni network.', 'Strengthen connections among PRIMAGO alumni.', 'Oversee organizational development and community-building initiatives.']],
  ['Duta Potensi Pemuda Indonesia (DPPI)', 'Social & Cultural Affairs Representative – West Nusa Tenggara', 'March 2026 – Present', ['Organized two youth development webinars focusing on public speaking and personal branding.', 'Created social media content to raise awareness of social and cultural issues in West Nusa Tenggara.']],
  ['Gerakan Mengajar Desa (GMD)', 'Co-Leader · Malang, Indonesia', 'January 2026', ['Supported team leadership and coordinated volunteers.', 'Assisted in organizing educational activities.', 'Contributed to educational initiatives for local students.']],
  ['Student Executive Council (DEMA) – UNIDA Gontor', 'Language Department Staff', '2025 – Present', ['Supported the planning and implementation of language-related programs.', 'Contributed to promoting language development and a multilingual environment.']],
  ['Independent Creative Branding & Visual Project', 'Creative Director & Visual Strategist', '2025 – Present', ['Developed creative concepts and visual identities.', 'Applied visual storytelling and creative strategies to communicate brand identity.']],
  ['International Relations Student Association – UNIDA Gontor', 'Secretary of HMPHI', '2025 – 2026', ['Managed organizational administration, correspondence, and official documentation.', 'Coordinated internal communication and supported organizational programs.']],
  ['Liaison Officer – AICIF & CEF', 'Liaison Officer', '2025 – 2026', ['Facilitated communication between delegates, international institutional partners, and organizing committees.', 'Assisted delegate and partner engagement throughout conference activities.']],
  ['Foreign Policy Community of Indonesia (FPCI) – UNIDA Gontor Chapter', 'International Delegate', '2025 – 2026', ['Represented the chapter at AFPC 2025, INZS 2025, and CIFP 2026.', 'Participated in international and policy-related discussions.']]
];

const EVENTS = [
  ['13th ASEAN International Conference on Islamic Finance (AICIF) 2025 & Gala Dinner', 'Master of Ceremony', ''],
  ['Guest Lecture featuring Edhie Baskoro Yudhoyono, B.Com., M.Sc.', 'Master of Ceremony', 'October 2025'],
  ['Khutbatul \'Arsy – Gontor & UNIDA Gontor', 'Master of Ceremony (2024–2025) · Semi-Formal Host (2026)', ''],
  ['UNIDA Gontor Professor Inauguration Ceremony', 'Master of Ceremony', 'September 2026'],
  ['UNIDA Gontor Anniversary (Milad) Events', 'Master of Ceremony', 'July 2026']
];

const EVFILES = ['AICIF.jpeg', 'edi.jpeg', 'KA.jpeg', 'pgb.jpeg', 'milad.jpeg'];

// Project descriptions and image filenames
const PROJ = [
  [
    'Creative Branding & Visual Identity',
    'Creative',
    'visual.jpeg',
    'Developing creative concepts and visual identities through thoughtful design, branding strategies, and visual storytelling. This project showcases my ability to transform ideas into meaningful visual representations, combining creativity, consistency, and communication to create distinctive brand experiences.'
  ],
  [
    'Social Media Content & Campaigns',
    'Creative',
    'sosmed.jpeg',
    'Creating engaging digital content and strategic social media campaigns that connect ideas with audiences. This project highlights my experience in content planning, creative storytelling, campaign development, and digital communication to deliver meaningful messages, strengthen audience engagement, and build impactful online experiences.'
  ],
  [
    'Youth Development Initiatives',
    'Community',
    'dppi.jpeg',
    'Contributing to youth empowerment and community development through collaborative initiatives, educational programs, and leadership activities. This project reflects my commitment to fostering young people\'s potential, encouraging meaningful participation, and creating positive social impact through innovation, collaboration, and sustainable community engagement.'
  ],
  [
    'Community Teaching Activities',
    'Community',
    'gmd.jpeg',
    'Engaging in community-based educational activities through teaching, knowledge sharing, and interactive learning experiences. This project showcases my involvement in supporting students\' development, creating engaging learning environments, and contributing to educational empowerment through collaboration, creativity, and meaningful community engagement.'
  ],
  [
    'International Conference Engagement',
    'Speaking & Events',
    'fpci.jpeg',
    'Participating in international academic forums and cross-cultural engagements to explore global issues, exchange perspectives, and broaden international understanding. This project highlights my interest in international relations, diplomacy, academic discussions, and global collaboration while strengthening my analytical, communication, and intercultural competencies.'
  ],
  [
    'Public Speaking & Event Hosting',
    'Speaking & Events',
    'KA.jpeg',
    'Delivering engaging presentations and hosting events across various formal, academic, and organizational settings. This project showcases my experience in event hosting, audience engagement, speech delivery, and professional communication, with a focus on creating meaningful interactions and memorable event experiences through confidence, adaptability, and effective storytelling.'
  ]
];

const ACH = [
  ['Finalist — Duta Potensi Pemuda Indonesia (DPPI) 2026', 'Representing West Nusa Tenggara (NTB).'],
  ['Best Speaker — English Debate', 'Pondok Modern Darussalam Gontor. 2024.'],
  ['1st Winner — English Public Speaking Competition', 'Language Weeks of Gontor. 2024.']
];

const SKILLS = [
  ['Communication & Public Speaking', ['Public Speaking & Presentation', 'Master of Ceremony', 'Cross-Cultural Communication', 'English Communication']],
  ['Leadership & Management', ['Organizational Leadership', 'Team Coordination & Management', 'Event Planning & Coordination', 'Strategic Planning', 'Administrative & Organizational Management']],
  ['Creative & Digital Skills', ['Creative Direction & Visual Strategy', 'Graphic Design & Visual Branding', 'Content Creation & Social Media Management', 'Visual Storytelling', 'Video Editing', 'Videography']],
  ['Administrative & Digital Office', ['Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint', 'Google Workspace', 'Professional Correspondence & Report Writing', 'Document Management & Administrative Support']]
];

const IDS = [
  ['COMMUNICATOR', 'Communication & Public Speaking', '🎤', '#FF8FAB', 'Hosting events as MC and speaking in English competitions and debates.'],
  ['LEADER', 'Leadership & Management', '🧭', '#FFE66D', 'Leading teams, from alumni networks to volunteer groups.'],
  ['CREATOR', 'Creative & Visual Strategy', '🎨', '#FF9F43', 'Building visual identities and content with a storytelling approach.'],
  ['CONNECTOR', 'International Engagement & Community Development', '🌍', '#8B5CF6', 'Working with delegates, institutions, and communities across borders.']
];

const EDU = [
  ['Universitas Darussalam Gontor', 'Bachelor\'s Degree in International Relations', '2024 – Present · Ponorogo, Indonesia', '#FF9F43'],
  ['Pondok Modern Darussalam Gontor', 'Kulliyatu-l-Mu\'allimin Al-Islamiyah (KMI)', '2018 – 2024 · East Java, Indonesia', '#FF8FAB']
];

const LANGS = [
  ['Indonesian', 'Bahasa', 'Native', '#4361EE'],
  ['English', 'Hello', 'Professional Proficiency', '#FF9F43'],
  ['Arabic', 'مرحبا', 'Professional Proficiency', '#8B5CF6']
];

// ====== HELPERS ======
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const el = (h) => {
  const t = document.createElement('template');
  t.innerHTML = h.trim();
  return t.content.firstChild;
};

const esc = (s) => String(s).replace(/[&<>"]/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;'
}[c]));

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

// ====== RENDER ======

// Experience timeline
EXP.forEach((e, i) => {
  $('#timeline').append(el(`
    <li class="tl" style="--c:${COL[i % 5]}">
      <button aria-expanded="false">
        <small>${esc(e[2])}</small>
        <b>${esc(e[0])}</b>
        <span class="pos">${esc(e[1])}</span>
        <span class="more">
          <div>
            <ul>${e[3].map(x => `<li>${esc(x)}</li>`).join('')}</ul>
          </div>
        </span>
      </button>
    </li>
  `));
});

// MC event gallery
EVENTS.forEach((e, i) => {
  $('#slider').append(el(`
    <button class="slide" data-i="${i}">
      <img src="assets/${EVFILES[i]}" alt="Dokumentasi: ${esc(e[0])}" loading="lazy" onerror="this.remove()">
      <span class="cap">
        <em>MC</em>
        <b>${esc(e[0])}</b>
        <span>${esc(e[1])}${e[2] ? ' · ' + e[2] : ''}</span>
      </span>
    </button>
  `));
});

// Project filters
const cats = ['All', ...new Set(PROJ.map(p => p[1]))];

cats.forEach((c, i) => {
  $('#filters').append(el(`
    <button aria-pressed="${i == 0}" data-f="${esc(c)}">${esc(c)}</button>
  `));
});

// Project cards
PROJ.forEach((p, i) => {
  $('#projs').append(el(`
    <article class="proj" data-c="${esc(p[1])}" style="--c:${COL[i % 5]}">
      <div class="pimg">
        <img src="assets/${esc(p[2])}" alt="${esc(p[0])}" loading="lazy" onerror="this.remove()">
      </div>
      <div class="pbody">
        <small>${esc(p[1])}</small>
        <h3>${esc(p[0])}</h3>
        <button aria-expanded="false">Details</button>
        <div class="det">
          <p>${esc(p[3])}</p>
        </div>
      </div>
    </article>
  `));
});

// Achievements
ACH.forEach((a, i) => {
  $('#achs').append(el(`
    <button class="ach" aria-expanded="false" style="--a:${COL[(i + 1) % 5] == '#4361EE' ? '#FF8FAB' : COL[(i + 1) % 5]}">
      <span class="star">★</span>
      <b>${esc(a[0])}</b>
      <p>${esc(a[1])}</p>
    </button>
  `));
});

// Education
EDU.forEach(e => {
  $('#edu').append(el(`
    <div class="eduC" style="--a:${e[3]}">
      <span>🎓</span>
      <b>${esc(e[0])}</b>
      <div>${esc(e[1])}</div>
      <small>${esc(e[2])}</small>
    </div>
  `));
});

// Skills
SKILLS.forEach((s, i) => {
  $('#skillGrid').append(el(`
    <button class="skill" aria-expanded="false" style="--a:${COL[i]}">
      <b>${esc(s[0])}</b>
      <span class="tags">
        ${s[1].map((t, j) => `<span style="--i:${j}">${esc(t)}</span>`).join('')}
      </span>
    </button>
  `));
});

// Languages
LANGS.forEach(l => {
  $('#langs').append(el(`
    <div class="lang" style="--a:${l[3]}">
      <b>${esc(l[1])}</b>
      <span>${esc(l[0])}</span>
      ${esc(l[2])}
    </div>
  `));
});

// Identity cards
IDS.forEach(d => {
  $('#ids').append(el(`
    <button class="id" aria-expanded="false" style="--a:${d[3]}">
      <span>${d[2]}</span>
      <b>${esc(d[0])}</b>
      <small>${esc(d[1])}</small>
      <p>${esc(d[4])}</p>
    </button>
  `));
});

// ====== INTERAKSI ======

const tog = (b) => {
  b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true');
};

$$('.ach,.skill,.id').forEach(b => {
  b.onclick = () => tog(b);
});

$$('.tl>button').forEach(b => {
  b.onclick = () => {
    tog(b);
    b.parentElement.classList.toggle('open');
  };
});

$('#toggleAll').onclick = (e) => {
  const on = $('#timeline').classList.toggle('all');
  e.target.textContent = on ? 'Collapse All' : 'View All Experiences';
};

$('#flip').onclick = (e) => {
  const f = e.currentTarget;
  f.classList.toggle('on');
  f.setAttribute('aria-pressed', f.classList.contains('on'));
};

// Project details
$$('.pbody button').forEach(b => {
  b.onclick = () => {
    b.closest('.proj').classList.toggle('open');
    tog(b);
  };
});

// Project filter
$$('#filters button').forEach(b => {
  b.onclick = () => {
    $$('#filters button').forEach(x => {
      x.setAttribute('aria-pressed', x == b);
    });

    $$('.proj').forEach(p => {
      p.hidden = b.dataset.f !== 'All' && p.dataset.c !== b.dataset.f;
    });
  };
});

// Slider + lightbox
const sl = $('#slider');
const step = () => sl.firstElementChild.offsetWidth + 20;

$('#next').onclick = () => {
  sl.scrollBy({ left: step(), behavior: 'smooth' });
};

$('#prev').onclick = () => {
  sl.scrollBy({ left: -step(), behavior: 'smooth' });
};

$$('.slide').forEach(s => {
  s.onclick = () => {
    const e = EVENTS[s.dataset.i];
    const im = $('img', s);

    $('.lb-img').innerHTML = im
      ? `<img src="${im.src}" alt="">`
      : '<span>Foto tidak tersedia</span>';

    $('#lbcap').textContent = `${e[0]} — ${e[1]}`;
    $('#lb').showModal();
  };
});

$('#lbx').onclick = () => $('#lb').close();

$('#lb').onclick = (e) => {
  if (e.target.id == 'lb') e.target.close();
};

// Navigation, progress, back-to-top, active link
const burger = $('#burger');
const menu = $('#menu');

burger.onclick = () => {
  const o = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', o);
};

$$('#menu a').forEach(a => {
  a.onclick = () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  };
});

const secs = $$('main section');

addEventListener('scroll', () => {
  const y = scrollY;
  const h = document.documentElement.scrollHeight - innerHeight;

  $('#prog').style.width = (y / h * 100) + '%';
  $('#nav').classList.toggle('sc', y > 40);
  $('#top').classList.toggle('show', y > 600);

  let cur = 'home';

  secs.forEach(s => {
    if (s.offsetTop - 140 <= y) cur = s.id;
  });

  const map = {
    speaking: 'experience',
    education: 'achievements',
    languages: 'skills'
  };

  $$('#menu a').forEach(a => {
    a.classList.toggle('on', a.getAttribute('href') == '#' + (map[cur] || cur));
  });
}, { passive: true });

$('#top').onclick = () => {
  scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
};

// Scroll reveal
const io = new IntersectionObserver((es) => {
  es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: .15 });

$$('.reveal').forEach(r => io.observe(r));

// 3D tilt + magnetic button (desktop only)
if (fine && !reduce) {
  $$('.tilt').forEach(t => {
    t.onmousemove = (e) => {
      const r = t.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;

      t.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    };

    t.onmouseleave = () => t.style.transform = '';
  });

  $$('.mag').forEach(b => {
    b.onmousemove = (e) => {
      const r = b.getBoundingClientRect();

      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
    };

    b.onmouseleave = () => b.style.transform = '';
  });
}

// Copy contact
$$('.copy').forEach(b => {
  b.onclick = async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      b.textContent = 'Copied';
    } catch {
      b.textContent = 'Copy failed';
    }

    setTimeout(() => b.textContent = 'Copy', 1800);
  };
});

// Form: fallback mailto
$('#form').onsubmit = (e) => {
  e.preventDefault();

  const d = new FormData(e.target);
  const body = `${d.get('message')}\n\nFrom: ${d.get('name')} (${d.get('email')})`;

  location.href = `mailto:salimmusyaffa10@gmail.com?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(body)}`;

  $('#formNote').textContent = 'Aplikasi email Anda dibuka dengan pesan ini. Tekan Send di sana untuk mengirim.';
};

// Profile photo placeholder handling
$$('.photo img, .ph-sm img').forEach(img => {
  const hidePlaceholder = () => {
    const placeholder = img.parentElement.querySelector('span');
    if (placeholder) placeholder.hidden = true;
  };

  if (img.complete && img.naturalWidth > 0) {
    hidePlaceholder();
  } else {
    img.addEventListener('load', hidePlaceholder, { once: true });
  }
});

// Background music
const bgm = $('#bgm');
const snd = $('#snd');

const updateSoundButton = (playing) => {
  snd.textContent = playing ? '🔊' : '🔇';
  snd.setAttribute('aria-pressed', String(playing));
  snd.setAttribute('aria-label', playing ? 'Matikan musik latar' : 'Putar musik latar');
  snd.title = playing ? 'Matikan musik' : 'Putar musik';
};

const startMusic = async () => {
  try {
    await bgm.play();
    updateSoundButton(true);
  } catch {
    updateSoundButton(false);
  }
};

bgm.volume = 0.35;
updateSoundButton(false);
startMusic();

snd.addEventListener('click', async () => {
  if (bgm.paused) {
    await startMusic();
  } else {
    bgm.pause();
    updateSoundButton(false);
  }
});

bgm.addEventListener('play', () => updateSoundButton(true));
bgm.addEventListener('pause', () => updateSoundButton(false));
