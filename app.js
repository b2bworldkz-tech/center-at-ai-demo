// Данные программ и интерактивная логика демо-сайта в стиле Center AT

const PROGRAMS = [
  {
    id: 'ai-literacy-cycle',
    shortLabel: 'Флагман · Практический цикл для команды',
    category: 'ИИ и автоматизация',
    catalogCategory: 'Процессы',
    badge: 'Новое · Под узкое горлышко бизнеса',
    title: 'Корпоративная AI-грамотность и автоматизация рабочих задач',
    lead: 'Мы не обучаем ИИ ради ИИ. Сначала анализируем узкое горлышко вашего бизнеса, а затем в формате практического цикла с наставничеством помогаем сотрудникам решить его своими руками — чтобы компания росла силами команды.',
    image: './assets/ai-team-workshop.jpg',
    imageAlt: 'Корпоративный воркшоп по AI-грамотности и автоматизации процессов',
    meta: {
      date: 'По запросу',
      duration: 'От 12–16 ч. (цикл занятий)',
      format: 'Очно или онлайн · под задачи компании',
      price: 'Рассчитывается после консультации'
    },
    sections: [
      {
        num: '01',
        title: 'Для каких команд и сотрудников',
        preview: 'Сотрудникам офисных и профильных отделов, линейным руководителям и специалистам, работающим с документами, клиентами, аналитикой и коммуникациями.',
        html: `
          <p>Программа проектируется под состав конкретной группы и подходит компаниям из разных отраслей — от B2B-услуг и образования до производства, продаж и администрирования.</p>
          <ul>
            <li><strong>Офисные и операционные команды:</strong> работа с документами, письмами, регламентами, таблицами и отчётностью.</li>
            <li><strong>Руководители отделов и проектные менеджеры:</strong> ускорение планирования, аналитики, подготовки презентаций и контроля задач.</li>
            <li><strong>Профильные специалисты (маркетинг, продажи, HR, обучение):</strong> внедрение ИИ в ежедневные рабочие сценарии без привлечения программистов.</li>
          </ul>
        `
      },
      {
        num: '02',
        title: 'Какие задачи бизнеса решает обучение',
        preview: 'Мы не внедряем ИИ ради галочки. Работаем от цели: находим узкое горлышко в процессах и помогаем вашей команде расшить его с помощью ИИ.',
        html: `
          <p>У разных компаний принципиально разные задачи: образовательному центру нужны одни AI-решения, крупной логистической компании — другие, сети фитнес-центров — третьи. Поэтому мы отталкиваемся не от списка нейросетей, а от вашей бизнес-цели:</p>
          <ul>
            <li><strong>Диагностика и расшивка узкого горлышка:</strong> определяем, где именно теряются скорость, ресурсы или качество, и строим обучение вокруг этой конкретной задачи.</li>
            <li><strong>Вовлечение команды + роль наставников:</strong> сотрудники не получают навязанный «чёрный ящик», а вместе с нами как наставниками сами создают рабочие AI-решения под свои процессы.</li>
            <li><strong>Рост компании руками команды:</strong> после цикла компетенция остаётся внутри бизнеса — команда умеет самостоятельно находить и автоматизировать новые рутинные участки.</li>
            <li><strong>Единые стандарты и безопасность:</strong> правила работы с корпоративными данными, проверка фактов и исключение утечек.</li>
          </ul>
        `
      },
      {
        num: '03',
        title: 'Какой результат получает компания',
        preview: 'Не разовое знакомство с инструментами, а внедрённые на рабочих местах сценарии, библиотека промптов компании и обученная команда.',
        html: `
          <p>По итогам цикла занятий компания получает конкретные прикладные артефакты:</p>
          <ul>
            <li><strong>Библиотека рабочих промптов и шаблонов</strong> под ключевые процессы каждого отдела-участника.</li>
            <li><strong>Настроенные ИИ-ассистенты</strong> для типовых рабочих задач (проверка документов, подготовка отчётов, обучение новичков, ответы клиентам).</li>
            <li><strong>Собранные мини-автоматизации и рабочие цепочки</strong>, созданные сотрудниками прямо в ходе практикумов.</li>
            <li><strong>Корпоративная памятка по безопасному использованию ИИ</strong> и сертификаты о прохождении программы для участников.</li>
          </ul>
        `
      },
      {
        num: '04',
        title: 'Программа и адаптация под компанию',
        preview: 'Модульный конструктор: базовое ядро AI-грамотности + отраслевые практические модули под задачи вашего бизнеса.',
        html: `
          <p>Программа не является шаблонной: до старта проводится короткая диагностика процессов компании, после чего собирается индивидуальный цикл занятий из нужных модулей.</p>
          <div class="module-grid">
            <div class="module-box">
              <div class="module-box__head">
                <span class="module-box__title">Модуль 1. Базовая AI-грамотность и правила безопасности</span>
                <span class="module-box__tag">Базовое ядро</span>
              </div>
              <p>Как устроены современные ИИ-инструменты (ChatGPT, Claude, Gemini и аналоги), логика постановки задач (промпт-инжиниринг), проверка качества ответов и корпоративная безопасность данных.</p>
            </div>
            <div class="module-box">
              <div class="module-box__head">
                <span class="module-box__title">Модуль 2. Ежедневная эффективность: документы, таблицы, коммуникации</span>
                <span class="module-box__tag">Практикум</span>
              </div>
              <p>Автоматизация подготовки писем, договоров, отчётов, презентаций, расшифровки совещаний и анализа таблиц на реальных материалах компании.</p>
            </div>
            <div class="module-box">
              <div class="module-box__head">
                <span class="module-box__title">Модуль 3. Отраслевые решения и ИИ-ассистенты под процессы</span>
                <span class="module-box__tag">Кастомизация</span>
              </div>
              <p>Сборка собственных корпоративных ассистентов под регламенты и базу знаний компании. Адаптируется под отрасль: B2B-услуги, образование, продажи, HR, операционное управление.</p>
            </div>
            <div class="module-box">
              <div class="module-box__head">
                <span class="module-box__title">Модуль 4. Прикладная автоматизация без кода и защита кейсов</span>
                <span class="module-box__tag">Внедрение</span>
              </div>
              <p>Связывание ИИ с таблицами, почтой, мессенджерами и CRM (no-code сценарии). Защита рабочих решений сотрудников перед руководством и план дальнейшего развития.</p>
            </div>
          </div>
        `
      },
      {
        num: '05',
        title: 'Как проходит корпоративное обучение',
        preview: 'Цикл встреч в формате обучения и наставничества: поиск узкого горлышка → программа под цель → совместное внедрение руками сотрудников.',
        html: `
          <ul>
            <li><strong>Шаг 1. Анализ узкого горлышка и цели (1–2 дня):</strong> интервью с руководителем и разбор реальных рабочих процессов, где ИИ даст максимальный эффект именно в вашей отрасли.</li>
            <li><strong>Шаг 2. Индивидуальный цикл под задачу:</strong> утверждение модулей, графика и целевых метрик — без лишней теории ради теории.</li>
            <li><strong>Шаг 3. Практический цикл с наставничеством (2–4 недели или интенсив):</strong> лекции и практикумы очно или онлайн. Между встречами сотрудники пробуют решения на реальных рабочих задачах, а мы как наставники помогаем докрутить их до результата.</li>
            <li><strong>Шаг 4. Защита решений и закрепление в команде:</strong> команда представляет собранные AI-инструменты руководству — навыки и решения остаются внутри компании и работают на её рост.</li>
          </ul>
        `
      },
      {
        num: '06',
        title: 'Частые вопросы корпоративных заказчиков',
        preview: 'Безопасность корпоративных данных, разный уровень подготовки сотрудников, выбор инструментов и формат проведения.',
        html: `
          <div class="faq-list">
            <div class="faq-item">
              <strong>Нужна ли сотрудникам техническая подготовка или умение программировать?</strong>
              <p>Нет. Обучение построено на понятном бизнес-языке для обычных пользователей ПК. Сложные инструменты разбираются через простые пошаговые задания на рабочих задачах.</p>
            </div>
            <div class="faq-item">
              <strong>Как решается вопрос конфиденциальности и безопасности данных?</strong>
              <p>Уже на первом занятии команда получает чёткий регламент: какие данные можно передавать в ИИ, как обезличивать документы и какие корпоративные настройки приватности использовать.</p>
            </div>
            <div class="faq-item">
              <strong>Подойдёт ли программа под нашу специфическую отрасль?</strong>
              <p>Да, в этом главное отличие программы: мы заранее изучаем вашу сферу (образование, B2B-услуги, производство, ритейл и др.) и строим практику на реальных процессах вашей компании.</p>
            </div>
            <div class="faq-item">
              <strong>Можно ли провести обучение очно в нашем офисе?</strong>
              <p>Да, мы проводим корпоративные циклы как в очном формате (Алматы, Астана и с выездом по Казахстану), так и онлайн для распределённых команд.</p>
            </div>
          </div>
        `
      },
      {
        num: '07',
        title: 'Как получить коммерческое предложение',
        preview: 'Оставьте заявку — уточним задачи компании, состав группы и формат, после чего подготовим индивидуальную программу и расчёт.',
        html: `
          <p>Нажмите «Получить коммерческое предложение» или пройдите короткий подбор программы в соседней вкладке. В течение 1 рабочего дня мы свяжемся с вами, уточним отрасль, количество участников и желаемый формат, и подготовим индивидуальное предложение со сроками и стоимостью.</p>
        `
      }
    ]
  },
  {
    id: 'ai-executives',
    shortLabel: 'Входной · Для руководителей',
    category: 'ИИ и автоматизация',
    catalogCategory: 'Персонал',
    badge: 'Новое · Стратегический интенсив',
    title: 'ИИ для руководителей: стратегия внедрения и быстрые эффекты в бизнесе',
    lead: 'Практическая сессия для собственников и топ-менеджмента. Определяем, в каких процессах вашей компании ИИ даст измеримый эффект уже в ближайшие 30 дней, и формируем дорожную карту обучения команды.',
    image: './assets/ai-executives.jpg',
    imageAlt: 'Руководители обсуждают стратегию внедрения ИИ и аналитику',
    meta: {
      date: 'По запросу',
      duration: '4–8 ч. (1 день)',
      format: 'Очно или онлайн · для управленческой команды',
      price: 'Рассчитывается после консультации'
    },
    sections: [
      {
        num: '01',
        title: 'Для каких команд и сотрудников',
        preview: 'Собственникам бизнеса, генеральным директорам, руководителям подразделений и директорам по развитию.',
        html: `
          <ul>
            <li><strong>Собственники и CEO:</strong> понимание реальных возможностей и ограничений ИИ без маркетингового шума.</li>
            <li><strong>Руководители функциональных блоков (коммерция, операционка, HR, финансы):</strong> поиск точек роста эффективности в своих отделах.</li>
          </ul>
        `
      },
      {
        num: '02',
        title: 'Какие задачи бизнеса решает интенсив',
        preview: 'Помогает избежать хаотичных экспериментов и сфокусировать ресурсы на процессах с быстрой окупаемостью.',
        html: `
          <ul>
            <li>Приоритизация процессов компании, где ИИ реально экономит время и бюджет.</li>
            <li>Использование ИИ руководителем для аналитики, подготовки стратегий, анализа конкурентов и управленческих решений.</li>
            <li>Оценка рисков: информационная безопасность, качество данных, сопротивление сотрудников изменениям.</li>
          </ul>
        `
      },
      {
        num: '03',
        title: 'Какой результат получает компания',
        preview: 'Карта приоритетных AI-сценариев вашей компании, личные инструменты руководителя и план обучения персонала.',
        html: `
          <ul>
            <li><strong>Карта 5–10 приоритетных точек внедрения ИИ</strong> в ваших подразделениях с оценкой эффекта и сложности.</li>
            <li><strong>Набор управленческих AI-инструментов</strong> для личной эффективности руководителя.</li>
            <li><strong>Дорожная карта на 60–90 дней:</strong> кого обучать в первую очередь и по какой программе.</li>
          </ul>
        `
      },
      {
        num: '04',
        title: 'Программа и адаптация под компанию',
        preview: '3 практических блока: управленческая картина ИИ, аудит процессов вашей компании, план внедрения.',
        html: `
          <div class="module-grid">
            <div class="module-box">
              <div class="module-box__head">
                <span class="module-box__title">Блок 1. Где ИИ реально зарабатывает и экономит деньги в МСБ и корпорациях</span>
                <span class="module-box__tag">2 ч.</span>
              </div>
              <p>Разбор реальных бизнес-кейсов по функциям: продажи, маркетинг, сервис, документооборот, HR, аналитика.</p>
            </div>
            <div class="module-box">
              <div class="module-box__head">
                <span class="module-box__title">Блок 2. Личный AI-инструментарий руководителя</span>
                <span class="module-box__tag">2 ч.</span>
              </div>
              <p>Практика: разбор управленческих отчётов, подготовка к сложным переговорам, анализ рынка и рисков с помощью ИИ.</p>
            </div>
            <div class="module-box">
              <div class="module-box__head">
                <span class="module-box__title">Блок 3. Проектирование дорожной карты внедрения и обучения команды</span>
                <span class="module-box__tag">2–4 ч.</span>
              </div>
              <p>Приоритизация задач вашей компании, правила безопасности, выбор инструментов и KPI внедрения для отделов.</p>
            </div>
          </div>
        `
      },
      {
        num: '05',
        title: 'Как проходит корпоративное обучение',
        preview: 'Компактный формат 1 дня (или две сессии по 3–4 часа), идеально как первый шаг перед обучением всей команды.',
        html: `
          <p>Сессия проходит в закрытом формате только для управленческой команды вашей компании, чтобы можно было открыто разбирать внутренние процессы, показатели и планы развития.</p>
        `
      },
      {
        num: '06',
        title: 'Частые вопросы корпоративных заказчиков',
        preview: 'Можно ли провести сессию как предпроектный этап перед основным обучением команды?',
        html: `
          <div class="faq-list">
            <div class="faq-item">
              <strong>Лучше начинать с руководителей или сразу обучать всех сотрудников?</strong>
              <p>Когда сначала проходит короткая сессия для руководителей, внедрение в команде идёт в разы быстрее: лидеры понимают, какие задачи ставить сотрудникам и как оценивать результат.</p>
            </div>
          </div>
        `
      },
      {
        num: '07',
        title: 'Как получить коммерческое предложение',
        preview: 'Согласуем состав управленческой команды, дату и формат — подготовим расчёт за 1 рабочий день.',
        html: `
          <p>Оставьте заявку через кнопку «Получить коммерческое предложение» — обсудим цели сессии и подготовим индивидуальное предложение.</p>
        `
      }
    ]
  },
  {
    id: 'ai-marketing-sales',
    shortLabel: 'Профильный · Маркетинг и продажи',
    category: 'ИИ и автоматизация',
    catalogCategory: 'Маркетинг',
    badge: 'Новое · Коммерческий блок',
    title: 'ИИ в маркетинге, продажах и работе с клиентами',
    lead: 'Прикладной практикум для коммерческих команд: от ускорения создания контента и анализа клиентов до персонализации КП, обработки возражений и автоматизации рутины в отделе продаж.',
    image: './assets/ai-marketing-sales.jpg',
    imageAlt: 'Команда маркетинга и продаж работает с ИИ-инструментами',
    meta: {
      date: 'По запросу',
      duration: '8–12 ч. (2–3 занятия)',
      format: 'Очно или онлайн · на кейсах вашей компании',
      price: 'Рассчитывается после консультации'
    },
    sections: [
      {
        num: '01',
        title: 'Для каких команд и сотрудников',
        preview: 'Руководителям и специалистам отделов продаж, маркетологам, бренд-менеджерам, менеджерам по работе с клиентами.',
        html: `
          <ul>
            <li><strong>Отделы маркетинга:</strong> контент, исследования аудитории и конкурентов, офферы, лендинги, презентации.</li>
            <li><strong>B2B/B2C-продажи и клиентский сервис:</strong> подготовка персонализированных КП, скрипты, анализ звонков и переписок, быстрые ответы клиентам.</li>
          </ul>
        `
      },
      {
        num: '02',
        title: 'Какие задачи бизнеса решает практикум',
        preview: 'Увеличивает скорость реакции на лиды и качество коммерческих материалов без расширения штата.',
        html: `
          <ul>
            <li>Сокращение времени на подготовку коммерческих предложений, презентаций и писем клиентам.</li>
            <li>Системный анализ конкурентов, отзывов и сегментов аудитории за минуты вместо дней.</li>
            <li>Повышение конверсии за счёт персонализации коммуникаций и быстрой проверки гипотез.</li>
          </ul>
        `
      },
      {
        num: '03',
        title: 'Какой результат получает компания',
        preview: 'Готовые AI-шаблоны КП, контент-конвейер под голос бренда и ассистент для отдела продаж.',
        html: `
          <ul>
            <li>Настроенный <strong>ИИ-ассистент под продукты и тон коммуникации компании</strong>.</li>
            <li>Рабочие сценарии подготовки индивидуальных КП и обработки типовых возражений.</li>
            <li>Система быстрого создания и адаптации маркетинговых материалов под разные каналы.</li>
          </ul>
        `
      },
      {
        num: '04',
        title: 'Программа и адаптация под компанию',
        preview: '3 практических блока под ваш продукт, воронку продаж и каналы привлечения.',
        html: `
          <div class="module-grid">
            <div class="module-box">
              <div class="module-box__head">
                <span class="module-box__title">Блок 1. Анализ рынка, конкурентов и сегментов клиентов с ИИ</span>
                <span class="module-box__tag">Маркетинг</span>
              </div>
              <p>Быстрый разбор ЦА, болей клиентов, позиционирования и проверка гипотез офферов.</p>
            </div>
            <div class="module-box">
              <div class="module-box__head">
                <span class="module-box__title">Блок 2. Контент, презентации и коммерческие предложения в стиле бренда</span>
                <span class="module-box__tag">Упаковка</span>
              </div>
              <p>Обучение ИИ тону вашей компании, сборка шаблонов для писем, постов, коммерческих презентаций и ответов на запросы.</p>
            </div>
            <div class="module-box">
              <div class="module-box__head">
                <span class="module-box__title">Блок 3. ИИ-помощники для отдела продаж и автоматизация рутины</span>
                <span class="module-box__tag">Продажи</span>
              </div>
              <p>Анализ переписок и звонков, тренажёр возражений, подготовка к переговорам и автоматизация отчётов.</p>
            </div>
          </div>
        `
      },
      {
        num: '05',
        title: 'Как проходит корпоративное обучение',
        preview: '2–3 практических занятия с разбором реальных КП, переписок и маркетинговых задач компании.',
        html: `
          <p>70% времени занимает практика на ваших продуктах и клиентских кейсах: сотрудники уходят с готовыми инструментами, которые начинают экономить время на следующий день.</p>
        `
      },
      {
        num: '06',
        title: 'Частые вопросы корпоративных заказчиков',
        preview: 'Не станут ли тексты и КП «шаблонными и роботоподобными»?',
        html: `
          <div class="faq-list">
            <div class="faq-item">
              <strong>Как избежать «шаблонных» текстов от нейросети?</strong>
              <p>Мы учим команду загружать контекст компании, реальные кейсы, стиль речи и структуру аргументации — в результате материалы выглядят профессионально и точно попадают в клиента.</p>
            </div>
          </div>
        `
      },
      {
        num: '07',
        title: 'Как получить коммерческое предложение',
        preview: 'Оставьте заявку — подберём программу под вашу воронку и состав коммерческой команды.',
        html: `
          <p>Нажмите «Получить коммерческое предложение» и укажите размер команды — подготовим расчёт и варианты графика в течение 1 рабочего дня.</p>
        `
      }
    ]
  }
];

