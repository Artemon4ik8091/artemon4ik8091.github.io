/**
 * UBTG Userbot - Интерактивный функционал обучающего сайта для новичков & Облачного Хостинга
 * Включает полную витрину топовых модулей (Nekospy, Gemini AI, TicTacToe, AFK, ChatManager, AutoFarm, Compliments и др.)
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileDrawer();
  initCommandsList();
  initSearchAndFilter();
  initSimulator();
  initFaqAccordion();
  initCopyButtons();
  initScrollSpy();
  initCardReveal();
  initMouseGlow();
  initModulePreviewModal();
});

/* ==========================================================================
   1. Мобильное меню-шторка (Mobile Drawer)
   ========================================================================== */
function initMobileDrawer() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const closeBtn = document.getElementById('drawerCloseBtn');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    drawer.classList.add('active');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('active');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (menuBtn) menuBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* ==========================================================================
   2. Расширенная база данных команд юзербота (Справочник + Топ модули)
   ========================================================================== */
const COMMANDS_DATA = [
  // --- ТОП МОДУЛИ (KILLER FEATURES, УСТАНОВКА ЧЕРЕЗ .GHINSTALL) ---
  {
    name: ".onetime",
    aliases: [".pmspy", ".onetimedump"],
    category: "top",
    categoryName: "🔥 Топ фича",
    badgeClass: "badge-top",
    desc: "Шпионский модуль Nekospy: перехватывает и сохраняет сгорающие фото/видео (TTL) в Избранное и отслеживает удаленные сообщения в ЛС! (Установка: .ghinstall nekospy)",
    usage: ".onetime (вкл/выкл) | Установка: .ghinstall nekospy",
    example: ".onetime",
    module: "nekospy"
  },
  {
    name: ".gemini",
    aliases: [".ai", ".gemini_model", ".gemini_models", ".gemini_setup"],
    category: "top",
    categoryName: "🧠 Gemini AI",
    badgeClass: "badge-ai",
    desc: "Флагманский искусственный интеллект Google Gemini: ответы на любые вопросы (.ai), анализ фото по реплаю (решение задач, перевод, код), память диалога и прокси. (Установка: .ghinstall gemini)",
    usage: ".gemini <текст> | .ai <текст> | (реплай на фото) | Установка: .ghinstall gemini",
    example: ".gemini Объясни устройство нейросетей простыми словами",
    module: "gemini"
  },
  {
    name: ".gemini_rules",
    aliases: [".gemini_key", ".gemini_temp", ".gemini_history", ".gemini_clear"],
    category: "top",
    categoryName: "🧠 Gemini AI",
    badgeClass: "badge-config",
    desc: "Кастомизация поведения Gemini AI: системный промпт (.gemini_rules <роль> или реплаем), API-ключ (.gemini_key), переключение моделей (.gemini_model) и очистка истории диалога (.gemini_clear).",
    usage: ".gemini_rules <промпт> | .gemini_rules clear",
    example: ".gemini_rules Ты опытный Python разработчик, отвечай кратко",
    module: "gemini"
  },
  {
    name: ".ynow",
    aliases: [".now", ".ymusic"],
    category: "music",
    categoryName: "🎵 Яндекс.Музыка",
    badgeClass: "badge-music",
    desc: "Флагманский модуль Яндекс.Музыки: генерирует стильный широкоформатный фото-баннер с обложкой трека, названием, исполнителем, устройством воспроизведения, громкостью и прогресс-баром. (Установка: .ghinstall yamusic)",
    usage: ".ynow | Установка: .ghinstall yamusic",
    example: ".ynow",
    module: "yamusic"
  },
  {
    name: ".ybio",
    aliases: [".autobio"],
    category: "music",
    categoryName: "🎵 Яндекс.Музыка",
    badgeClass: "badge-music",
    desc: "Фоновая синхронизация «О себе» (Bio) в Telegram: фоновый цикл каждые 30 секунд автоматически обновляет ваш статус строкой с текущим играющим треком в реальном времени! (Установка: .ghinstall yamusic)",
    usage: ".ybio (вкл/выкл) | Установка: .ghinstall yamusic",
    example: ".ybio",
    module: "yamusic"
  },
  {
    name: ".ynowt",
    aliases: [],
    category: "music",
    categoryName: "🎵 Яндекс.Музыка",
    badgeClass: "badge-music",
    desc: "Мгновенная загрузка MP3: скачивает играющий трек в высоком качестве и отправляет аудиофайлом прямо в чат Telegram со всеми тегами и обложкой. (Установка: .ghinstall yamusic)",
    usage: ".ynowt | Установка: .ghinstall yamusic",
    example: ".ynowt",
    module: "yamusic"
  },
  {
    name: ".ylike",
    aliases: [".yunlike"],
    category: "music",
    categoryName: "🎵 Яндекс.Музыка",
    badgeClass: "badge-music",
    desc: "Быстрый лайк или дизлайк: мгновенно добавляет (.ylike) или убирает (.yunlike) играющий трек в вашу коллекцию «Мне нравится» в Яндекс.Музыке. (Установка: .ghinstall yamusic)",
    usage: ".ylike | .yunlike | Установка: .ghinstall yamusic",
    example: ".ylike",
    module: "yamusic"
  },
  {
    name: ".yset",
    aliases: [".yguide"],
    category: "music",
    categoryName: "🎵 Настройка",
    badgeClass: "badge-config",
    desc: "Авторизация модуля: сохраняет ваш токен Яндекс.Музыки (.yset <токен>). Чтобы узнать, как легко получить токен за 1 минуту, используйте встроенный гайд: .yguide. (Установка: .ghinstall yamusic)",
    usage: ".yset <токен> | .yguide",
    example: ".yguide",
    module: "yamusic"
  },
  {
    name: ".ttt",
    aliases: [".tictactoe"],
    category: "top",
    categoryName: "🎮 Игры & Инлайн",
    badgeClass: "badge-top",
    desc: "Интерактивная игра в Крестики-Нолики прямо в чате на кликабельных кнопках! Дуэли PvP с другом или против ИИ-бота. (Установка: .ghinstall tictactoe)",
    usage: ".ttt | Установка: .ghinstall tictactoe",
    example: ".ttt",
    module: "tictactoe"
  },
  {
    name: ".afk",
    aliases: [".afkhere", ".unafk"],
    category: "top",
    categoryName: "💤 Автоматизация",
    badgeClass: "badge-top",
    desc: "Умный автоответчик с защитой от флуда и авто-снятием, как только вы начнете писать любое сообщение. (Установка: .ghinstall afk)",
    usage: ".afk [причина] | Установка: .ghinstall afk",
    example: ".afk Отошел выпить кофе",
    module: "afk"
  },
  {
    name: ".mute",
    aliases: [".unmute", ".ban", ".kick", ".warn"],
    category: "moderation",
    categoryName: "🛡️ Модерация",
    badgeClass: "badge-mod",
    desc: "Продвинутый Chat Manager: временные муты (.mute 30m спам), баны, кики, система варнов 3/3 (.warn) и очистка (.purge). (Установка: .ghinstall chat_manager)",
    usage: ".mute [время] [причина] | Установка: .ghinstall chat_manager",
    example: ".mute 30m Спам в чате",
    module: "chat_manager"
  },
  {
    name: ".dmute",
    aliases: [".dunmute", ".dmutelist"],
    category: "moderation",
    categoryName: "🛡️ Модерация",
    badgeClass: "badge-mod",
    desc: "Delete Mute — режим стирания: фоновый перехватчик мгновенно и бесшумно удаляет любые новые сообщения от токсичных пользователей в чате. (Установка: .ghinstall dmute)",
    usage: ".dmute (реплаем) | Установка: .ghinstall dmute",
    example: ".dmute",
    module: "dmute"
  },
  {
    name: ".purge",
    aliases: [".del"],
    category: "moderation",
    categoryName: "🛡️ Модерация",
    badgeClass: "badge-mod",
    desc: "Массовая очистка чата: мгновенно удаляет пачку сообщений числом (.purge 50) или диапазон от реплая. (Входит в модуль chat_manager)",
    usage: ".purge [число]",
    example: ".purge 25",
    module: "chat_manager"
  },
  {
    name: ".tagall",
    aliases: [],
    category: "top",
    categoryName: "📣 Оповещения",
    badgeClass: "badge-top",
    desc: "Отмечает всех участников чата невидимыми символами порциями по 5 человек с кнопкой «🚫 Отмена» и защитой от спамбана. (Установка: .ghinstall tagall)",
    usage: ".tagall [текст] | Установка: .ghinstall tagall",
    example: ".tagall Общий сбор в голосовом!",
    module: "tagall"
  },
  {
    name: ".farm",
    aliases: [".farm on", ".farm off", ".farm now"],
    category: "top",
    categoryName: "🌾 Автофарм",
    badgeClass: "badge-top",
    desc: "Фоновый автофарм 24/7: автоматически шлет команды и сообщения в игровые чаты и боты с заданным интервалом (~4 часа). (Установка: .ghinstall auto_farm)",
    usage: ".farm [on/off/now] | Установка: .ghinstall auto_farm",
    example: ".farm on",
    module: "auto_farm"
  },
  {
    name: ".cgirl",
    aliases: [".cboy", ".compliment"],
    category: "fun",
    categoryName: "✨ Фан & Романтика",
    badgeClass: "badge-fun",
    desc: "Генератор лучших персонализированных комплиментов (120+ вариаций) для девушек (.cgirl) и парней (.cboy). (Установка: .ghinstall compliments)",
    usage: ".cgirl [имя] | Установка: .ghinstall compliments",
    example: ".cgirl Алина",
    module: "compliments"
  },
  {
    name: ".ily",
    aliases: [".ilyi", ".cg"],
    category: "fun",
    categoryName: "✨ Фан & Романтика",
    badgeClass: "badge-fun",
    desc: "Знаменитая TikTok-анимация переливающихся сердец LoveMagic и серия из 70 анимированных признаний в любви. (Установка: .ghinstall ily)",
    usage: ".ily [текст] | Установка: .ghinstall ily",
    example: ".ily Ты лучшая!",
    module: "ily"
  },
  {
    name: ".uwu",
    aliases: [],
    category: "fun",
    categoryName: "✨ Фан & Романтика",
    badgeClass: "badge-fun",
    desc: "UwU Mode: превращает все ваши исходящие сообщения в милые реплики с заиканием, каомодзи и эмодзи на лету! (Установка: .ghinstall uwu_mode)",
    usage: ".uwu (вкл/выкл) | Установка: .ghinstall uwu_mode",
    example: ".uwu",
    module: "uwu_mode"
  },
  {
    name: ".tguy",
    aliases: [],
    category: "fun",
    categoryName: "✨ Фан & Романтика",
    badgeClass: "badge-fun",
    desc: "Анимация забавного уборщика TrashGuy, который выбрасывает указанный текст или сообщение в мусорный бак. (Установка: .ghinstall trashguy)",
    usage: ".tguy <текст> | Установка: .ghinstall trashguy",
    example: ".tguy проблемы",
    module: "trashguy"
  },
  {
    name: ".spam",
    aliases: [".stopspam"],
    category: "fun",
    categoryName: "⚡ Скорость",
    badgeClass: "badge-fun",
    desc: "Контролируемый спамер сообщениями с паузой безопасности 0.3с и возможностью моментальной остановки через .stopspam. (Установка: .ghinstall spam)",
    usage: ".spam <количество> <текст> | Установка: .ghinstall spam",
    example: ".spam 10 Просыпайся!",
    module: "spam"
  },
  {
    name: ".type",
    aliases: [],
    category: "fun",
    categoryName: "✨ Анимации",
    badgeClass: "badge-fun",
    desc: "Печатает текст с эффектом печатной машинки и мигающего курсора на лету. (Установка: .ghinstall type)",
    usage: ".type <текст> | Установка: .ghinstall type",
    example: ".type Загрузка ядра завершена",
    module: "type"
  },

  // --- БАЗОВЫЕ КОМАНДЫ ЯДРА ---
  {
    name: ".ping",
    aliases: [],
    category: "main",
    categoryName: "Базовые",
    badgeClass: "badge-main",
    desc: "Проверяет работоспособность и скорость отклика юзербота до серверов Telegram.",
    usage: ".ping",
    example: ".ping"
  },
  {
    name: ".help",
    aliases: [".help <имя>"],
    category: "main",
    categoryName: "Базовые",
    badgeClass: "badge-main",
    desc: "Выводит список всех установленных модулей. Если указать имя (например, .help Info) — покажет подробное описание и список команд модуля.",
    usage: ".help [модуль]",
    example: ".help Info"
  },
  {
    name: ".info",
    aliases: [],
    category: "main",
    categoryName: "Базовые",
    badgeClass: "badge-main",
    desc: "Показывает стильную карточку о системе: нагрузку процессора, оперативную память, версию и статус бота. Можно настроить свою картинку и текст!",
    usage: ".info",
    example: ".info"
  },
  {
    name: ".ghsearch",
    aliases: [".ghs", ".repo"],
    category: "modules",
    categoryName: "Модули и магазин",
    badgeClass: "badge-modules",
    desc: "Открывает интерактивный каталог модулей из репозитория со скриншотами, описаниями и инлайн-кнопками установки прямо в чате!",
    usage: ".ghsearch <запрос>",
    example: ".ghsearch погода"
  },
  {
    name: ".ghinstall",
    aliases: [".ghi"],
    category: "modules",
    categoryName: "Модули и магазин",
    badgeClass: "badge-modules",
    desc: "Быстрая установка модуля из официального репозитория по названию. Автоматически скачивает нужные библиотеки, поддерживает флаги -b (PEP 668) и -p (прокси).",
    usage: ".ghinstall <имя_модуля> [-b] [-p]",
    example: ".ghinstall gemini -p"
  },
  {
    name: ".install",
    aliases: [".in"],
    category: "modules",
    categoryName: "Модули и магазин",
    badgeClass: "badge-modules",
    desc: "Установка модуля из прикрепленного .py файла в ответе на сообщение. Автоматически находит зависимости и запрашивает права на прокси.",
    usage: ".install [-b] [-p] (в ответ на файл)",
    example: ".install -b"
  },
  {
    name: ".uninstall",
    aliases: [".un"],
    category: "modules",
    categoryName: "Модули и магазин",
    badgeClass: "badge-modules",
    desc: "Безопасное удаление стороннего модуля из папки modules/. Системные модули надежно защищены от удаления.",
    usage: ".uninstall <имя_модуля>",
    example: ".uninstall spam"
  },
  {
    name: ".proxy",
    aliases: [".proxymods", ".modproxy"],
    category: "system",
    categoryName: "Система & Сеть",
    badgeClass: "badge-system",
    desc: "Интерактивное меню управления сетевыми прокси: переключение маршрутов для модулей, проверка пинга и добавление независимых серверов.",
    usage: ".proxy",
    example: ".proxy"
  },
  {
    name: ".proxy ping",
    aliases: [],
    category: "system",
    categoryName: "Система & Сеть",
    badgeClass: "badge-system",
    desc: "Проверяет задержку подключения (пинг в мс) и внешний IP-адрес для системного или указанного прокси.",
    usage: ".proxy ping [алиас | url]",
    example: ".proxy ping"
  },
  {
    name: ".proxy route",
    aliases: [".proxy on", ".proxy off"],
    category: "system",
    categoryName: "Система & Сеть",
    badgeClass: "badge-system",
    desc: "Назначает маршрут для модуля: core (прокси ядра), off (прямое соединение без прокси) или алиас пользовательского сервера.",
    usage: ".proxy route <модуль> <core | off | алиас>",
    example: ".proxy route gemini core"
  },
  {
    name: ".cfg list",
    aliases: [],
    category: "config",
    categoryName: "Конфигурация",
    badgeClass: "badge-config",
    desc: "Показывает список всех настроек и параметров всех модулей, сохраненных в конфигурации.",
    usage: ".cfg list",
    example: ".cfg list"
  },
  {
    name: ".cfg set",
    aliases: [],
    category: "config",
    categoryName: "Конфигурация",
    badgeClass: "badge-config",
    desc: "Изменяет значение настройки. Сам определяет числа, строки и переключатели (true/false) и применяет их налету.",
    usage: ".cfg set <модуль> <параметр> <значение>",
    example: ".cfg set module_info media_path https://i.imgur.com/example.jpg"
  },
  {
    name: ".update",
    aliases: [".update now"],
    category: "system",
    categoryName: "Система",
    badgeClass: "badge-system",
    desc: "Проверяет наличие обновлений для ядра юзербота или сразу обновляет его (.update now).",
    usage: ".update [now]",
    example: ".update now"
  }
];

