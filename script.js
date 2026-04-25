document.addEventListener('DOMContentLoaded', function() {
  const loginBtn = document.getElementById('login-btn'); 
  const navRight = document.querySelector('.nav-right'); 

  // 1. Sahifa yuklanganda kim kirganini tekshirish
  const role = localStorage.getItem('userRole');
  const name = localStorage.getItem('userName');

  if (role) {
    // "Войти" tugmasi o'rnida rolni ko'rsatish
    loginBtn.textContent = (role === 'admin') ? 'Админ' : (name || 'Юзер');
    loginBtn.style.color = '#e8001d'; 

    // CHIQISH TUGMASINI QO'SHISH (Agar hali yo'q bo'lsa)
    if (!document.getElementById('logout-btn-nav')) {
      const logoutBtn = document.createElement('button');
      logoutBtn.id = 'logout-btn-nav';
      logoutBtn.className = 'btn-logout-small';
      logoutBtn.textContent = 'Выйти';
      // MUHIM: Tugmaga funksiyani shu yerda bog'laymiz
      logoutBtn.onclick = function() {
        localStorage.clear(); // Hamma ma'lumotni o'chirish
        location.reload();    // Sahifani yangilash
      };
      navRight.appendChild(logoutBtn);
    }

    // Agar admin bo'lsa panelni chiqarish
    if (role === 'admin') {
      renderAdminPanel();
    }
  }

  // 2. Kirish funksiyasi (Login tugmasi bosilganda)
  window.doLogin = function() {
    const userInp = document.getElementById('input-login').value;
    const passInp = document.getElementById('input-password').value;
    
    // Hozirgi tanlangan rolni olish (Admin yoki User)
    const activeTab = document.querySelector('.role-tab.active');
    const roleType = activeTab ? activeTab.dataset.role : 'user';

    if (roleType === 'admin' && userInp === 'admin' && passInp === 'admin123') {
      localStorage.setItem('userRole', 'admin');
      location.reload();
    } else if (userInp !== '' && passInp !== '') {
      localStorage.setItem('userRole', 'user');
      localStorage.setItem('userName', userInp);
      location.reload();
    } else {
      alert("Xato: Login yoki parol noto'g'ri!");
    }
  };

  // 3. Admin Panelni yaratish
  function renderAdminPanel() {
    if (document.getElementById('admin-section')) return;
    const adminSection = document.createElement('section');
    adminSection.id = 'admin-section';
    adminSection.className = 'admin-panel-ui';
    adminSection.innerHTML = `
      <div class="admin-wrap">
        <h3>Добавить фильм/сериал</h3>
        <div class="admin-form">
          <div class="admin-row">
            <input type="text" id="m-title" placeholder="Название">
            <input type="text" id="m-year" placeholder="Год">
            <input type="text" id="m-age" placeholder="Возраст (18+)">
            <input type="text" id="m-genre" placeholder="Жанр">
          </div>
          <div class="admin-row">
            <textarea id="m-desc" placeholder="Краткое описание (суть)"></textarea>
            <input type="text" id="m-img" placeholder="URL картинки">
            <select id="m-type">
              <option value="movie">Фильм</option>
              <option value="series">Сериал</option>
            </select>
            <button onclick="saveCard()" class="btn-create">Создать</button>
          </div>
        </div>
      </div>
    `;
    document.querySelector('nav').after(adminSection);
  }

  // 4. Yangi kartochkani saqlash
  window.saveCard = function() {
    const title = document.getElementById('m-title').value;
    const img = document.getElementById('m-img').value;
    if (!title || !img) return alert("Nomini va rasm linkini kiriting!");

    const newContent = {
      title,
      year: document.getElementById('m-year').value,
      age: document.getElementById('m-age').value,
      genre: document.getElementById('m-genre').value,
      desc: document.getElementById('m-desc').value,
      img,
      type: document.getElementById('m-type').value
    };

    let db = JSON.parse(localStorage.getItem('my_db')) || [];
    db.push(newContent);
    localStorage.setItem('my_db', JSON.stringify(db));
    location.reload();
  };

  // 5. Kartochkalarni ekranga chiqarish
  (function displayItems() {
    const db = JSON.parse(localStorage.getItem('my_db')) || [];
    const movieTrack = document.getElementById('movies-track');
    const seriesTrack = document.getElementById('series-track');

    db.forEach(item => {
      const html = `
        <div class="film-card">
          <div class="poster"><img src="${item.img}"></div>
          <div class="film-title">${item.title}</div>
          <div class="film-meta">${item.year} · ${item.genre} · ${item.age}</div>
        </div>`;
      if (item.type === 'movie' && movieTrack) movieTrack.innerHTML += html;
      else if (seriesTrack) seriesTrack.innerHTML += html;
    });
  })();
});

document.addEventListener('DOMContentLoaded', function() {

  // 1. ELEMENTS
  const overlay      = document.getElementById('modal-overlay');
  const loginBtn     = document.getElementById('login-btn');
  const modalClose   = document.getElementById('modal-close');
  
  const viewLogin    = document.getElementById('view-login');
  const viewRegister = document.getElementById('view-register');
  const viewLogged   = document.getElementById('view-logged');

  const goRegister   = document.getElementById('go-register');
  const goLogin      = document.getElementById('go-login');

  // 2. MODAL OCHISH/YOPISH
  function openModal() {
    overlay.style.display = 'flex';
    // Har doim login oynasidan boshlash
    showView('login');
  }

  function closeModal() {
    overlay.style.display = 'none';
  }

  function showView(viewName) {
    viewLogin.style.display    = 'none';
    viewRegister.style.display = 'none';
    viewLogged.style.display   = 'none';

    if (viewName === 'login')    viewLogin.style.display = 'block';
    if (viewName === 'register') viewRegister.style.display = 'block';
    if (viewName === 'logged')   viewLogged.style.display = 'block';
  }

  // 3. EVENTS
  if (loginBtn) {
    loginBtn.addEventListener('click', openModal);
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  // Fonni bossa yopilish
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  // O'tishlar (Switching)
  if (goRegister) {
    goRegister.addEventListener('click', (e) => {
      e.preventDefault();
      showView('register');
    });
  }

  if (goLogin) {
    goLogin.addEventListener('click', (e) => {
      e.preventDefault();
      showView('login');
    });
  }

  // 4. THEME TOGGLE
  const checkbox = document.getElementById('theme-checkbox');
  if (checkbox) {
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) {
        document.documentElement.setAttribute('data-theme', 'light');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
    });
  }
});