const EXISTING_CENTER_AT_SAMPLE = [
  { cat: 'Процессы', title: 'Форсайт-сессия «Расписание на послезавтра»', meta: 'По запросу · 75 000 ₸/час · Елена Петренко' },
  { cat: 'Персонал', title: 'Стратегическое мышление', meta: 'По запросу · 16 ч. · Тимур Суворов' },
  { cat: 'Процессы', title: 'Обучение ISO 9001:2026 — требования СМК', meta: 'По запросу · 16 ч. · Партнёрская программа' }
];

// ---------- State ----------
let activeView = 'detail'; // 'detail' | 'catalog' | 'builder'
let activeProgramId = 'ai-literacy-cycle';
let catalogFilter = 'Все направления';

const builderState = {
  industry: 'Образовательный центр и EdTech',
  audience: 'Вся команда (базовая AI-грамотность)',
  format: 'Очно в офисе (цикл занятий)',
  goals: ['Снять рутину с текстов, писем и отчётов', 'Собрать ИИ-ассистентов под процессы компании']
};

// ---------- Helpers ----------
function getProgram(id) {
  return PROGRAMS.find(p => p.id === id) || PROGRAMS[0];
}

function setView(viewName, programId) {
  activeView = viewName;
  if (programId) activeProgramId = programId;

  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.toggle('is-active', sec.dataset.view === viewName);
  });

  document.querySelectorAll('[data-nav-view]').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.navView === viewName);
  });

  if (viewName === 'detail') renderDetailView();
  if (viewName === 'catalog') renderCatalogView();
  if (viewName === 'builder') renderBuilderSummary();

  updateBreadcrumbs();
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Close mobile nav if open
  document.getElementById('mainNav')?.classList.remove('is-open');
}