/* ==========================================================================
   3. Отрисовка списка команд
   ========================================================================== */
function initCommandsList() {
  renderCommands(COMMANDS_DATA);
}

function renderCommands(commands) {
  const container = document.getElementById('commandsGrid');
  if (!container) return;

  if (commands.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
        <div style="font-size: 2.5rem; margin-bottom: 12px;">🔍</div>
        <h3>Ничего не найдено</h3>
        <p>Попробуйте изменить поисковый запрос или сбросить фильтр категорий.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = commands.map(cmd => `
    <div class="cmd-card" data-category="${cmd.category}" ${cmd.module ? `data-module="${cmd.module}" style="cursor: pointer;"` : ''}>
      <div class="cmd-header">
        <div class="cmd-title-group">
          <span class="cmd-name">${cmd.name}</span>
          <span class="cmd-badge ${cmd.badgeClass}">${cmd.categoryName}</span>
          ${cmd.module ? `<button class="cmd-demo-tag" data-open-module="${cmd.module}" title="Посмотреть живое демо работы модуля">▶ Демо</button>` : ''}
        </div>
        <button class="copy-cmd-btn" data-copy="${cmd.example}" title="Скопировать пример команды">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
          </svg>
        </button>
      </div>
      <p class="cmd-desc">${cmd.desc}</p>
      ${cmd.aliases && cmd.aliases.length > 0 ? `<div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 8px;">Алиасы: <code>${cmd.aliases.join(', ')}</code></div>` : ''}
      <div class="cmd-usage">
        Использование: <span>${cmd.usage}</span>
      </div>
    </div>
  `).join('');

  // Привязываем клик по карточке команды (если есть модуль)
  container.querySelectorAll('.cmd-card').forEach(card => {
    const mod = card.getAttribute('data-module');
    if (mod) {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.copy-cmd-btn')) return;
        if (typeof openModuleModal === 'function') {
          openModuleModal(mod);
        }
      });
    }
  });

  // Привязываем клики по кнопкам демо
  container.querySelectorAll('.cmd-demo-tag').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const mod = btn.getAttribute('data-open-module');
      if (mod && typeof openModuleModal === 'function') {
        openModuleModal(mod);
      }
    });
  });

  // Привязываем события копирования к новым кнопкам
  container.querySelectorAll('.copy-cmd-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const text = btn.getAttribute('data-copy');
      copyToClipboard(text);
    });
  });

  // Применяем динамическое свечение курсора мыши для карточек команд
  initMouseGlow();
}

/* ==========================================================================
   4. Поиск и фильтрация команд
   ========================================================================== */
function initSearchAndFilter() {
  const searchInput = document.getElementById('cmdSearchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  const filterBtns = document.querySelectorAll('.filter-btn');

  let currentCategory = 'all';
  let currentQuery = '';

  function applyFilters() {
    const filtered = COMMANDS_DATA.filter(cmd => {
      const matchCategory = currentCategory === 'all' || 
        cmd.category === currentCategory ||
        (currentCategory === 'top' && (cmd.category === 'top' || cmd.category === 'music')) ||
        (currentCategory === 'music' && (cmd.category === 'music' || cmd.module === 'yamusic'));
      const q = currentQuery.toLowerCase();
      const matchQuery = !q || 
        cmd.name.toLowerCase().includes(q) ||
        cmd.desc.toLowerCase().includes(q) ||
        cmd.usage.toLowerCase().includes(q) ||
        (cmd.aliases && cmd.aliases.some(a => a.toLowerCase().includes(q)));

      return matchCategory && matchQuery;
    });

    renderCommands(filtered);
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentQuery = e.target.value.trim();
      if (clearBtn) {
        clearBtn.style.display = currentQuery ? 'block' : 'none';
      }
      applyFilters();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      currentQuery = '';
      clearBtn.style.display = 'none';
      applyFilters();
      searchInput.focus();
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-filter');
      applyFilters();
    });
  });
}

/* ==========================================================================
   5. Интерактивный Telegram Чат-Симулятор с новыми фичами
   ========================================================================== */
function initSimulator() {
  const chatBody = document.getElementById('tgChatBody');
  const inputForm = document.getElementById('tgInputForm');
  const inputField = document.getElementById('tgInput');
  const chips = document.querySelectorAll('.chip-btn');
  const demoTime = document.getElementById('demoTime');

  if (demoTime) {
    const now = new Date();
    demoTime.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const cmd = chip.getAttribute('data-cmd');
      executeSimulatedCommand(cmd);
    });
  });

  if (inputForm) {
    inputForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = inputField.value.trim();
      if (!text) return;
      inputField.value = '';
      executeSimulatedCommand(text);
    });
  }

  function executeSimulatedCommand(text) {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    const msgEl = document.createElement('div');
    msgEl.className = 'tg-msg msg-out';
    msgEl.innerHTML = `
      <div class="msg-bubble">
        <div class="msg-text">${escapeHtml(text)}</div>
        <div class="msg-meta">
          <span class="msg-time">${timeStr}</span>
          <span class="msg-status">✓✓</span>
        </div>
      </div>
    `;

    chatBody.appendChild(msgEl);
    chatBody.scrollTop = chatBody.scrollHeight;

    if (text.startsWith('.')) {
      setTimeout(() => {
        respondToSimulatedCommand(msgEl, text, timeStr);
      }, 350);
    } else {
      setTimeout(() => {
        const hintEl = document.createElement('div');
        hintEl.className = 'tg-msg msg-out';
        hintEl.innerHTML = `
          <div class="msg-bubble" style="background: #1c2b38;">
            <div class="msg-text">💡 <em>Подсказка: команды юзербота начинаются с точки, например <code>.onetime</code>, <code>.ttt</code>, <code>.afk</code> или <code>.cgirl</code></em></div>
            <div class="msg-meta">
              <span class="msg-time">${timeStr}</span>
              <span class="msg-status">✓✓</span>
            </div>
          </div>
        `;
        chatBody.appendChild(hintEl);
        chatBody.scrollTop = chatBody.scrollHeight;
      }, 400);
    }
  }

  function respondToSimulatedCommand(msgEl, rawCmd, timeStr) {
    const bubble = msgEl.querySelector('.msg-bubble');
    const textEl = bubble.querySelector('.msg-text');
    const cmd = rawCmd.trim().toLowerCase();

    // 1. NEKOSPY
    if (cmd === '.onetime' || cmd === '.pmspy') {
      textEl.innerHTML = `
        🔥 <b>Перехват одноразовых медиа:</b> <span style="color:#4ade80;">ВКЛЮЧЕН ✅</span><br>
        🕵️‍♂️ <b>Шпион за сообщениями в ЛС:</b> <span style="color:#4ade80;">ВКЛЮЧЕН ✅</span><br><br>
        ℹ️ <i>Все сгорающие фото/видео и удаленные собеседником сообщения автоматически сохраняются в Избранное!</i>
      `;
    }
    // 2. GEMINI AI
    else if (cmd.startsWith('.gemini') || cmd.startsWith('.ai')) {
      const query = rawCmd.replace(/^\.(gemini|ai)\s*/i, '').trim();
      const question = query || "Расскажи интересный факт о космосе";
      let answer = "";
      
      if (question.toLowerCase().includes("факт") || question.toLowerCase().includes("космос")) {
        answer = "🌌 <b>Космический факт:</b> Один день на Венере длится дольше, чем целый венерианский год! Планета совершает один оборот вокруг своей оси за 243 земных дня, а вокруг Солнца обращается за 225 дней.";
      } else if (question.toLowerCase().includes("код") || question.toLowerCase().includes("python")) {
        answer = "💻 <b>Код на Python:</b><br><pre><code>async def ask_gemini(prompt):\n    # Прямой запрос к Google Gemini AI\n    return await gemini.generate_content(prompt)\nprint('Готово! 🚀')</code></pre>";
      } else {
        answer = `✨ Я успешно обработал твой запрос <i>«${escapeHtml(question)}»</i> через модель <b>gemini-2.5-flash</b>!<br><br>Я умею анализировать фото по реплаю (решать уравнения, объяснять мемы, переводить текст), поддерживать связную нить диалога с памятью контекста и работать по твоим правилам <code>.gemini_rules</code>.`;
      }

      textEl.innerHTML = `
        🧠 <b>Google Gemini AI</b> <i>(gemini-2.5-flash)</i>:<br><br>
        ${answer}<br><br>
        <div class="tg-inline-keyboard">
          <div class="tg-btn-row">
            <button class="tg-inline-btn" style="font-size:0.75rem;">⚡ gemini-2.5-flash</button>
            <button class="tg-inline-btn" style="font-size:0.75rem;">🧠 Память: Вкл</button>
          </div>
          <div class="tg-btn-row">
            <button class="tg-inline-btn" style="font-size:0.75rem;">🎭 Правила: <code>.gemini_rules</code></button>
          </div>
        </div>
      `;
    }
    else if (cmd.startsWith('.gemini_rules')) {
      const rules = rawCmd.replace(/^\.gemini_rules\s*/i, '').trim();
      if (!rules || rules.toLowerCase() === 'clear') {
        textEl.innerHTML = `
          🎭 <b>Системные правила Gemini сброшены!</b><br>
          Теперь модель отвечает в стандартном режиме ассистента.
        `;
      } else {
        textEl.innerHTML = `
          🎭 <b>Установлены новые правила для Gemini AI:</b><br>
          <i>«${escapeHtml(rules)}»</i><br><br>
          ✅ <i>Теперь нейросеть будет строго отыгрывать эту роль во всех ответах!</i>
        `;
      }
    }
    // 3. YANDEX MUSIC
    else if (cmd === '.ynow' || cmd === '.now' || cmd === '.ymusic') {
      textEl.innerHTML = `
        <div style="margin-bottom: 8px;">
          <img src="yamusic_banner.jpg" alt="YaMusic Banner" style="width:100%; max-height:160px; object-fit:cover; border-radius:8px; border:1px solid rgba(250,204,21,0.35);" />
        </div>
        🎧 <b>Linkin Park — Figure.09</b><br><br>
        ⌨️ <b>Играет на устройстве:</b> <code>MacBook Pro</code> (🔊 75%)<br>
        🗂 <b>Играет из:</b> плейлиста Избранное<br><br>
        🎵 <a href="https://music.yandex.ru" target="_blank" style="color:#facc15; font-weight:600;">Яндекс.Музыка</a> | <a href="#" style="color:#38bdf8;">song.link</a>
      `;
    }
    else if (cmd === '.ybio') {
      textEl.innerHTML = `
        🎵 <b>Автобио Яндекс.Музыки:</b> <span style="color:#4ade80;">ВКЛЮЧЕНО ✅</span><br>
        🎧 <b>Текущий статус в «О себе»:</b> <i>Linkin Park — Figure.09</i><br><br>
        🔄 <i>Фоновый цикл автоматически обновляет био каждые 30 секунд.</i>
      `;
    }
    else if (cmd === '.ynowt') {
      textEl.innerHTML = `
        🎧 <b>Linkin Park — Figure.09</b><br><br>
        <div class="tg-audio-card" style="margin: 6px 0;">
          <div class="tg-audio-btn">▶</div>
          <div class="tg-audio-meta">
            <div class="tg-audio-title">Figure.09.mp3</div>
            <div class="tg-audio-sub">Linkin Park • 3:17 • 7.6 MB</div>
          </div>
        </div>
        ✅ <i>Аудиофайл трека успешно скачан и отправлен в чат!</i>
      `;
    }
    else if (cmd === '.ylike') {
      textEl.innerHTML = `
        ❤️ <b>Лайкнул:</b> Linkin Park — Figure.09<br>
        <i>Трек добавлен в вашу коллекцию «Мне нравится» в Яндекс.Музыке!</i>
      `;
    }
    else if (cmd === '.yunlike') {
      textEl.innerHTML = `
        💔 <b>Убрал лайк:</b> Linkin Park — Figure.09<br>
        <i>Трек удален из вашей коллекции «Мне нравится».</i>
      `;
    }
    else if (cmd === '.yguide') {
      textEl.innerHTML = `
        📜 <b>Гайд по получению токена Яндекс.Музыки:</b><br>
        <a href="https://yandex-music.readthedocs.io/en/main/token.html" target="_blank" style="color:#facc15;">https://yandex-music.readthedocs.io/en/main/token.html</a><br><br>
        Когда получишь токен — сохрани его командой:<br>
        <code>.yset &lt;токен&gt;</code>
      `;
    }
    else if (cmd.startsWith('.yset')) {
      textEl.innerHTML = `
        ✅ <b>Токен Яндекс.Музыки успешно сохранён и проверен!</b><br>
        Теперь вам доступны команды: <code>.ynow</code> (баннер), <code>.ybio</code> (автобио), <code>.ynowt</code> (скачивание) и <code>.ylike</code>.
      `;
    }
    // 4. TICTACTOE
    else if (cmd === '.ttt' || cmd === '.tictactoe') {
      textEl.innerHTML = `
        🎮 <b>Крестики-Нолики</b><br>
        ❌ <b>Ты</b> 🆚 ⭕ <b>🤖 ИИ-Бот</b><br><br>
        👉 Сейчас твой ход: ❌
        <div class="tg-inline-keyboard">
          <div class="tg-btn-row">
            <button class="tg-inline-btn sim-ttt">❌</button>
            <button class="tg-inline-btn sim-ttt">⬜</button>
            <button class="tg-inline-btn sim-ttt">⭕</button>
          </div>
          <div class="tg-btn-row">
            <button class="tg-inline-btn sim-ttt">⬜</button>
            <button class="tg-inline-btn sim-ttt">❌</button>
            <button class="tg-inline-btn sim-ttt">⬜</button>
          </div>
          <div class="tg-btn-row">
            <button class="tg-inline-btn sim-ttt">⭕</button>
            <button class="tg-inline-btn sim-ttt">⬜</button>
            <button class="tg-inline-btn sim-ttt">⬜</button>
          </div>
        </div>
      `;
    }
    // 3. AFK
    else if (cmd.startsWith('.afk')) {
      const reason = rawCmd.substring(4).trim() || "Отдыхаю от интернета.";
      textEl.innerHTML = `
        💤 <b>Я ушел в AFK.</b><br>
        💬 Причина: <i>${escapeHtml(reason)}</i><br><br>
        ✨ <i>Автоответчик включен. AFK автоматически снимется, как только вы отправите любое сообщение!</i>
      `;
    }
    // 4. COMPLIMENTS
    else if (cmd.startsWith('.cgirl') || cmd.startsWith('.compliment')) {
      textEl.innerHTML = `
        ✨ <b>Алина</b>, твоя улыбка способна осветить даже самый пасмурный день! В тебе удивительным образом сочетаются нежность и невероятная внутренняя сила. 🌸
      `;
    }
    // 5. TAGALL
    else if (cmd.startsWith('.tagall')) {
      textEl.innerHTML = `
        🧚‍♀️ <b>Отмечаю участников чата...</b><br>
        📣 <i>Общий сбор в голосовом канале!</i>
        <div class="tg-inline-keyboard">
          <div class="tg-btn-row">
            <button class="tg-inline-btn" style="color:#ef4444;">🚫 Отмена</button>
          </div>
        </div>
      `;
    }
    // 6. AUTOFARM
    else if (cmd.startsWith('.farm')) {
      textEl.innerHTML = `
        🌾 <b>Статус автофарма:</b> <span style="color:#4ade80;">ВКЛЮЧЕН ✅</span><br>
        🎯 <b>Целевой чат:</b> <code>@game_bot</code><br>
        💬 <b>Команда:</b> <code>Фарма</code><br>
        ⏳ <b>Интервал:</b> <code>14400 сек (~4 часа)</code><br>
        🤖 <i>Бот автоматически собирает награды по расписанию!</i>
      `;
    }
    // 7. UWU
    else if (cmd === '.uwu') {
      textEl.innerHTML = `
        🎀 <b>UwU Mode:</b> <span style="color:#f472b6;">ВКЛЮЧЕН 🌸</span><br>
        т-т-теперь все твои с-сообщения будут о-очень милыми! (⁄ ⁄•⁄ω⁄•⁄ ⁄) *улыбается* 💕
      `;
    }
    // 8. TRASHGUY
    else if (cmd.startsWith('.tguy')) {
      textEl.innerHTML = `
        🗑️ ( > ^_^) > 🗑️ <b>[Проблемы]</b><br>
        <i>Уборщик успешно выкинул всё ненужное в мусорку!</i>
      `;
    }
    // 9. PING
    else if (cmd === '.ping') {
      const pingTime = Math.floor(Math.random() * 15) + 18;
      const tgApiTime = Math.floor(Math.random() * 25) + 30;
      textEl.innerHTML = `
        🏓 <b>Pong!</b><br>
        ⚡ Задержка отклика: <code>${pingTime}ms</code><br>
        🌐 Telegram API: <code>${tgApiTime}ms</code><br>
        ☁️ <b>Хост:</b> <span style="color:#38bdf8;">@aswer_ubtg_host_bot (24/7)</span>
      `;
    }
    // 10. HELP
    else if (cmd === '.help') {
      textEl.innerHTML = `
        <b>🤖 Список установленных модулей:</b><br><br>
        • 🔥 <b>Nekospy</b> (<code>.onetime</code>, <code>.pmspy</code>)<br>
        • 🧠 <b>Google Gemini AI</b> (<code>.gemini</code>, <code>.ai</code>, <code>.gemini_rules</code>)<br>
        • 🎵 <b>Яндекс.Музыка</b> (<code>.ynow</code>, <code>.ybio</code>, <code>.ynowt</code>, <code>.ylike</code>)<br>
        • 🎮 <b>TicTacToe</b> (<code>.ttt</code>)<br>
        • 💤 <b>AFK</b> (<code>.afk</code>, <code>.unafk</code>)<br>
        • 🛡️ <b>Chat Manager</b> (<code>.mute</code>, <code>.ban</code>, <code>.purge</code>)<br>
        • 🌾 <b>Auto Farm</b> (<code>.farm</code>)<br>
        • ✨ <b>Compliments</b> (<code>.cgirl</code>, <code>.cboy</code>, <code>.ily</code>)<br>
        • 🛍️ <b>Package Manager</b> (<code>.ghsearch</code>, <code>.upgrade</code>)<br><br>
        💡 <i>Введи <code>.help &lt;Модуль&gt;</code> для справки</i>
      `;
    }
    // 11. GHINSTALL
    else if (cmd.startsWith('.ghinstall')) {
      const target = rawCmd.replace(/^\.ghinstall\s*/i, '').trim().toLowerCase();
      if (target === 'gemini' || target.includes('gemini')) {
        textEl.innerHTML = `
          ⏳ <b>Загрузка и компиляция модуля <code>Gemini AI</code>...</b><br>
          📦 Проверка библиотек: <code>aiohttp</code>, <code>aiohttp-socks</code>... OK!<br>
          ✅ <b>Модуль <code>Google Gemini AI</code> успешно установлен и активен!</b><br><br>
          💡 <i>Попробуй команду:</i> <code>.gemini Расскажи факт</code> <i>или настрой ключ:</i> <code>.gemini_setup</code>
        `;
      } else if (target === 'yamusic' || target.includes('yamusic') || target.includes('music')) {
        textEl.innerHTML = `
          ⏳ <b>Загрузка модуля <code>YaMusic</code>...</b><br>
          📦 Проверка библиотек: <code>yandex-music</code>, <code>pillow</code>, <code>aiohttp</code>... OK!<br>
          ✅ <b>Модуль <code>Яндекс.Музыка</code> успешно установлен и готов к работе!</b><br><br>
          💡 <i>Попробуй команды:</i> <code>.ynow</code> <i>(баннер),</i> <code>.ybio</code> <i>(автобио),</i> <code>.ynowt</code> <i>(скачать mp3)</i>
        `;
      } else if (target === 'nekospy') {
        textEl.innerHTML = `
          ⏳ <b>Загрузка модуля <code>Nekospy</code>...</b><br>
          ✅ <b>Модуль <code>Nekospy</code> успешно установлен и готов к работе!</b><br><br>
          💡 <i>Попробуй команду:</i> <code>.onetime</code>
        `;
      } else {
        textEl.innerHTML = `
          ✅ <b>Модуль <code>${escapeHtml(target || 'модуль')}</code> успешно установлен!</b><br>
          Напиши <code>.help</code> для списка доступных команд.
        `;
      }
    }
    // 12. GHSEARCH
    else if (cmd.startsWith('.ghsearch') || cmd === '.repo') {
      const searchQ = rawCmd.replace(/^\.ghsearch\s*/i, '').trim().toLowerCase();
      const showGemini = searchQ.includes('gemini') || searchQ.includes('ии') || searchQ.includes('ai');

      const renderCatalogView = (isGemini) => {
        if (isGemini) {
          textEl.innerHTML = `
            🛍️ <b>Каталог модулей (2/12):</b><br><br>
            📦 <b>Google Gemini AI (Нейросеть)</b><br>
            📖 <i>Флагманский ИИ: ответы на вопросы, анализ фото по реплаю, память контекста и системный промпт!</i><br>
            👤 Автор: <code>aswer</code><br>
            🏷️ Команды: <code>.gemini</code>, <code>.ai</code>, <code>.gemini_rules</code>
            <div class="tg-inline-keyboard">
              <div class="tg-btn-row">
                <button class="tg-inline-btn sim-install-gemini">⬇️ Установить Gemini AI</button>
              </div>
              <div class="tg-btn-row">
                <button class="tg-inline-btn sim-to-neko">⬅️ Nekospy</button>
                <button class="tg-inline-btn sim-to-neko">Вперед ➡️</button>
              </div>
            </div>
          `;
          const geminiInstall = textEl.querySelector('.sim-install-gemini');
          if (geminiInstall) {
            geminiInstall.addEventListener('click', () => {
              geminiInstall.textContent = '⏳ Установка...';
              geminiInstall.style.opacity = '0.7';
              setTimeout(() => {
                textEl.innerHTML = `✅ <b>Модуль <code>Google Gemini AI</code> успешно установлен!</b><br>Попробуй команду: <code>.gemini Объясни устройство нейросетей</code>`;
                chatBody.scrollTop = chatBody.scrollHeight;
              }, 850);
            });
          }
          const toNekoBtns = textEl.querySelectorAll('.sim-to-neko');
          toNekoBtns.forEach(btn => btn.addEventListener('click', () => renderCatalogView(false)));
        } else {
          textEl.innerHTML = `
            🛍️ <b>Каталог модулей (1/12):</b><br><br>
            📦 <b>Nekospy (Шпион)</b><br>
            📖 <i>Перехват одноразовых фото/видео и удаленных сообщений в ЛС!</i><br>
            👤 Автор: <code>aswer</code><br>
            🏷️ Команды: <code>.onetime</code>, <code>.pmspy</code>
            <div class="tg-inline-keyboard">
              <div class="tg-btn-row">
                <button class="tg-inline-btn sim-install-btn">⬇️ Установить Nekospy</button>
              </div>
              <div class="tg-btn-row">
                <button class="tg-inline-btn sim-to-gemini">⬅️ Назад</button>
                <button class="tg-inline-btn sim-to-gemini">Gemini AI ➡️</button>
              </div>
            </div>
          `;
          const installBtn = textEl.querySelector('.sim-install-btn');
          if (installBtn) {
            installBtn.addEventListener('click', () => {
              installBtn.textContent = '⏳ Установка и настройка...';
              installBtn.style.opacity = '0.7';
              setTimeout(() => {
                textEl.innerHTML = `✅ <b>Модуль <code>Nekospy</code> успешно установлен и готов к работе!</b><br>Попробуй команду: <code>.onetime</code>`;
                chatBody.scrollTop = chatBody.scrollHeight;
              }, 850);
            });
          }
          const toGeminiBtns = textEl.querySelectorAll('.sim-to-gemini');
          toGeminiBtns.forEach(btn => btn.addEventListener('click', () => renderCatalogView(true)));
        }
        chatBody.scrollTop = chatBody.scrollHeight;
      };

      renderCatalogView(showGemini);
    }
    // 12. INFO
    else if (cmd === '.info') {
      const ram = (Math.random() * 10 + 42).toFixed(2);
      const cpu = (Math.random() * 3 + 1).toFixed(1);
      textEl.innerHTML = `
        Привет! Я юзербот, созданный для максимальной прокачки Telegram. 😎<br><br>
        💻 <b>Системная сводка:</b><br>
        <b>ЦП:</b> <code>${cpu}%</code> | <b>ОЗУ:</b> <code>${ram} МБ</code><br>
        <b>Сервер:</b> <code>@aswer_ubtg_host_bot (Online 24/7)</code><br>
        <b>Активных модулей:</b> <code>12</code><br><br>
        🤖 <b>UBTG Userbot | by aswer</b>
      `;
    }
    else {
      textEl.innerHTML = `
        ❌ <b>Команда <code>${escapeHtml(rawCmd)}</code> не найдена!</b><br>
        Напиши <code>.help</code> чтобы посмотреть список всех доступных команд.
      `;
    }

    chatBody.scrollTop = chatBody.scrollHeight;
  }
}

/* ==========================================================================
   6. Аккордеон FAQ
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-answer').style.maxHeight = null;
        }
      });

      if (isActive) {
        item.classList.remove('active');
        answer.style.maxHeight = null;
      } else {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ==========================================================================
   7. Копирование в буфер обмена + Toast
   ========================================================================== */
function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy');
      copyToClipboard(text);
    });
  });
}

function copyToClipboard(text) {
  if (!text) return;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(showToast).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast();
  } catch (err) {
    console.error('Не удалось скопировать:', err);
  }
  document.body.removeChild(textArea);
}

let toastTimer = null;
function showToast() {
  const toast = document.getElementById('copyToast');
  if (!toast) return;

  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

/* ==========================================================================
   8. Scroll Spy (Подсветка активного пункта меню)
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .drawer-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
}

/* ==========================================================================
   9. Эффекты появления карточек при скролле (Card Reveal Animation)
   ========================================================================== */
function initCardReveal() {
  const cards = document.querySelectorAll(
    '.killer-card, .bento-card, .pricing-card, .step-card, .stat-card, .comparison-card, .cloud-hero-box, .selfhost-terminal-card, .cfg-card'
  );

  if (!cards.length) return;

  if (!('IntersectionObserver' in window)) {
    cards.forEach(c => c.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  // Группируем карточки по родителям для плавного каскадного появления
  const parentMap = new Map();
  cards.forEach(card => {
    const parent = card.parentElement || document.body;
    if (!parentMap.has(parent)) {
      parentMap.set(parent, []);
    }
    parentMap.get(parent).push(card);
  });

  parentMap.forEach(group => {
    group.forEach((card, idx) => {
      card.classList.add('reveal-card');
      card.style.transitionDelay = `${(idx % 4) * 80}ms`;
      observer.observe(card);
    });
  });
}

/* ==========================================================================
   10. Свечение карточек при наведении курсором мыши (Mouse Spotlight Glow)
   ========================================================================== */
function initMouseGlow() {
  const glowElements = document.querySelectorAll(
    '.killer-card, .bento-card, .pricing-card, .step-card, .cmd-card, .stat-card, .comparison-card, .cloud-hero-box, .cloud-bot-card, .cloud-step-item, .selfhost-terminal-card'
  );

  glowElements.forEach(card => {
    if (card.dataset.glowBound) return;
    card.dataset.glowBound = 'true';

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--mouse-x', '-999px');
      card.style.setProperty('--mouse-y', '-999px');
    });
  });
}

/* ==========================================================================
   11. Интерактивная автоматизированная симуляция модулей (Module Preview Engine)
   ========================================================================== */

let openModuleModal = null;
let closeModuleModal = null;

function initModulePreviewModal() {
  const modal = document.getElementById('modulePreviewModal');
  if (!modal) return;

  const backdrop = document.getElementById('modModalBackdrop');
  const closeBtn = document.getElementById('modCloseBtn');
  const iconEl = document.getElementById('modHeaderIcon');
  const catBadgeEl = document.getElementById('modBadgeCategory');
  const srcFileEl = document.getElementById('modSrcFileName');
  const titleEl = document.getElementById('modModalTitle');
  const installBtn = document.getElementById('modInstallBtn');
  const installCmdText = document.getElementById('modInstallCmdText');
  const quickInstallBtn = document.getElementById('modQuickInstallBtn');
  const quickInstallName = document.getElementById('modQuickInstallName');
  const tabsList = document.getElementById('modTabsList');
  const playPauseBtn = document.getElementById('modPlayPauseBtn');
  const playPauseIcon = document.getElementById('modPlayPauseIcon');
  const playPauseText = document.getElementById('modPlayPauseText');
  const restartBtn = document.getElementById('modRestartBtn');
  const stepDesc = document.getElementById('modStepDesc');
  const progressBar = document.getElementById('modProgressBar');
  const stepCounter = document.getElementById('modStepCounter');
  const chatAvatar = document.getElementById('modTgAvatar');
  const chatName = document.getElementById('modTgChatName');
  const chatStatus = document.getElementById('modTgChatStatus');
  const chatTag = document.getElementById('modTgChatTag');
  const chatBody = document.getElementById('modTgChatBody');
  const inspectorFile = document.getElementById('modInspectorFile');
  const inspectorBody = document.getElementById('modInspectorBody');
  const infoCmds = document.getElementById('modInfoCmds');
  const infoConfig = document.getElementById('modInfoConfig');

  let currentModuleKey = 'nekospy';
  let currentTabIdx = 0;
  let currentStepIdx = 0;
  let isPlaying = true;
  let stepTimer = null;
  let activeGame = null;

  // Алгоритм умного бота для Крестиков-Ноликов из modules/tictactoe.py
  function botMakeMove(board, botSymbol = 'O', humanSymbol = 'X') {
    const winCombinations = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    function check(b) {
      for (const [x, y, z] of winCombinations) {
        if (b[x] !== ' ' && b[x] === b[y] && b[x] === b[z]) return b[x];
      }
      if (!b.includes(' ')) return 'draw';
      return null;
    }
    const empty = [];
    board.forEach((val, idx) => { if (val === ' ') empty.push(idx); });
    if (empty.length === 0) return null;

    // 1. Проверка на победный ход бота
    for (const idx of empty) {
      const temp = [...board]; temp[idx] = botSymbol;
      if (check(temp) === botSymbol) return idx;
    }
    // 2. Блокировка хода соперника
    for (const idx of empty) {
      const temp = [...board]; temp[idx] = humanSymbol;
      if (check(temp) === humanSymbol) return idx;
    }
    // 3. Центр
    if (empty.includes(4)) return 4;
    // 4. Углы
    const corners = [0, 2, 6, 8].filter(c => empty.includes(c));
    if (corners.length > 0) return corners[Math.floor(Math.random() * corners.length)];
    // 5. Любая доступная
    return empty[Math.floor(Math.random() * empty.length)];
  }

  function checkWinner(board) {
    const winCombinations = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    for (const [x, y, z] of winCombinations) {
      if (board[x] !== ' ' && board[x] === board[y] && board[x] === board[z]) return board[x];
    }
    if (!board.includes(' ')) return 'draw';
    return null;
  }

  // Вспомогательный контроллер шагов
  const controller = {
    addMessage(options) {
      const now = new Date();
      const timeStr = options.time || `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const msg = document.createElement('div');
      msg.className = `tg-msg msg-${options.type || 'out'} tg-bubble-flash`;
      if (options.id) msg.setAttribute('data-msg-id', options.id);

      let inner = '<div class="msg-bubble">';
      if (options.sender && options.type === 'in') {
        inner += `<div style="font-weight:700; font-size:0.8rem; color:#38bdf8; margin-bottom:3px;">${options.sender}</div>`;
      }
      if (options.ttl) {
        inner += `<div class="tg-ttl-badge">🔥 Таймер сгорания: ${options.ttl}</div>`;
      }
      if (options.photo) {
        inner += options.photo;
      }
      if (options.text) {
        inner += `<div class="msg-text">${options.text}</div>`;
      }
      if (options.buttons) {
        inner += options.buttons;
      }
      inner += `
        <div class="msg-meta">
          <span class="msg-time">${timeStr}</span>
          ${options.type === 'out' ? '<span class="msg-status">✓✓</span>' : ''}
        </div>
      </div>`;

      msg.innerHTML = inner;
      chatBody.appendChild(msg);
      chatBody.scrollTop = chatBody.scrollHeight;
      return msg;
    },

    editMessage(msgElOrSelector, newText, isFlash = true) {
      let el = typeof msgElOrSelector === 'string' ? chatBody.querySelector(msgElOrSelector) : msgElOrSelector;
      if (!el) {
        const msgs = chatBody.querySelectorAll('.tg-msg');
        if (msgs.length > 0) el = msgs[msgs.length - 1];
      }
      if (!el) return;
      const textEl = el.querySelector('.msg-text');
      if (textEl) {
        textEl.innerHTML = newText;
        if (isFlash) {
          const bubble = el.querySelector('.msg-bubble');
          if (bubble) {
            bubble.classList.remove('tg-bubble-flash');
            void bubble.offsetWidth;
            bubble.classList.add('tg-bubble-flash');
          }
        }
      }
      chatBody.scrollTop = chatBody.scrollHeight;
    },

    deleteMessage(msgElOrSelector) {
      let el = typeof msgElOrSelector === 'string' ? chatBody.querySelector(msgElOrSelector) : msgElOrSelector;
      if (!el) return;
      el.classList.add('tg-msg-deleted');
      setTimeout(() => {
        if (el && el.parentNode) {
          el.remove();
        }
      }, 450);
    },

    setChatHeader(info) {
      if (info.name) chatName.textContent = info.name;
      if (info.status) chatStatus.textContent = info.status;
      if (info.avatar) chatAvatar.textContent = info.avatar;
      if (info.tag) chatTag.textContent = info.tag;
    },

    setInspector(step) {
      let html = '';
      const title = step.title || step.stepTitle || 'Действие юзербота';
      html += `<div class="inspector-step-title">⚡ ${title}</div>`;

      const actionText = step.action || step.desc || '';
      if (actionText) {
        html += `
          <div class="inspector-step-card">
            <span class="isa-badge">⚡ Что происходит</span>
            <div class="isa-text">${actionText}</div>
          </div>
        `;
      }

      const benefitText = step.benefit || step.note || '';
      if (benefitText) {
        html += `
          <div class="inspector-step-benefit">
            <span class="isb-badge">✨ В чём польза</span>
            <div class="isb-text">${benefitText}</div>
          </div>
        `;
      }

      inspectorBody.innerHTML = html;
      inspectorBody.scrollTop = 0;
    }
  };

  // База данных сценариев модулей (для обычных пользователей, без сложного кода)
  const MODULE_SIMULATIONS = {
    // 1. NEKOSPY (modules/nekospy.py)
    nekospy: {
      name: "Nekospy",
      title: "Nekospy — Перехват сгорающих фото и шпион за ЛС",
      icon: "🕵️‍♂️",
      badge: "🔥 Хит #1: Nekospy",
      file: "modules/nekospy.py",
      commands: ".onetime, .pmspy, .pmmedia, .onetimedump",
      config: 'enabled: True, track_pm: True, track_pm_media: True, dump_chat: "me"',
      install: ".ghinstall nekospy",
      tabs: [
        {
          id: "ttl",
          name: "🔥 Сгорающие фото (TTL)",
          chat: { name: "Аня 🌸", status: "онлайн", avatar: "🌸", tag: "Личные сообщения" },
          steps: [
            {
              desc: "Шаг 1 из 3: Собеседник отправляет фото со сгоранием на 5 секунд...",
              delay: 3200,
              run: () => {
                controller.setChatHeader({ name: "Аня 🌸", status: "онлайн", avatar: "🌸", tag: "Личные сообщения" });
                controller.addMessage({
                  type: "in",
                  sender: "Аня",
                  ttlBadge: "🔥 Сгорает через 5 сек",
                  photo: '<div class="tg-photo-wrap"><img src="nekospy_cat.png" alt="Секретное фото" class="tg-chat-photo"></div>',
                  text: "Смотри, какой смешной секретный котёнок! Только никому не показывай, через 5 сек исчезнет!",
                  id: "ttl-msg-1"
                });
                controller.setInspector({
                  title: "Входящее секретное фото",
                  action: "Собеседник отправил вам личное фото с таймером сгорания на 5 секунд.",
                  benefit: "В обычном Telegram такое фото можно открыть только один раз, после чего оно навсегда исчезает без возможности переслать или сохранить."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Юзербот мгновенно сохраняет оригинал в «Избранное»...",
              delay: 3500,
              run: () => {
                controller.setChatHeader({ name: "Избранное 🔖", status: "Сохраненные сообщения", avatar: "🔖", tag: "Облачное хранилище" });
                controller.addMessage({
                  type: "in",
                  sender: "🕵️ Nekospy Logger",
                  photo: '<div class="tg-photo-wrap" style="border: 2px solid #38bdf8;"><img src="nekospy_cat.png" alt="Сохраненный оригинал" class="tg-chat-photo"></div>',
                  text: "<b>🕵️ Nekospy: Перехвачено сгорающее медиа!</b><br>От: <b>Аня</b> (@anya_sun)<br>Таймер сгорания: <code>5 секунд</code><br>Файл сохранён в оригинальном качестве в ваше «Избранное».",
                  id: "ttl-dump-msg"
                });
                controller.setInspector({
                  title: "Мгновенный тихий перехват",
                  action: "Юзербот перехватил оригинал фото в момент отправки и сразу отправил копию в ваше «Избранное».",
                  benefit: "Собеседник ни о чем не догадается! Никаких уведомлений, отметок о скриншоте или предупреждений в чате нет."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: В диалоге фото сгорает, а у вас оно осталось навсегда!",
              delay: 4500,
              run: () => {
                controller.setChatHeader({ name: "Аня 🌸", status: "онлайн", avatar: "🌸", tag: "Личные сообщения" });
                controller.editMessage('[data-msg-id="ttl-msg-1"]', "<i>[Время просмотра фото истекло — медиафайл удален Telegram]</i>");
                controller.setInspector({
                  title: "Фото исчезло, но осталось у вас",
                  action: "В диалоге с Аней фото сгорело и стерлось. Но ваша копия надежно сохранена в «Избранном».",
                  benefit: "Вы можете просматривать, пересылать и скачивать сохраненные фото и видео в любое время!"
                });
              }
            }
          ]
        },
        {
          id: "pmspy",
          name: "✏️ Шпион правок в ЛС",
          chat: { name: "Аня 🌸", status: "онлайн", avatar: "🌸", tag: "Личные сообщения" },
          steps: [
            {
              desc: "Шаг 1 из 3: Собеседник пишет сообщение в личке...",
              delay: 3000,
              run: () => {
                controller.setChatHeader({ name: "Аня 🌸", status: "онлайн", avatar: "🌸", tag: "Личные сообщения" });
                controller.addMessage({
                  type: "in",
                  sender: "Аня",
                  text: "Встречаемся сегодня в 18:00 возле метро?",
                  id: "edit-spy-msg"
                });
                controller.setInspector({
                  title: "Первоначальное сообщение",
                  action: "Аня прислала сообщение с предложением встретиться в 18:00.",
                  benefit: "Юзербот автоматически запоминает исходный текст каждого сообщения в личной переписке."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Собеседник изменяет текст сообщения...",
              delay: 3200,
              run: () => {
                controller.editMessage('[data-msg-id="edit-spy-msg"]', "Встреча сегодня отменяется, извини, дела 😢");
                controller.setInspector({
                  title: "Собеседник отредактировал текст",
                  action: "Аня изменила сообщение на «Встреча сегодня отменяется».",
                  benefit: "В обычном Telegram вы бы увидели только новый текст с пометкой «изменено», не зная первоначального смысла."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: Юзербот показывает вам оригинальный текст...",
              delay: 4500,
              run: () => {
                controller.addMessage({
                  type: "out",
                  text: `
                    <b>🕵️ Nekospy: Сообщение отредактировано!</b><br>
                    ❌ <b>Было:</b> <s>Встречаемся сегодня в 18:00 возле метро?</s><br>
                    ✅ <b>Стало:</b> Встреча сегодня отменяется, извини, дела 😢
                  `,
                  id: "spy-report-msg"
                });
                controller.setInspector({
                  title: "Полная история изменений",
                  action: "Бот наглядно показал вам исходную версию фразы и новый вариант.",
                  benefit: "Собеседник не сможет отказаться от своих слов или скрыть то, что написал сначала."
                });
              }
            }
          ]
        },
        {
          id: "pmdelete",
          name: "🗑 Шпион удалений в ЛС",
          chat: { name: "Аня 🌸", status: "онлайн", avatar: "🌸", tag: "Личные сообщения" },
          steps: [
            {
              desc: "Шаг 1 из 3: Собеседник отправляет важное сообщение...",
              delay: 3000,
              run: () => {
                controller.setChatHeader({ name: "Аня 🌸", status: "онлайн", avatar: "🌸", tag: "Личные сообщения" });
                controller.addMessage({
                  type: "in",
                  sender: "Аня",
                  text: "Ой, я случайно рассказала Максиму про наш общий сюрприз... 🙈",
                  id: "del-spy-msg"
                });
                controller.setInspector({
                  title: "Входящее сообщение в ЛС",
                  action: "Собеседник отправляет фразу и через пару секунд решает её удалить.",
                  benefit: "Бот моментально кэширует текст сразу при получении."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Собеседник удаляет сообщение «для всех»...",
              delay: 3000,
              run: () => {
                controller.deleteMessage('[data-msg-id="del-spy-msg"]');
                controller.setInspector({
                  title: "Сообщение стёрто в Telegram",
                  action: "Аня удалила реплику. Для обычного пользователя в чате пустота.",
                  benefit: "Без юзербота вы бы никогда не узнали, что было отправлено."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: Юзербот сохранил удаленный текст вам в «Избранное»!",
              delay: 4500,
              run: () => {
                controller.setChatHeader({ name: "Избранное 🔖", status: "Сохраненные сообщения", avatar: "🔖", tag: "Облако" });
                controller.addMessage({
                  type: "in",
                  sender: "🕵️ Nekospy Logger",
                  text: `
                    <b>🗑 Nekospy: Удалено сообщение в ЛС!</b><br>
                    Отправитель: <b>Аня</b> (@anya_sun)<br>
                    Удалённый текст: <i>«Ой, я случайно рассказала Максиму про наш общий сюрприз... 🙈»</i>
                  `
                });
                controller.setInspector({
                  title: "Текст спасён в «Избранном»",
                  action: "Удалённое сообщение с точным временем и автором отправлено в ваше «Избранное».",
                  benefit: "У вас всегда есть надежный архив всех удаленных сообщений из личных диалогов."
                });
              }
            }
          ]
        }
      ]
    },

    // 2. GEMINI AI (modules/gemini.py)
    gemini: {
      name: "Gemini AI",
      title: "Gemini AI — Нейросеть от Google прямо в Telegram",
      icon: "🧠",
      badge: "🧠 Хит #2: Gemini AI",
      file: "modules/gemini.py",
      commands: ".ai [запрос], .gemini, .gemini_rules",
      config: 'model: "gemini-2.5-flash", system_instruction: "...", history_limit: 10',
      install: ".ghinstall gemini",
      tabs: [
        {
          id: "ask",
          name: "💬 Вопрос к ИИ (.ai)",
          chat: { name: "Личный чат 💡", status: "онлайн", avatar: "💡", tag: "Чат" },
          steps: [
            {
              desc: "Шаг 1 из 2: Задаем простой повседневный вопрос через .ai...",
              delay: 3000,
              run: () => {
                controller.setChatHeader({ name: "Личный чат 💡", status: "онлайн", avatar: "💡", tag: "Чат" });
                controller.addMessage({
                  type: "out",
                  text: ".ai Что приготовить быстро и вкусно на ужин из курицы?",
                  id: "gemini-q-msg"
                });
                controller.setInspector({
                  title: "Быстрый запрос к искусственному интеллекту",
                  action: "Вы вводите .ai и любой интересующий вопрос прямо в поле ввода любого чата.",
                  benefit: "Не нужно открывать браузер, включать VPN или платить за подписки — официальная модель Google Gemini отвечает прямо в Telegram."
                });
              }
            },
            {
              desc: "Шаг 2 из 2: Получаем аппетитный пошаговый рецепт!",
              delay: 4500,
              run: () => {
                controller.addMessage({
                  type: "out",
                  text: `
                    <blockquote expandable>
                      <b>🍗 Быстрый ужин за 20 минут: Куриное филе в сливочно-чесночном соусе</b><br><br>
                      1. Нарежь 400г филе кусочками и обжарь 7–10 мин до золотистой корочки.<br>
                      2. Добавь зубчик чеснока, 150 мл сливок (или сметаны) и щепотку трав.<br>
                      3. Туши 5 минут на слабом огне до приятного загустения соуса.<br><br>
                      Отлично сочетается со спагетти, рисом или свежими овощами! Приятного аппетита ✨
                    </blockquote>
                  `,
                  id: "gemini-a-msg"
                });
                controller.setInspector({
                  title: "Мгновенный и полезный ответ",
                  action: "ИИ выдал готовое решение с простыми шагами и ингредиентами.",
                  benefit: "Ответ аккуратно упакован в стильную цитату Telegram, которую удобно читать и сворачивать."
                });
              }
            }
          ]
        },
        {
          id: "vision",
          name: "👁 Зрение по фото",
          chat: { name: "Чат друзей 🐕", status: "онлайн", avatar: "🐕", tag: "Группа" },
          steps: [
            {
              desc: "Шаг 1 из 3: В чат присылают фото собаки в стремительном беге...",
              delay: 3000,
              run: () => {
                controller.setChatHeader({ name: "Чат друзей 🐕", status: "онлайн", avatar: "🐕", tag: "Группа" });
                controller.addMessage({
                  type: "in",
                  sender: "Денис",
                  photo: '<div class="tg-photo-wrap"><img src="gemini_dog.jpg" alt="Фото собаки" class="tg-chat-photo"></div>',
                  text: "Смотрите, какую мощную собаку встретили на тренировке!",
                  id: "gemini-photo-msg"
                });
                controller.setInspector({
                  title: "Фотография в чате",
                  action: "Денис прислал качественное фото собаки в стремительном беге.",
                  benefit: "Зрительная модель Gemini умеет распознавать любые породы животных, объекты, текст, растения и графику."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Делаем реплай с вопросом .ai...",
              delay: 3200,
              run: () => {
                controller.addMessage({
                  type: "out",
                  text: ".ai Какая это порода и чем она особенная?",
                  id: "gemini-reply-msg"
                });
                controller.setInspector({
                  title: "Вопрос в ответ на фото",
                  action: "Вы отвечаете на фото командой .ai с вопросом о породе.",
                  benefit: "Юзербот автоматически передает прикрепленное фото в модель Google Gemini Vision."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: ИИ распознал породу и дал краткую справку!",
              delay: 4500,
              run: () => {
                controller.addMessage({
                  type: "out",
                  text: `
                    <blockquote expandable>
                      <b>🐕 На фото: Немецкая овчарка (German Shepherd)</b><br><br>
                      • <b>Назначение:</b> Универсальная служебная и пастушья порода, признанная одной из умнейших в мире.<br>
                      • <b>Характер:</b> Преданная, смелая, дисциплинированная и выносливая.<br>
                      • <b>Интересный факт:</b> На фото собака запечатлена в мощном прыжке — овчарки способны развивать скорость до 48 км/ч! 🐾
                    </blockquote>
                  `
                });
                controller.setInspector({
                  title: "Точное распознавание картинки",
                  action: "Нейросеть безошибочно определила Немецкую овчарку и рассказала о ее особенностях.",
                  benefit: "Удобно для любых задач: распознать породу, перевести надпись на фото или разобрать скриншот."
                });
              }
            }
          ]
        },
        {
          id: "rules",
          name: "🎭 Характер бота (.gemini_rules)",
          chat: { name: "Личные заметки ⚡", status: "онлайн", avatar: "⚡", tag: "Чат" },
          steps: [
            {
              desc: "Шаг 1 из 3: Задаем боту персональный стиль общения...",
              delay: 3000,
              run: () => {
                controller.setChatHeader({ name: "Личные заметки ⚡", status: "онлайн", avatar: "⚡", tag: "Чат" });
                controller.addMessage({
                  type: "out",
                  text: ".gemini_rules Отвечай всегда кратко, позитивно и с мотивирующими эмодзи",
                  id: "rules-cmd-msg"
                });
                controller.setInspector({
                  title: "Настройка характера ИИ под себя",
                  action: "Устанавливаем правила поведения для нейросети.",
                  benefit: "Вы можете сделать бота своим строгим ментором, веселым другом или кратким помощником."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Задаем вопрос для проверки правила...",
              delay: 3000,
              run: () => {
                controller.addMessage({
                  type: "out",
                  text: ".ai Как сделать свой день продуктивным?",
                  id: "rules-ask-msg"
                });
                controller.setInspector({
                  title: "Вопрос к боту",
                  action: "Спрашиваем совет по продуктивности.",
                  benefit: "ИИ учтет системное правило и подстроит форму ответа."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: Бот ответил в точности по вашим правилам!",
              delay: 4500,
              run: () => {
                controller.addMessage({
                  type: "out",
                  text: `
                    <blockquote expandable>
                      ✨ <b>3 простых шага к отличному дню:</b><br><br>
                      1. Сделай самое важное дело утром 💪<br>
                      2. Пей воду и делай паузы каждые 45 минут 💧<br>
                      3. Хвали себя за результат! У тебя всё получится! 🔥🚀
                    </blockquote>
                  `
                });
                controller.setInspector({
                  title: "Стиль строго соблюден",
                  action: "Ответ получился лаконичным, бодрым и с мотивирующими эмодзи.",
                  benefit: "Правило сохраняется и работает для всех последующих запросов."
                });
              }
            }
          ]
        }
      ]
    },

    // 3. YAMUSIC (modules/yamusic.py)
    yamusic: {
      name: "YaMusic",
      title: "YaMusic — Яндекс.Музыка: автобио, баннеры и скачивание треков",
      icon: "🎧",
      badge: "🎵 Хит #3: Яндекс.Музыка",
      file: "modules/yamusic.py",
      commands: ".ynow, .ybio, .ynowt, .ylike, .yunlike, .yset, .yguide",
      config: 'autobio_enabled: True, banner_version: "old", token: "y0_AgAAA..."',
      install: ".ghinstall yamusic",
      tabs: [
        {
          id: "banner",
          name: "🖼️ Баннер трека (.ynow)",
          chat: { name: "Музыкальный чат 🎵", status: "в сети", avatar: "🎵", tag: "Группа" },
          steps: [
            {
              desc: "Шаг 1 из 3: Отправка команды .ynow в чат...",
              delay: 2400,
              run: () => {
                controller.setChatHeader({ name: "Музыкальный чат 🎵", status: "в сети", avatar: "🎵", tag: "Группа" });
                controller.addMessage({
                  type: "out",
                  text: ".ynow",
                  id: "yamusic-ynow-cmd"
                });
                controller.setInspector({
                  title: "Запрос информации о треке",
                  action: "Команда .ynow обращается к API Яндекс.Музыки и получает текущее состояние воспроизведения.",
                  benefit: "Бот определяет, что играет прямо сейчас, громкость и активное устройство."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Юзербот генерирует баннер с обложкой и таймингами...",
              delay: 2600,
              run: () => {
                controller.editMessage('[data-msg-id="yamusic-ynow-cmd"]', "🖼 Рисую баннер...");
                controller.setInspector({
                  title: "Генерация HD-баннера 1920x768",
                  action: "Наложение размытого фона, скруглённой обложки альбома, названия трека и прогресс-бара со скруббером.",
                  benefit: "Эстетичный баннер студийного качества, готовый для отправки в Telegram без потери качества."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: Готовый баннер отправлен в чат со ссылкой на трек!",
              delay: 4800,
              run: () => {
                controller.deleteMessage('[data-msg-id="yamusic-ynow-cmd"]');
                controller.addMessage({
                  type: "out",
                  photo: '<div class="tg-photo-wrap" style="border: 1px solid rgba(250, 204, 21, 0.4); max-width: 440px;"><img src="yamusic_banner.jpg" alt="Баннер трека" class="tg-chat-photo" style="max-height: none; width: 100%; border-radius: 9px;"></div>',
                  text: '🎧 <b>Linkin Park — Figure.09</b><br><br>⌨️ <b>Играет на устройстве:</b> <code>Desktop PC</code> (🔊 80%)<br>🗂 <b>Играет из:</b> альбома Meteora<br><br>🎵 <a href="https://music.yandex.ru" target="_blank" style="color:#facc15; font-weight:700;">Яндекс.Музыка</a> | <a href="#" style="color:#facc15;">song.link</a>',
                  id: "yamusic-banner-done"
                });
                controller.setInspector({
                  title: "Баннер опубликован в чате",
                  action: "Сгенерированный баннер отправлен файлом с подробным описанием и кнопками-ссылками на стриминг.",
                  benefit: "Друзья сразу увидят твой музыкальный вкус и смогут в один клик послушать этот же трек."
                });
              }
            }
          ]
        },
        {
          id: "bio",
          name: "🔄 Живое автобио (.ybio)",
          chat: { name: "Личный профиль 👤", status: "онлайн", avatar: "👤", tag: "Профиль Telegram" },
          steps: [
            {
              desc: "Шаг 1 из 3: Включение режима автобио командой .ybio...",
              delay: 2400,
              run: () => {
                controller.setChatHeader({ name: "Личный профиль 👤", status: "онлайн", avatar: "👤", tag: "Профиль Telegram" });
                controller.addMessage({
                  type: "out",
                  text: ".ybio",
                  id: "yamusic-bio-cmd"
                });
                controller.setInspector({
                  title: "Активация синхронизации био",
                  action: "Запуск фонового воркера автобио в юзерботе.",
                  benefit: "Бот будет автоматически следить за тем, что сейчас играет в наушниках или на колонке."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Бот подтверждает включение автобио...",
              delay: 2500,
              run: () => {
                controller.editMessage('[data-msg-id="yamusic-bio-cmd"]', "✅ Автобио включено.");
                controller.setInspector({
                  title: "Синхронизация активна",
                  action: "Юзербот получил токен Яндекс.Музыки и связал его с API твоего профиля Telegram.",
                  benefit: "Не нужно вручную менять статус 'О себе' — он всегда актуален."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: В описании твоего Telegram в реальном времени отображается трек!",
              delay: 4500,
              run: () => {
                controller.addMessage({
                  type: "in",
                  sender: "👤 Твой профиль Telegram",
                  text: '<div class="tg-bio-card"><div class="tg-bio-header"><span>РАЗДЕЛ «О СЕБЕ» В ТВОЁМ ПРОФИЛЕ</span><span style="color:#facc15;">● LIVE</span></div><div class="tg-bio-val">🎧 Linkin Park — Figure.09</div><div class="tg-bio-sync">✓ Обновлено фоновым циклом 10 сек назад</div></div>'
                });
                controller.setInspector({
                  title: "Живой статус в профиле",
                  action: "Каждые 30 секунд фоновый процесс обновляет статус био при смене трека или ставит заглушку при паузе.",
                  benefit: "Любой, кто откроет твой контакт или профиль в Telegram, видит, что ты сейчас слушаешь."
                });
              }
            }
          ]
        },
        {
          id: "download",
          name: "📥 Скачать MP3 (.ynowt)",
          chat: { name: "Избранное 🔖", status: "Сохраненные сообщения", avatar: "🔖", tag: "Хранилище" },
          steps: [
            {
              desc: "Шаг 1 из 3: Запрос скачивания аудиофайла командой .ynowt...",
              delay: 2400,
              run: () => {
                controller.setChatHeader({ name: "Избранное 🔖", status: "Сохраненные сообщения", avatar: "🔖", tag: "Хранилище" });
                controller.addMessage({
                  type: "out",
                  text: ".ynowt",
                  id: "yamusic-dl-cmd"
                });
                controller.setInspector({
                  title: "Поиск и захват аудиопотока",
                  action: "Команда .ynowt находит аудиопоток текущего трека в максимальном битрейте Яндекс.Музыки.",
                  benefit: "Позволяет сохранить трек в Telegram без сторонних ботов-загрузчиков и рекламы."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Загрузка оригинального аудиофайла в память...",
              delay: 2600,
              run: () => {
                controller.editMessage('[data-msg-id="yamusic-dl-cmd"]', "🎧 <b>Linkin Park — Figure.09</b><br><br>⬇️ Скачиваю трек...");
                controller.setInspector({
                  title: "Конвертация и добавление ID3-тегов",
                  action: "Юзербот прописывает обложку альбома Meteora, название и исполнителя в теги MP3.",
                  benefit: "В аудиоплеере Telegram трек будет отображаться аккуратно и с обложкой."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: Трек доставлен в чат как полноценная аудиозапись!",
              delay: 4500,
              run: () => {
                controller.deleteMessage('[data-msg-id="yamusic-dl-cmd"]');
                controller.addMessage({
                  type: "out",
                  text: '<div class="tg-audio-card"><button class="tg-audio-btn">▶</button><div class="tg-audio-meta"><div class="tg-audio-title">Figure.09</div><div class="tg-audio-sub">Linkin Park — Meteora</div><div class="tg-audio-timeline"><div class="tg-audio-prog"></div></div></div><div class="tg-audio-dur">3:17</div></div>',
                  id: "yamusic-audio-done"
                });
                controller.setInspector({
                  title: "Трек сохранён в Telegram",
                  action: "Аудиозапись отправлена с оригинальным битрейтом и доступна для прослушивания офлайн.",
                  benefit: "Можно слушать трек прямо в фоновом плеере Telegram на смартфоне или ПК."
                });
              }
            }
          ]
        },
        {
          id: "like",
          name: "❤️ Лайк в один клик (.ylike)",
          chat: { name: "Личный чат 🎧", status: "в сети", avatar: "🎧", tag: "Чат" },
          steps: [
            {
              desc: "Шаг 1 из 2: Отправка команды .ylike...",
              delay: 2200,
              run: () => {
                controller.setChatHeader({ name: "Личный чат 🎧", status: "в сети", avatar: "🎧", tag: "Чат" });
                controller.addMessage({
                  type: "out",
                  text: ".ylike",
                  id: "yamusic-like-cmd"
                });
                controller.setInspector({
                  title: "Лайк без открытия приложения",
                  action: "Команда .ylike отправляет вызов к API Яндекс.Музыки на добавление трека в избранное.",
                  benefit: "Услышал классный трек в Моей волне? Не нужно разворачивать приложение Музыки — один ввод .ylike."
                });
              }
            },
            {
              desc: "Шаг 2 из 2: Трек мгновенно добавлен в плейлист «Мне нравится»!",
              delay: 4000,
              run: () => {
                controller.editMessage('[data-msg-id="yamusic-like-cmd"]', "❤️ Лайкнул: <b>Linkin Park — Figure.09</b>");
                controller.setInspector({
                  title: "Успешное сохранение",
                  action: "Трек добавлен в коллекцию 'Мне нравится'. При повторном желании можно использовать .yunlike.",
                  benefit: "Моя волна сразу подстраивается под твои лайки прямо на лету."
                });
              }
            }
          ]
        }
      ]
    },

    // 4. TICTACTOE (modules/tictactoe.py)
    tictactoe: {
      name: "TicTacToe",
      title: "Крестики-Нолики прямо в Telegram",
      icon: "🎮",
      badge: "🎮 Игры в чате",
      file: "modules/tictactoe.py",
      commands: ".ttt",
      config: 'symbols: ["❌", "⭕"], timeout: 300, ai_difficulty: "smart"',
      install: ".ghinstall tictactoe",
      tabs: [
        {
          id: "game",
          name: "🎮 Игра на инлайн-кнопках",
          chat: { name: "Игровой чат 🎲", status: "онлайн", avatar: "🎲", tag: "Игра" },
          steps: [
            {
              desc: "Шаг 1 из 3: Запуск игры через команду .ttt...",
              delay: 2800,
              run: () => {
                controller.setChatHeader({ name: "Игровой чат 🎲", status: "онлайн", avatar: "🎲", tag: "Игра" });
                controller.addMessage({
                  type: "out",
                  text: ".ttt",
                  id: "ttt-cmd-msg"
                });
                controller.setInspector({
                  title: "Старт игры прямо в чате",
                  action: "Отправка команды .ttt запускает игровое поле 3х3.",
                  benefit: "Игра работает прямо в сообщениях Telegram на кликабельных кнопках — не нужны сторонние ссылки."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Поле готово! Нажмите на любую кнопку для хода...",
              delay: 3500,
              run: () => {
                controller.deleteMessage('[data-msg-id="ttt-cmd-msg"]');
                activeGame = {
                  board: [' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' '],
                  status: 'turn_x'
                };
                const msgEl = controller.addMessage({
                  type: "out",
                  text: "<b>🎮 Крестики-Нолики</b><br>Ход: <b>❌ Вы</b> (нажмите на кнопку ниже!)",
                  id: "ttt-board-msg"
                });

                const grid = document.createElement('div');
                grid.className = 'tg-ttt-grid';
                for (let i = 0; i < 9; i++) {
                  const btn = document.createElement('button');
                  btn.className = 'tg-ttt-btn';
                  btn.textContent = '·';
                  btn.addEventListener('click', () => {
                    if (activeGame && activeGame.board[i] === ' ' && activeGame.status === 'turn_x') {
                      activeGame.board[i] = 'X';
                      btn.textContent = '❌';
                      btn.disabled = true;

                      const bestBotMove = botMakeMove(activeGame.board);
                      if (bestBotMove !== -1) {
                        activeGame.status = 'thinking';
                        setTimeout(() => {
                          activeGame.board[bestBotMove] = 'O';
                          const botBtn = grid.children[bestBotMove];
                          if (botBtn) {
                            botBtn.textContent = '⭕';
                            botBtn.disabled = true;
                          }
                          activeGame.status = 'turn_x';
                        }, 600);
                      }
                    }
                  });
                  grid.appendChild(btn);
                }
                msgEl.querySelector('.msg-bubble').appendChild(grid);

                controller.setInspector({
                  title: "Интерактивное поле готово",
                  action: "Появилось 9 кнопок. Вы можете нажать на любую клетку прямо сейчас в этом окне!",
                  benefit: "Удобное развлечение в личных сообщениях или с друзьями в группах."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: Умный бот делает ответный ход ноликом ⭕...",
              delay: 4500,
              run: () => {
                if (activeGame && activeGame.board[4] === ' ') {
                  activeGame.board[4] = 'X';
                  const grid = chatBody.querySelector('.tg-ttt-grid');
                  if (grid && grid.children[4]) {
                    grid.children[4].textContent = '❌';
                    grid.children[4].disabled = true;
                  }
                  setTimeout(() => {
                    if (activeGame) {
                      activeGame.board[0] = 'O';
                      if (grid && grid.children[0]) {
                        grid.children[0].textContent = '⭕';
                        grid.children[0].disabled = true;
                      }
                    }
                  }, 800);
                }

                controller.setInspector({
                  title: "Умный алгоритм соперника",
                  action: "Встроенный бот мгновенно оценивает обстановку на доске и делает ответный ход.",
                  benefit: "Бот защищает свои позиции и старается победить, делая игру интересной и динамичной."
                });
              }
            }
          ]
        }
      ]
    },

    // 4. AFK 2.0 (modules/afk.py)
    afk: {
      name: "AFK 2.0",
      title: "AFK 2.0 — Умный режим «Отошел» с авто-снятием",
      icon: "💤",
      badge: "💤 Автоматизация",
      file: "modules/afk.py",
      commands: ".afk [причина], .unafk, .afkhere",
      config: 'auto_off: True, notify_limit: 1, show_time: True',
      install: ".ghinstall afk",
      tabs: [
        {
          id: "reply",
          name: "💤 Автоответчик (.afk)",
          chat: { name: "Макс 👨‍💻", status: "онлайн", avatar: "👨‍💻", tag: "Личные сообщения" },
          steps: [
            {
              desc: "Шаг 1 из 3: Включаем режим AFK с причиной...",
              delay: 3000,
              run: () => {
                controller.setChatHeader({ name: "Макс 👨‍💻", status: "онлайн", avatar: "👨‍💻", tag: "Личные сообщения" });
                controller.addMessage({
                  type: "out",
                  text: ".afk Отошел на обед, вернусь через 20 минут",
                  id: "afk-set-msg"
                });
                controller.setInspector({
                  title: "Включение режима отсутствия",
                  action: "Вы отправляете .afk с любой понятной причиной.",
                  benefit: "Вам не нужно писать каждому собеседнику отдельно — бот сам предупредит написавших."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Собеседник пишет вам в личку во время отсутствия...",
              delay: 3200,
              run: () => {
                controller.addMessage({
                  type: "in",
                  sender: "Макс",
                  text: "Привет! Срочный вопрос по проекту, ты у компьютера?",
                  id: "afk-friend-msg"
                });
                controller.setInspector({
                  title: "Входящее сообщение в ЛС",
                  action: "Макс отправил вам вопрос, пока вас нет на месте.",
                  benefit: "Бот моментально фиксирует сообщение и готовит вежливый автоответ."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: Бот вежливо отвечает собеседнику с защитой от спама...",
              delay: 4500,
              run: () => {
                controller.addMessage({
                  type: "out",
                  text: `
                    💤 <b>Я сейчас не у компьютера</b><br>
                    Причина: <i>Отошел на обед, вернусь через 20 минут</i><br>
                    Ушел: <i>только что</i><br><br>
                    <small style="color:#94a3b8;">Отвечу сразу, как только вернусь!</small>
                  `,
                  id: "afk-auto-reply"
                });
                controller.setInspector({
                  title: "Вежливый автоответ и анти-спам",
                  action: "Бот сообщил причину и время вашего ухода.",
                  benefit: "Умная защита от спама: бот ответит человеку только один раз и не будет надоедать при повторных сообщениях."
                });
              }
            }
          ]
        },
        {
          id: "unafk",
          name: "⚡ Авто-снятие при возвращении",
          chat: { name: "Рабочий чат 💼", status: "онлайн", avatar: "💼", tag: "Группа" },
          steps: [
            {
              desc: "Шаг 1 из 3: Режим AFK активен в фоновом режиме...",
              delay: 2800,
              run: () => {
                controller.setChatHeader({ name: "Рабочий чат 💼", status: "онлайн", avatar: "💼", tag: "Группа" });
                controller.addMessage({
                  type: "out",
                  text: "<i>[Режим AFK активен: бот считает время вашего отсутствия]</i>"
                });
                controller.setInspector({
                  title: "Фоновое ожидание",
                  action: "Юзербот отслеживает ваши действия без расхода батареи и трафика.",
                  benefit: "Вам не нужно беспокоиться о статусе — система готова к вашему возвращению."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Вы вернулись и написали любое сообщение в чат...",
              delay: 3000,
              run: () => {
                controller.addMessage({
                  type: "out",
                  text: "Всем привет, я вернулся! Продолжаем работу.",
                  id: "unafk-out-msg"
                });
                controller.setInspector({
                  title: "Первое сообщение после возвращения",
                  action: "Вы отправили обычное сообщение в любой диалог.",
                  benefit: "Вам не нужно вводить специальную команду для отключения AFK."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: Бот моментально снял статус AFK автоматически!",
              delay: 4500,
              run: () => {
                controller.addMessage({
                  type: "out",
                  text: `👋 <b>С возвращением!</b> Режим AFK автоматически отключен. Вы отсутствовали: <i>18 минут</i>.`
                });
                controller.setInspector({
                  title: "Автоматическое отключение",
                  action: "Юзербот сам снял статус AFK и подсчитал время отдыха.",
                  benefit: "Полная свобода: вернулись к переписке — бот мгновенно возобновил обычный режим."
                });
              }
            }
          ]
        }
      ]
    },

    // 5. CHAT MANAGER & DMUTE (modules/chat_manager.py & modules/dmute.py)
    chat_manager: {
      name: "Chat Manager & DMute",
      title: "Chat Manager — Молниеносная модерация и бесшумный мут",
      icon: "🛡️",
      badge: "🛡️ Супер-Админ",
      file: "modules/chat_manager.py & modules/dmute.py",
      commands: ".mute, .unmute, .dmute, .purge, .warn, .kick, .ban",
      config: 'dmute_delay_ms: 0, default_mute_time: "1h", max_warns: 3',
      install: ".ghinstall chat_manager",
      tabs: [
        {
          id: "dmute",
          name: "⚡ Бесшумный DMute (.dmute)",
          chat: { name: "Открытый Чат 👥", status: "150 участников", avatar: "👥", tag: "Группа" },
          steps: [
            {
              desc: "Шаг 1 из 3: Включаем скрытый DMute на спамера в ответ на его реплику...",
              delay: 3000,
              run: () => {
                controller.setChatHeader({ name: "Открытый Чат 👥", status: "150 участников", avatar: "👥", tag: "Группа" });
                controller.addMessage({
                  type: "in",
                  sender: "Спамер_99",
                  text: "Привет всем, оцените мою ссылку!"
                });
                controller.addMessage({
                  type: "out",
                  text: ".dmute",
                  id: "dmute-cmd-msg"
                });
                controller.setInspector({
                  title: "Активация режима невидимого мута",
                  action: "Вы пишете .dmute в ответ на сообщение нарушителя.",
                  benefit: "Нарушитель не получает системных уведомлений о муте и думает, что всё в порядке."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Спамер отправляет новую рекламу в чат...",
              delay: 3200,
              run: () => {
                controller.deleteMessage('[data-msg-id="dmute-cmd-msg"]');
                controller.addMessage({
                  type: "in",
                  sender: "Спамер_99",
                  text: "🚨 КУПИТЕ ДЕШЕВЫЕ КРИПТО-ТОКЕНЫ ПО ССЫЛКЕ t.me/scam_bot 🚨",
                  id: "spammer-bad-msg"
                });
                controller.setInspector({
                  title: "Попытка отправки спама",
                  action: "Нарушитель пытается засорить группу рекламой.",
                  benefit: "Юзербот реагирует моментально, перехватывая сообщение на лету."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: Сообщение моментально стирается за 40 миллисекунд!",
              delay: 4500,
              run: () => {
                controller.deleteMessage('[data-msg-id="spammer-bad-msg"]');
                controller.addMessage({
                  type: "out",
                  text: "🔇 <i>[DMute] Сообщение спамера моментально удалено (время реакции: 38 мс)</i>"
                });
                controller.setInspector({
                  title: "Мгновенное стирание",
                  action: "Сообщение исчезло так быстро, что остальные участники чата даже не успели его заметить.",
                  benefit: "Полная защита вашей группы от токсичных людей и спамеров без лишнего шума."
                });
              }
            }
          ]
        },
        {
          id: "mute",
          name: "⏳ Временный мут (.mute)",
          chat: { name: "Открытый Чат 👥", status: "150 участников", avatar: "👥", tag: "Группа" },
          steps: [
            {
              desc: "Шаг 1 из 2: Ограничиваем пользователя на 30 минут через .mute...",
              delay: 3000,
              run: () => {
                controller.setChatHeader({ name: "Открытый Чат 👥", status: "150 участников", avatar: "👥", tag: "Группа" });
                controller.addMessage({
                  type: "out",
                  text: ".mute 30m спам ссылками",
                  id: "mute-cmd-msg"
                });
                controller.setInspector({
                  title: "Временное ограничение",
                  action: "Команда .mute 30m выдает мут ровно на полчаса с указанием причины.",
                  benefit: "Вам не придется помнить о размуте — бот сам снимет ограничение по таймеру."
                });
              }
            },
            {
              desc: "Шаг 2 из 2: Бот подтверждает блокировку и запускает таймер...",
              delay: 4500,
              run: () => {
                controller.editMessage('[data-msg-id="mute-cmd-msg"]', "🔇 <b>Пользователь отправлен в мут на 30 минут.</b><br>Причина: <i>спам ссылками</i><br>Автоматический размут: <i>через 30 мин.</i>");
                controller.setInspector({
                  title: "Автоматический контроль времени",
                  action: "Нарушитель переведен в режим только для чтения.",
                  benefit: "Удобный порядок в чате без необходимости следить за временем вручную."
                });
              }
            }
          ]
        },
        {
          id: "purge",
          name: "🧹 Быстрая очистка (.purge)",
          chat: { name: "Открытый Чат 👥", status: "150 участников", avatar: "👥", tag: "Группа" },
          steps: [
            {
              desc: "Шаг 1 из 2: В чате скопился спам, пишем .purge 5...",
              delay: 3000,
              run: () => {
                controller.setChatHeader({ name: "Открытый Чат 👥", status: "150 участников", avatar: "👥", tag: "Группа" });
                for (let i = 1; i <= 3; i++) {
                  controller.addMessage({
                    type: "in",
                    sender: `Бот_Спамер_${i}`,
                    text: `Спам-сообщение #${i}`,
                    id: `spam-junk-${i}`
                  });
                }
                controller.addMessage({
                  type: "out",
                  text: ".purge 5",
                  id: "purge-cmd-msg"
                });
                controller.setInspector({
                  title: "Запуск быстрой очистки",
                  action: "Команда .purge 5 моментально выбирает последние сообщения для удаления.",
                  benefit: "Не нужно отмечать каждое сообщение галочкой вручную."
                });
              }
            },
            {
              desc: "Шаг 2 из 2: Все ненужные сообщения бесследно исчезают!",
              delay: 4500,
              run: () => {
                controller.deleteMessage('[data-msg-id="purge-cmd-msg"]');
                for (let i = 1; i <= 3; i++) {
                  controller.deleteMessage(`[data-msg-id="spam-junk-${i}"]`);
                }
                controller.addMessage({
                  type: "out",
                  text: "🧹 <b>Успешно очищено 5 сообщений!</b> (отчет удалится через 3 сек)"
                });
                controller.setInspector({
                  title: "Идеальная чистота в чате",
                  action: "Все спам-сообщения удалены пачкой в один момент.",
                  benefit: "Чат снова чист и опрятен всего за секунду."
                });
              }
            }
          ]
        }
      ]
    },

    // 6. AUTO FARM (modules/auto_farm.py)
    auto_farm: {
      name: "Auto Farm",
      title: "Auto Farm — Автоматический сбор наград и бонусов 24/7",
      icon: "🌾",
      badge: "🌾 Автофарм 24/7",
      file: "modules/auto_farm.py",
      commands: ".farm on, .farm off, .farm status",
      config: 'target_chat: "-1003724135016", interval_sec: 14400, command: "Собрать бонус"',
      install: ".ghinstall auto_farm",
      tabs: [
        {
          id: "loop",
          name: "🌾 Сбор наград по таймеру",
          chat: { name: "Игровой Бот 💎", status: "бот", avatar: "💎", tag: "Игровой бот" },
          steps: [
            {
              desc: "Шаг 1 из 3: Включаем автофарм командой .farm on...",
              delay: 3000,
              run: () => {
                controller.setChatHeader({ name: "Игровой Бот 💎", status: "бот", avatar: "💎", tag: "Игровой бот" });
                controller.addMessage({
                  type: "out",
                  text: ".farm on",
                  id: "farm-cmd-msg"
                });
                controller.setInspector({
                  title: "Запуск фонового автофарма",
                  action: "Включение автоматического таймера сбора ежедневных бонусов.",
                  benefit: "Бот будет сам забирать награды, пока вы спите, учитесь или работаете."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Юзербот сам отправляет команду сбора бонуса...",
              delay: 3200,
              run: () => {
                controller.addMessage({
                  type: "out",
                  text: "Собрать бонус",
                  id: "farm-bonus-msg"
                });
                controller.addMessage({
                  type: "in",
                  sender: "Игровой Бот",
                  text: "🎁 <b>Ежедневная награда получена!</b><br>Начислено: <b>+500 монет</b> и <b>+1 сундук</b>.<br>Следующая награда доступна через 4 часа."
                });
                controller.setInspector({
                  title: "Автоматическое получение награды",
                  action: "Юзербот отправил команду без вашего участия и забрал монеты.",
                  benefit: "Вы больше никогда не пропустите таймер ежедневного подарка."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: Проверяем статус работы через .farm status...",
              delay: 4500,
              run: () => {
                controller.addMessage({
                  type: "out",
                  text: ".farm status",
                  id: "farm-status-msg"
                });
                controller.addMessage({
                  type: "out",
                  text: `
                    🌾 <b>Автофарм активен:</b><br>
                    • Собрано наград за сегодня: <b>4</b><br>
                    • Следующий сбор через: <b>3 ч. 58 мин.</b><br>
                    • Целевой бот: @gem_game_bot
                  `
                });
                controller.setInspector({
                  title: "Прозрачная статистика",
                  action: "Команда .farm status показывает точное время до следующей отправки.",
                  benefit: "Удобно контролировать работу и настраивать интервалы под любую игру."
                });
              }
            }
          ]
        }
      ]
    },

    // 7. COMPLIMENTS & FUN (modules/compliments.py & modules/ily.py)
    compliments: {
      name: "Compliments & Fun",
      title: "Анимации LoveMagic, комплименты и UwU",
      icon: "💖",
      badge: "✨ Фан & Романтика",
      file: "modules/compliments.py & modules/ily.py",
      commands: ".ily, .cgirl, .cboy, .uwu, .tguy",
      config: 'hearts_speed: 0.3, uwu_stutter: True, trashguy_delay: 0.4',
      install: ".ghinstall compliments",
      tabs: [
        {
          id: "ily",
          name: "❤️ Анимация LoveMagic (.ily)",
          chat: { name: "Любимая 💖", status: "онлайн", avatar: "💖", tag: "ЛС" },
          steps: [
            {
              desc: "Шаг 1 из 4: Запуск инлайн-признания через .ilyi...",
              delay: 3000,
              run: () => {
                controller.setChatHeader({ name: "Любимая 💖", status: "онлайн", avatar: "💖", tag: "ЛС" });
                controller.addMessage({
                  type: "out",
                  text: `
                    <b>❤️‍🔥 Я хочу тебе сказать кое-что...</b><br>
                    <i>*********</i><br>
                    <div style="margin-top:8px;">
                      <button class="tg-inline-btn" style="color:#f43f5e; border-color:#f43f5e;">🧸 Open</button>
                    </div>
                  `,
                  id: "ily-cmd-msg"
                });
                controller.setInspector({
                  title: "Интригующее инлайн-послание",
                  action: "Отправка инлайн-сообщения со скрытым текстом и интерактивной кнопкой открытия 🧸 Open.",
                  benefit: "Собеседник видит красивое загадочное послание и нажимает на кнопку."
                });
              }
            },
            {
              desc: "Шаг 2 из 4: Запуск большого 9х9 сердца LoveMagic из TikTok...",
              delay: 3200,
              run: () => {
                controller.editMessage('[data-msg-id="ily-cmd-msg"]', `
                  <div class="tg-lovemagic-pre">🤍🤍🤍🤍🤍🤍🤍🤍🤍
🤍🤍❤️❤️🤍❤️❤️🤍🤍
🤍❤️❤️❤️❤️❤️❤️❤️🤍
🤍❤️❤️❤️❤️❤️❤️❤️🤍
🤍❤️❤️❤️❤️❤️❤️❤️🤍
🤍🤍❤️❤️❤️❤️❤️🤍🤍
🤍🤍🤍❤️❤️❤️🤍🤍🤍
🤍🤍🤍🤍❤️🤍🤍🤍🤍
🤍🤍🤍🤍🤍🤍🤍🤍🤍</div>
                `);
                controller.setInspector({
                  title: "Культовая TikTok-анимация",
                  action: "Появляется пиксельное сердце 9х9 из эмодзи, как в трендовых видео TikTok.",
                  benefit: "Анимация привлекает всё внимание и выглядит как настоящее волшебство прямо в чате."
                });
              }
            },
            {
              desc: "Шаг 3 из 4: Сердце переливается спектром неоновых цветов...",
              delay: 3200,
              run: () => {
                controller.editMessage('[data-msg-id="ily-cmd-msg"]', `
                  <div class="tg-lovemagic-pre">🤍🤍🤍🤍🤍🤍🤍🤍🤍
🤍🤍💙💙🤍💙💙🤍🤍
🤍💙💙💙💙💙💙💙🤍
🤍💙💙💙💙💙💙💙🤍
🤍💙💙💙💙💙💙💙🤍
🤍🤍💙💙💙💙💙🤍🤍
🤍🤍🤍💙💙💙🤍🤍🤍
🤍🤍🤍🤍💙🤍🤍🤍🤍
🤍🤍🤍🤍🤍🤍🤍🤍🤍</div>
                `);
                controller.setInspector({
                  title: "Плавная смена цветов",
                  action: "Сердце сменяет цвета: красный, оранжевый, желтый, синий, фиолетовый...",
                  benefit: "Динамическая смена оттенков завораживает собеседника."
                });
              }
            },
            {
              desc: "Шаг 4 из 4: Сердце сжимается и раскрывается теплое признание!",
              delay: 4500,
              run: () => {
                controller.editMessage('[data-msg-id="ily-cmd-msg"]', `
                  <div style="font-size:1.15rem; font-weight:700; margin-bottom:10px;">❤️ Ты самая лучшая! ❤️</div>
                  <div>
                    <button class="tg-inline-btn" style="color:#ec4899; border-color:#ec4899;">💔 Хочу также!</button>
                  </div>
                `);
                controller.setInspector({
                  title: "Финальное признание с инлайн-кнопкой",
                  action: "Сердце сжимается до одиночного символа и по словам раскрывает ваше признание с кнопкой «💔 Хочу также!».",
                  benefit: "Идеально подходит для признаний в любви, романтики и поздравлений любимого человека."
                });
              }
            }
          ]
        },
        {
          id: "cgirl",
          name: "💬 Комплименты (.cgirl)",
          chat: { name: "Алина 🌸", status: "онлайн", avatar: "🌸", tag: "ЛС" },
          steps: [
            {
              desc: "Шаг 1 из 2: Отправка команды .cgirl Алина...",
              delay: 3000,
              run: () => {
                controller.setChatHeader({ name: "Алина 🌸", status: "онлайн", avatar: "🌸", tag: "ЛС" });
                controller.addMessage({
                  type: "out",
                  text: ".cgirl Алина",
                  id: "cgirl-cmd-msg"
                });
                controller.setInspector({
                  title: "Подбор персонального комплимента",
                  action: "Бот выбирает искренний текст из базы более 120 вариантов.",
                  benefit: "Вам не нужно ломать голову над красивыми словами — генератор сделает всё сам."
                });
              }
            },
            {
              desc: "Шаг 2 из 2: Сообщение превращается в душевный комплимент!",
              delay: 4500,
              run: () => {
                controller.editMessage('[data-msg-id="cgirl-cmd-msg"]', "✨ <b>Алина</b>, ты настоящая находка в этом мире. Твой смех — это музыка для ушей, и ты освещаешь даже самые серые дни! 💖");
                controller.setInspector({
                  title: "Идеальный комплимент готов",
                  action: "Сообщение на лету отредактировано на персонализированный комплимент.",
                  benefit: "Есть команды .cgirl для девушек и .cboy для парней."
                });
              }
            }
          ]
        },
        {
          id: "uwu",
          name: "🌸 UwU Mode (.uwu)",
          chat: { name: "Аниме Чат ✨", status: "онлайн", avatar: "✨", tag: "Группа" },
          steps: [
            {
              desc: "Шаг 1 из 3: Включаем UwU режим через .uwu...",
              delay: 3000,
              run: () => {
                controller.setChatHeader({ name: "Аниме Чат ✨", status: "онлайн", avatar: "✨", tag: "Группа" });
                controller.addMessage({
                  type: "out",
                  text: ".uwu",
                  id: "uwu-cmd-msg"
                });
                controller.setInspector({
                  title: "Включение милого режима",
                  action: "Активация режима автоматической стилизации реплик.",
                  benefit: "Все ваши исходящие сообщения будут автоматически становиться милыми."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Пишем обычное повседневное сообщение...",
              delay: 3000,
              run: () => {
                controller.editMessage('[data-msg-id="uwu-cmd-msg"]', "🌸 <b>UwU режим:</b> ВКЛЮЧЕН ✅");
                controller.addMessage({
                  type: "out",
                  text: "Привет всем, пойдем сегодня гулять в парк?",
                  id: "uwu-trans-msg"
                });
                controller.setInspector({
                  title: "Обычный текст в чат",
                  action: "Вы отправляете самую обычную фразу.",
                  benefit: "Вам не нужно вручную подбирать каомодзи и смайлики."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: Текст на лету превращается в кавайную реплику!",
              delay: 4500,
              run: () => {
                controller.editMessage('[data-msg-id="uwu-trans-msg"]', "п-п-привееет всем (⁄ ⁄•⁄ω⁄•⁄ ⁄) *поджимает ушки* пойдем сегодня гуляяять в п-парк? kyaa~ 💕");
                controller.setInspector({
                  title: "Кавайное преображение",
                  action: "Добавлено милое заикание, каомодзи и эмодзи.",
                  benefit: "Забавный способ повеселиться с друзьями в беседе."
                });
              }
            }
          ]
        },
        {
          id: "tguy",
          name: "🗑 TrashGuy (.tguy)",
          chat: { name: "Рабочий чат 💬", status: "онлайн", avatar: "💬", tag: "Чат" },
          steps: [
            {
              desc: "Шаг 1 из 4: Запуск уборщика через .tguy проблемы...",
              delay: 2500,
              run: () => {
                controller.setChatHeader({ name: "Рабочий чат 💬", status: "онлайн", avatar: "💬", tag: "Чат" });
                controller.addMessage({
                  type: "out",
                  text: ".tguy проблемы",
                  id: "tguy-cmd-msg"
                });
                controller.setInspector({
                  title: "Вызов уборщика TrashGuy",
                  action: "Вы вводите .tguy проблемы для выбрасывания любого слова или фразы.",
                  benefit: "Бот вызывает забавного ASCII-человечка, который шаг за шагом унесет всё в мусорный бак."
                });
              }
            },
            {
              desc: "Шаг 2 из 4: Уборщик выходит к слову...",
              delay: 3000,
              run: () => {
                controller.editMessage('[data-msg-id="tguy-cmd-msg"]', "⏳ <i>*Вызываю уборщика...*</i>");
                setTimeout(() => {
                  controller.editMessage('[data-msg-id="tguy-cmd-msg"]', '<div class="tg-trashguy-box">🗑        (&gt; ^_^)&gt;  проблемы</div>');
                }, 1200);
                controller.setInspector({
                  title: "Уборщик идет за мусором",
                  action: "Человечек (> ^_^)> шагает от мусорного бака навстречу буквам.",
                  benefit: "Пошаговая ностальгическая ASCII-анимация прямо в Telegram."
                });
              }
            },
            {
              desc: "Шаг 3 из 4: Уборщик забирает буквы и уносит их в корзину...",
              delay: 3200,
              run: () => {
                controller.editMessage('[data-msg-id="tguy-cmd-msg"]', '<div class="tg-trashguy-box">🗑    п&lt;(^_^ &lt;)      роблемы</div>');
                setTimeout(() => {
                  controller.editMessage('[data-msg-id="tguy-cmd-msg"]', '<div class="tg-trashguy-box">🗑п&lt;(^_^ &lt;)          роблемы</div>');
                }, 900);
                setTimeout(() => {
                  controller.editMessage('[data-msg-id="tguy-cmd-msg"]', '<div class="tg-trashguy-box">🗑    р&lt;(^_^ &lt;)      облемы</div>');
                }, 1800);
                controller.setInspector({
                  title: "Перенос букв в мусорный бак",
                  action: "Человечек захватывает каждую букву <(^_^ <) и перетаскивает прямо в корзину 🗑.",
                  benefit: "Полное соответствие пошаговому алгоритму модуля modules/trashguy.py."
                });
              }
            },
            {
              desc: "Шаг 4 из 4: Все проблемы выброшены в мусор!",
              delay: 4500,
              run: () => {
                controller.editMessage('[data-msg-id="tguy-cmd-msg"]', '<div class="tg-trashguy-box">🗑 \\ (•◡•) / 🗑<br>&nbsp;&nbsp;&nbsp;&nbsp;<b>Я закончил!</b></div>');
                controller.setInspector({
                  title: "Уборка окончена!",
                  action: "Слово полностью утилизировано. Человечек радостно победно поднимает руки: «🗑 \\ (•◡•) / 🗑 Я закончил!»",
                  benefit: "Отличный способ разрядить напряженную беседу или посмеяться в общем чате."
                });
              }
            }
          ]
        }
      ]
    },

    // 8. TAGALL (modules/tagall.py)
    tagall: {
      name: "TagAll",
      title: "TagAll — Массовый призыв участников с защитой от бана",
      icon: "📣",
      badge: "📣 Оповещения",
      file: "modules/tagall.py",
      commands: ".tagall [текст]",
      config: 'timeout: 2.0, default_message: "@all", delete_after: False',
      install: ".ghinstall tagall",
      tabs: [
        {
          id: "tag",
          name: "📣 Безопасный сбор участников",
          chat: { name: "Игровая Конфа 🎮", status: "48 участников", avatar: "🎮", tag: "Группа" },
          steps: [
            {
              desc: "Шаг 1 из 3: Отправка команды .tagall Общий сбор в войсе...",
              delay: 3000,
              run: () => {
                controller.setChatHeader({ name: "Игровая Конфа 🎮", status: "48 участников", avatar: "🎮", tag: "Группа" });
                controller.addMessage({
                  type: "out",
                  text: ".tagall Общий сбор в войсе!",
                  id: "tagall-cmd-msg"
                });
                controller.setInspector({
                  title: "Запуск призыва участников",
                  action: "Отправка команды для созыва всех участников чата.",
                  benefit: "Команда сама удалится, чтобы не засорять переписку."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Юзербот отмечает участников порциями по 5 человек...",
              delay: 3400,
              run: () => {
                controller.deleteMessage('[data-msg-id="tagall-cmd-msg"]');
                controller.addMessage({
                  type: "out",
                  text: `
                    🧚‍♀️ <b>Отмечаю участников чата...</b><br>
                    <div style="margin-top:6px;">
                      <button class="tg-inline-btn" style="color:#f87171;">🚫 Отмена</button>
                    </div>
                  `,
                  id: "tagall-inline-msg"
                });
                controller.addMessage({
                  type: "out",
                  text: "Общий сбор в войсе! <span style='color:#38bdf8;'>@alex @sergey @anna @dmitry @elena</span>"
                });
                controller.setInspector({
                  title: "Безопасная отправка пачками",
                  action: "Участники тегаются по 5 человек с паузой 2 секунды. Есть кнопка отмены.",
                  benefit: "Защита вашего аккаунта от спам-блокировок Telegram (FloodWait)."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: Все участники успешно оповещены!",
              delay: 4500,
              run: () => {
                controller.editMessage('[data-msg-id="tagall-inline-msg"]', "✅ <b>Все участники чата успешно оповещены!</b>");
                controller.setInspector({
                  title: "Призыв завершен",
                  action: "Все участники получили персональное уведомление о сборе.",
                  benefit: "Никто не пропустит важный сбор или начало игры."
                });
              }
            }
          ]
        }
      ]
    },

    // 9. SPAM (modules/spam.py)
    spam: {
      name: "Spam",
      title: "Spam — Контролируемый спам сообщениями",
      icon: "⚡",
      badge: "⚡ Скорость",
      file: "modules/spam.py",
      commands: ".spam [кол-во] [текст], .stopspam",
      config: 'safe_delay: 0.3, max_limit: 100',
      install: ".ghinstall spam",
      tabs: [
        {
          id: "spam",
          name: "⚡ Быстрая отправка сообщений",
          chat: { name: "Друг 💤", status: "онлайн", avatar: "💤", tag: "ЛС" },
          steps: [
            {
              desc: "Шаг 1 из 3: Запуск .spam 4 Просыпайся!...",
              delay: 2600,
              run: () => {
                controller.setChatHeader({ name: "Друг 💤", status: "онлайн", avatar: "💤", tag: "ЛС" });
                controller.addMessage({
                  type: "out",
                  text: ".spam 4 Просыпайся, мы опаздываем!",
                  id: "spam-cmd-msg"
                });
                controller.setInspector({
                  title: "Контролируемый спам",
                  action: "Запуск быстрой отправки 4 одинаковых реплик.",
                  benefit: "Помогает срочно разбудить или привлечь внимание друга."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Сообщения отправляются с безопасной паузой...",
              delay: 3000,
              run: () => {
                controller.deleteMessage('[data-msg-id="spam-cmd-msg"]');
                for (let i = 1; i <= 3; i++) {
                  controller.addMessage({
                    type: "out",
                    text: `Просыпайся, мы опаздываем! (${i}/4)`
                  });
                }
                controller.setInspector({
                  title: "Безопасная задержка 0.3 сек",
                  action: "Сообщения уходят быстро, но с небольшой паузой.",
                  benefit: "Гарантирует, что Telegram не выдаст временную блокировку за слишком частые запросы."
                });
              }
            },
            {
              desc: "Шаг 3 из 3: При необходимости можно моментально остановить через .stopspam!",
              delay: 4500,
              run: () => {
                controller.addMessage({
                  type: "out",
                  text: "Просыпайся, мы опаздываем! (4/4)"
                });
                controller.addMessage({
                  type: "in",
                  sender: "Друг",
                  text: "Всё, встаю, не спамь! 😂"
                });
                controller.setInspector({
                  title: "Цель достигнута",
                  action: "Собеседник обратил внимание и ответил.",
                  benefit: "В любой момент можно экстренно остановить спам командой .stopspam."
                });
              }
            }
          ]
        }
      ]
    },

    // 10. TYPEWRITER (modules/type.py)
    type: {
      name: "Typewriter",
      title: "Typewriter — Живой эффект печатной машинки",
      icon: "⌨️",
      badge: "✨ Анимации",
      file: "modules/type.py",
      commands: ".type [текст]",
      config: 'speed: 0.15, cursor: "▒"',
      install: ".ghinstall type",
      tabs: [
        {
          id: "type",
          name: "⌨️ Набор текста на лету",
          chat: { name: "Личный чат 🖥️", status: "онлайн", avatar: "🖥️", tag: "Чат" },
          steps: [
            {
              desc: "Шаг 1 из 3: Ввод команды .type Загрузка ядра...",
              delay: 2400,
              run: () => {
                controller.setChatHeader({ name: "Личный чат 🖥️", status: "онлайн", avatar: "🖥️", tag: "Чат" });
                controller.addMessage({
                  type: "out",
                  text: ".type Загрузка модулей завершена...",
                  id: "type-msg"
                });
                controller.setInspector({
                  title: "Запуск печатной машинки",
                  action: "Ввод текста с командой .type.",
                  benefit: "Создает крутой эффект хакерского терминала или живого набора текста."
                });
              }
            },
            {
              desc: "Шаг 2 из 3: Текст печатается буква за буквой с мигающим курсором...",
              delay: 2400,
              run: () => {
                controller.editMessage('[data-msg-id="type-msg"]', "Загрузка модулей ▒");
              }
            },
            {
              desc: "Шаг 3 из 3: Финальный текст готов!",
              delay: 4500,
              run: () => {
                controller.editMessage('[data-msg-id="type-msg"]', "Загрузка модулей завершена. Все системы активны! ✅");
                controller.setInspector({
                  title: "Текст полностью напечатан",
                  action: "Курсор исчезает, и отображается финальный текст.",
                  benefit: "Красивая визуальная фишка для эффектных сообщений в чатах."
                });
              }
            }
          ]
        }
      ]
    }
  };

  // Карта алиасов (команда -> модуль)
  const ALIAS_MAP = {
    'yamusic': 'yamusic',
    'ynow': 'yamusic',
    'ybio': 'yamusic',
    'ynowt': 'yamusic',
    'ylike': 'yamusic',
    'yunlike': 'yamusic',
    'yguide': 'yamusic',
    'yset': 'yamusic',
    'dmute': 'chat_manager',
    'ily': 'compliments',
    'uwu': 'compliments',
    'uwu_mode': 'compliments',
    'tguy': 'compliments',
    'trashguy': 'compliments',
    'cgirl': 'compliments',
    'cboy': 'compliments',
    'tictactoe': 'tictactoe',
    'ttt': 'tictactoe',
    'farm': 'auto_farm',
    'ai': 'gemini',
    'gemini_rules': 'gemini',
    'onetime': 'nekospy',
    'pmspy': 'nekospy'
  };

  // Карта соответствия команд конкретным вкладкам сценариев
  const TAB_ALIAS_MAP = {
    'ynow': 'banner',
    'banner': 'banner',
    'ybio': 'bio',
    'bio': 'bio',
    'ynowt': 'download',
    'download': 'download',
    'ylike': 'like',
    'like': 'like',
    'ily': 'ily',
    'cgirl': 'cgirl',
    'cboy': 'cgirl',
    'uwu': 'uwu',
    'uwu_mode': 'uwu',
    'tguy': 'tguy',
    'trashguy': 'tguy',
    'dmute': 'dmute',
    'mute': 'mute',
    'purge': 'purge',
    'onetime': 'onetime',
    'pmspy': 'pmspy',
    'pmdelete': 'pmdelete',
    'vision': 'vision',
    'rules': 'rules',
    'ai': 'ask',
    'gemini_rules': 'rules',
    'ttt': 'game',
    'tictactoe': 'game'
  };

  function stopPlayback() {
    if (stepTimer) {
      clearTimeout(stepTimer);
      stepTimer = null;
    }
  }

  function executeStep(stepIndex) {
    stopPlayback();
    const mod = MODULE_SIMULATIONS[currentModuleKey];
    if (!mod || !mod.tabs || !mod.tabs[currentTabIdx]) return;
    const tab = mod.tabs[currentTabIdx];
    const steps = tab.steps;
    if (stepIndex >= steps.length) {
      stepIndex = 0;
      chatBody.innerHTML = '';
    }

    currentStepIdx = stepIndex;
    const step = steps[stepIndex];

    // Обновляем шкалу прогресса и счетчик
    progressBar.style.width = `${((stepIndex + 1) / steps.length) * 100}%`;
    stepCounter.textContent = `${stepIndex + 1} / ${steps.length}`;
    stepDesc.textContent = step.desc;

    // Выполняем шаг симуляции
    step.run();

    // Если плеер активен — планируем следующий шаг
    if (isPlaying) {
      stepTimer = setTimeout(() => {
        executeStep(stepIndex + 1);
      }, step.delay || 3500);
    }
  }

  function loadTab(tabIndex) {
    stopPlayback();
    currentTabIdx = tabIndex;
    currentStepIdx = 0;
    activeGame = null;
    chatBody.innerHTML = '';

    const mod = MODULE_SIMULATIONS[currentModuleKey];
    if (!mod || !mod.tabs || !mod.tabs[tabIndex]) return;
    const tab = mod.tabs[tabIndex];

    // Обновляем визуальный активный статус табов
    tabsList.querySelectorAll('.mod-tab-btn').forEach((btn, idx) => {
      btn.classList.toggle('active', idx === tabIndex);
    });

    // Устанавливаем шапку чата
    controller.setChatHeader(tab.chat);

    // Запускаем 1-й шаг
    executeStep(0);
  }

  function loadModule(modKey, preferredTabId = null) {
    stopPlayback();
    // Проверяем алиасы
    const resolvedKey = MODULE_SIMULATIONS[modKey] ? modKey : (ALIAS_MAP[modKey] || 'nekospy');
    currentModuleKey = resolvedKey;
    const mod = MODULE_SIMULATIONS[resolvedKey];
    if (!mod) return;

    // Заполняем данные шапки
    iconEl.textContent = mod.icon;
    catBadgeEl.textContent = mod.badge;
    srcFileEl.innerHTML = `<code id="modSrcFileName">${mod.file}</code>`;
    titleEl.textContent = mod.title;
    installBtn.setAttribute('data-copy', mod.install);
    installCmdText.textContent = mod.install;
    quickInstallBtn.setAttribute('data-copy', mod.install);
    quickInstallName.textContent = mod.name.toLowerCase();
    inspectorFile.textContent = mod.file;
    infoCmds.textContent = mod.commands;
    infoConfig.textContent = mod.config;

    // Генерируем табы
    tabsList.innerHTML = '';
    let targetTabIdx = 0;
    const tabPref = preferredTabId || TAB_ALIAS_MAP[modKey] || modKey;

    mod.tabs.forEach((tab, idx) => {
      const tabBtn = document.createElement('button');
      tabBtn.className = `mod-tab-btn ${idx === 0 ? 'active' : ''}`;
      tabBtn.textContent = tab.name;
      tabBtn.addEventListener('click', () => {
        loadTab(idx);
      });
      tabsList.appendChild(tabBtn);

      if (tabPref && (tab.id === tabPref || tab.id.includes(tabPref) || tabPref.includes(tab.id))) {
        targetTabIdx = idx;
      }
    });

    loadTab(targetTabIdx);
  }

  openModuleModal = function(modKey, preferredTabId = null) {
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    isPlaying = true;
    playPauseIcon.textContent = '⏸';
    playPauseText.textContent = 'Пауза';
    loadModule(modKey, preferredTabId);
  };

  closeModuleModal = function() {
    stopPlayback();
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  // События кнопок модального окна
  closeBtn.addEventListener('click', closeModuleModal);
  backdrop.addEventListener('click', closeModuleModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModuleModal();
    }
  });

  playPauseBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    if (isPlaying) {
      playPauseIcon.textContent = '⏸';
      playPauseText.textContent = 'Пауза';
      executeStep(currentStepIdx + 1);
    } else {
      stopPlayback();
      playPauseIcon.textContent = '▶';
      playPauseText.textContent = 'Пуск';
    }
  });

  restartBtn.addEventListener('click', () => {
    loadTab(currentTabIdx);
  });

  // Привязываем клики по карточкам убийственных фич (.killer-card)
  document.querySelectorAll('.killer-card').forEach(card => {
    const mod = card.getAttribute('data-module');
    if (!mod) return;

    card.addEventListener('click', (e) => {
      if (e.target.closest('.copy-btn')) return;
      openModuleModal(mod);
    });
  });

  // Привязываем клики по кнопкам демо
  document.querySelectorAll('.killer-demo-btn, [data-open-module]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const mod = btn.getAttribute('data-open-module') || btn.getAttribute('data-module');
      if (mod) openModuleModal(mod);
    });
  });
}

