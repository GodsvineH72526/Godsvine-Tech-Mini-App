const whatsappLink = "https://wa.me/message/NCRK6QVPPOXUL1";

const courses = {
  web: [
    { name: "Frontend Development", online: 150000, offline: 130000, desc: "HTML, CSS, JavaScript, Responsive Design" },
    { name: "Backend Development", online: 170000, offline: 150000, desc: "Node.js, Databases, APIs" },
    { name: "Full Stack Development", online: 200000, offline: 250000, desc: "Frontend + Backend + DevOps basics" },
    { name: "No Code Development (Hosting Platforms)", online: 120000, offline: 150000, desc: "Build sites with no-code platforms" },
  ],
  design: [
    { name: "UX/UI Design", online: 120000, offline: 150000, desc: "User research, Figma, Prototyping" },
    { name: "Graphic Design (Smartphone)", online: 40000, offline: 50000, desc: "Design with mobile apps" },
    { name: "Graphic Design (Photoshop & Coreldraw)", online: 50000, offline: 70000, desc: "Desktop design tools" },
    { name: "Video Editing (Smartphone)", online: 50000, offline: 40000, desc: "Edit videos on phone" },
    { name: "Video Editing (Premier Pro)", online: 100000, offline: 150000, desc: "Professional editing tools" },
    { name: "Picture Editing", online: 40000, offline: 50000, desc: "Restore & edit photos" },
  ],
  data: [
    { name: "Data Analysis (Excel)", online: 80000, offline: 100000, desc: "Advanced Excel techniques" },
    { name: "Data Analysis (Python)", online: 100000, offline: 150000, desc: "Pandas, visualization, ML basics" },
  ],
  soft: [
    { name: "Facebook Ads Masterclass", online: 20000, offline: 30000, desc: "Ads strategy & setup" },
    { name: "YouTube Ads Masterclass", online: 20000, offline: 30000, desc: "Create converting ads" },
    { name: "TikTok Ads Masterclass", online: 20000, offline: 30000, desc: "Short video ad tactics" },
    { name: "AI Content Creation", online: 20000, offline: 30000, desc: "Use AI to create content" },
    { name: "Affiliate Marketing", online: 20000, offline: 30000, desc: "Monetize products & referrals" },
    { name: "Email Marketing", online: 150000, offline: 130000, desc: "Build and automate email campaigns that convert" },
    { name: "Simple Business Landing Page", online: 150000, offline: 130000, desc: "Design high-converting pages for brands and products" },
    { name: "International PayPal Account", online: 20000, offline: 30000, desc: "Set up Paypal for international payments" },
  ]
};

// DOM refs
const courseList = document.getElementById('courseList');
const tabs = document.querySelectorAll('.tab');
const searchInput = document.getElementById('search');
let currentCategory = 'web';
let currentMode = 'online';

// init
document.addEventListener('DOMContentLoaded', ()=>{
  renderCategory(currentCategory);
  // tab clicks
  tabs.forEach(t=> t.addEventListener('click', ()=>{
    tabs.forEach(x=> x.classList.remove('active'));
    t.classList.add('active');
    currentCategory = t.dataset.cat;
    renderCategory(currentCategory);
  }));
  // mode change
  document.querySelectorAll('input[name="mode"]').forEach(r=> r.addEventListener('change', (e)=>{
    currentMode = e.target.value;
    renderCategory(currentCategory);
  }));
  // search
  searchInput.addEventListener('input', ()=> renderCategory(currentCategory));
});

function renderCategory(cat){
  const q = searchInput.value.trim().toLowerCase();
  courseList.innerHTML = '';
  const list = courses[cat].filter(c => c.name.toLowerCase().includes(q) || (c.desc && c.desc.toLowerCase().includes(q)));
  if(list.length === 0){
    courseList.innerHTML = `<div class="course-card"><p class="small">No courses found — try another keyword.</p></div>`;
    return;
  }
  list.forEach(c => {
    const price = currentMode === 'online' ? c.online : c.offline;
    const card = document.createElement('article');
    card.className = 'course-card';
    card.innerHTML = `
      <h3>${c.name}</h3>
      <div class="meta small">${c.desc || ''}</div>
      <div class="price">Price (${currentMode}): ₦${price.toLocaleString()}</div>
      <div class="actions">
        <button class="enroll" data-name="${c.name}" data-price="${price}">Enroll via WhatsApp</button>
        <button class="details">View Details</button>
      </div>
    `;
    // enroll click
    card.querySelector('.enroll').addEventListener('click', (ev)=>{
      const name = ev.currentTarget.dataset.name;
      const price = ev.currentTarget.dataset.price;
      const msg = encodeURIComponent(`Hi Godsvine, I want to enroll for the *${name}* (${currentMode}) — Price: ₦${Number(price).toLocaleString()}. Please sign me up.`);
      const url = `${whatsappLink}?text=${msg}`;
      window.open(url, '_blank');
    });
    // details toggles a small alert/modal (simple)
    const detailsBtn = card.querySelector('.details');
    detailsBtn.addEventListener('click', ()=>{
      alert(`${c.name}\n\n${c.desc || 'Course details not available.'}\n\nOnline: ₦${c.online.toLocaleString()} | Offline: ₦${c.offline.toLocaleString()}`);
    });

    courseList.appendChild(card);
  });
}