function updateBreadcrumbs() {
  const bc = document.getElementById('breadcrumbs');
  if (!bc) return;
  const prog = getProgram(activeProgramId);
  if (activeView === 'catalog') {
    bc.innerHTML = `
      <button type="button" onclick="setView('catalog')">Главная</button>
      <span class="breadcrumbs__sep">›</span>
      <span class="breadcrumbs__current">Тренинги и мастер-классы (демо с блоком ИИ)</span>
    `;
  } else if (activeView === 'builder') {
    bc.innerHTML = `
      <button type="button" onclick="setView('catalog')">Главная</button>
      <span class="breadcrumbs__sep">›</span>
      <button type="button" onclick="setView('catalog')">Корпоративные тренинги и программы</button>
      <span class="breadcrumbs__sep">›</span>
      <span class="breadcrumbs__current">Подбор индивидуальной AI-программы</span>
    `;
  } else {
    bc.innerHTML = `
      <button type="button" onclick="setView('catalog')">Главная</button>
      <span class="breadcrumbs__sep">›</span>
      <button type="button" onclick="setView('catalog')">Корпоративные тренинги и программы</button>
      <span class="breadcrumbs__sep">›</span>
      <span class="breadcrumbs__current">${prog.title}</span>
    `;
  }
}

// ---------- Render Detail View ----------
function renderDetailView() {
  const p = getProgram(activeProgramId);

  // Program Switcher
  const switcher = document.getElementById('programSwitcher');
  if (switcher) {
    switcher.innerHTML = `<span class="program-switcher__label">Программы в демо:</span>` +
      PROGRAMS.map(item => `
        <button type="button" class="program-chip ${item.id === p.id ? 'is-active' : ''}" data-program-id="${item.id}">
          ${item.shortLabel}
        </button>
      `).join('');
    switcher.querySelectorAll('.program-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        activeProgramId = btn.dataset.programId;
        renderDetailView();
        updateBreadcrumbs();
      });
    });
  }

  document.getElementById('detailCategory').textContent = `${p.category} · ${p.catalogCategory}`;
  document.getElementById('detailTitle').textContent = p.title;
  document.getElementById('detailLead').textContent = p.lead;

  const img = document.getElementById('detailImage');
  img.src = p.image;
  img.alt = p.imageAlt;

  document.getElementById('metaDate').textContent = p.meta.date;
  document.getElementById('metaDuration').textContent = p.meta.duration;
  document.getElementById('metaFormat').textContent = p.meta.format;
  document.getElementById('metaPrice').textContent = p.meta.price;

  // Accordions 01-07
  const list = document.getElementById('accordionList');
  list.innerHTML = p.sections.map((sec, idx) => `
    <div class="acc-item ${idx === 0 || idx === 3 ? 'is-open' : ''}" data-acc-idx="${idx}">
      <button type="button" class="acc-trigger" aria-expanded="${idx === 0 || idx === 3 ? 'true' : 'false'}">
        <span class="acc-num">${sec.num}</span>
        <span>
          <div class="acc-title">${sec.title}</div>
          <div class="acc-preview">${sec.preview}</div>
        </span>
        <span class="acc-icon" aria-hidden="true">+</span>
      </button>
      <div class="acc-body">${sec.html}</div>
    </div>
  `).join('');

  list.querySelectorAll('.acc-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.acc-item');
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });
}

// ---------- Render Catalog View ----------
function renderCatalogView() {
  const filters = ['Все направления', 'ИИ и автоматизация', 'Процессы', 'Персонал', 'Маркетинг'];
  const bar = document.getElementById('catalogFilters');
  bar.innerHTML = filters.map(f => `
    <button type="button" class="filter-pill ${catalogFilter === f ? 'is-active' : ''}" data-filter="${f}">${f}</button>
  `).join('');

  bar.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      catalogFilter = btn.dataset.filter;
      renderCatalogView();
    });
  });

  const filtered = PROGRAMS.filter(p => {
    if (catalogFilter === 'Все направления' || catalogFilter === 'ИИ и автоматизация') return true;
    return p.catalogCategory === catalogFilter;
  });

  const grid = document.getElementById('catalogGrid');
  grid.innerHTML = filtered.map(p => `
    <article class="training-card training-card--new">
      <div class="training-card__img">
        <img src="${p.image}" alt="${p.imageAlt}" loading="lazy">
        <span class="training-card__badge">${p.badge}</span>
      </div>
      <div class="training-card__body">
        <div class="training-card__cat">${p.category} · ${p.catalogCategory}</div>
        <h3 class="training-card__title">${p.title}</h3>
        <p class="training-card__desc">${p.lead}</p>
        <div class="training-card__footer">
          <div class="training-card__meta">
            <span>${p.meta.duration}</span>
            <strong>${p.meta.date}</strong>
          </div>
          <button type="button" class="btn btn--primary" data-open-program="${p.id}">Подробнее</button>
        </div>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('[data-open-program]').forEach(btn => {
    btn.addEventListener('click', () => setView('detail', btn.dataset.openProgram));
  });

  const existing = document.getElementById('existingCatalogGrid');
  existing.innerHTML = EXISTING_CENTER_AT_SAMPLE.map(item => `
    <div class="existing-card">
      <div class="existing-card__cat">${item.cat} · текущий каталог center-at.kz</div>
      <h4 class="existing-card__title">${item.title}</h4>
      <div class="existing-card__meta">${item.meta}</div>
    </div>
  `).join('');
}

// ---------- Interactive Builder (в стиле center-at.kz/individual) ----------
function initBuilder() {
  document.querySelectorAll('[data-builder-single]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.builderSingle;
      const val = btn.dataset.value;
      builderState[key] = val;
      document.querySelectorAll(`[data-builder-single="${key}"]`).forEach(b => {
        b.classList.toggle('is-selected', b.dataset.value === val);
      });
      renderBuilderSummary();
    });
  });

  document.querySelectorAll('[data-builder-multi]').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.value;
      const idx = builderState.goals.indexOf(val);
      if (idx >= 0) {
        if (builderState.goals.length > 1) builderState.goals.splice(idx, 1);
      } else {
        builderState.goals.push(val);
      }
      btn.classList.toggle('is-selected', builderState.goals.includes(val));
      renderBuilderSummary();
    });
  });

  renderBuilderSummary();
}

function renderBuilderSummary() {
  document.getElementById('sumIndustry').textContent = builderState.industry;
  document.getElementById('sumAudience').textContent = builderState.audience;
  document.getElementById('sumFormat').textContent = builderState.format;

  const isExec = builderState.audience.includes('Руководители');
  const isSales = builderState.audience.includes('Продажи');

  let recTitle = 'Корпоративная AI-грамотность и автоматизация (индивидуальный цикл)';
  let recDuration = '12–16 ч. (например, 4 встречи по 3–4 часа)';
  const modules = [
    'Модуль 1. Базовая AI-грамотность и правила безопасности данных'
  ];

  if (isExec) {
    recTitle = 'ИИ для руководителей: стратегия внедрения и быстрые эффекты';
    recDuration = '4–8 ч. (1 день или 2 сессии)';
    modules.push(`Аудит процессов отрасли «${builderState.industry}» и точки быстрого ROI`);
    modules.push('Личный AI-инструментарий руководителя и дорожная карта обучения команды');
  } else if (isSales) {
    recTitle = 'ИИ в маркетинге, продажах и работе с клиентами';
    recDuration = '8–12 ч. (2–3 практические сессии)';
    modules.push(`Анализ клиентов и офферов в нише «${builderState.industry}»`);
    modules.push('ИИ-шаблоны КП, презентаций, скриптов и разбор клиентских переписок');
  } else {
    modules.push(`Практикум на документах и кейсах отрасли «${builderState.industry}»`);
    if (builderState.goals.some(g => g.includes('ассистент'))) {
      modules.push('Сборка корпоративных ИИ-ассистентов под ваши регламенты и базу знаний');
    }
    if (builderState.goals.some(g => g.includes('Автоматизировать'))) {
      modules.push('Прикладная no-code автоматизация заявок, таблиц и отчётов');
    }
    if (builderState.goals.some(g => g.includes('Аналитика'))) {
      modules.push('Работа с таблицами, сводками и управленческой аналитикой через ИИ');
    }
    modules.push('Защита рабочих решений команды и передача библиотеки промптов');
  }

  document.getElementById('sumTrack').textContent = recTitle;
  document.getElementById('sumDuration').textContent = recDuration;
  document.getElementById('sumModules').innerHTML = modules.map(m => `<li>${m}</li>`).join('');
}

// ---------- Modal Logic ----------
function openQuoteModal(contextLabel) {
  const modal = document.getElementById('quoteModal');
  const ctxInput = document.getElementById('quoteContext');
  const form = document.getElementById('quoteForm');
  const success = document.getElementById('quoteSuccess');

  if (ctxInput) {
    ctxInput.value = contextLabel || getProgram(activeProgramId).title;
  }
  form.style.display = 'block';
  success.classList.remove('is-visible');
  modal.classList.add('is-open');
}

function closeQuoteModal() {
  document.getElementById('quoteModal').classList.remove('is-open');
}

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  // Navigation & demo bar bindings
  document.querySelectorAll('[data-nav-view]').forEach(btn => {
    btn.addEventListener('click', () => setView(btn.dataset.navView));
  });

  // Scroll to program block 04
  document.getElementById('scrollToProgramBtn')?.addEventListener('click', () => {
    const acc4 = document.querySelector('.acc-item[data-acc-idx="3"]');
    if (acc4) {
      acc4.classList.add('is-open');
      acc4.querySelector('.acc-trigger')?.setAttribute('aria-expanded', 'true');
      acc4.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // Open quote modal triggers
  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.openModal;
      if (mode === 'builder') {
        openQuoteModal(`Индивидуальный подбор: ${builderState.industry} · ${builderState.audience}`);
      } else {
        openQuoteModal(getProgram(activeProgramId).title);
      }
    });
  });

  document.getElementById('modalCloseBtn')?.addEventListener('click', closeQuoteModal);
  document.getElementById('quoteModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'quoteModal') closeQuoteModal();
  });

  document.getElementById('quoteForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('quoteForm').style.display = 'none';
    document.getElementById('quoteSuccess').classList.add('is-visible');
  });

  // Demo bar toggle (чтобы партнёр мог посмотреть «чистый» сайт без верхней плашки)
  const demoBar = document.getElementById('demoBar');
  const reopenBtn = document.getElementById('demoReopen');
  document.getElementById('demoBarClose')?.addEventListener('click', () => {
    demoBar.classList.add('is-hidden');
    reopenBtn.classList.add('is-visible');
  });
  reopenBtn?.addEventListener('click', () => {
    demoBar.classList.remove('is-hidden');
    reopenBtn.classList.remove('is-visible');
  });

  // Mobile menu
  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
    document.getElementById('mainNav').classList.toggle('is-open');
  });

  initBuilder();
  setView('detail', 'ai-literacy-cycle');
});
