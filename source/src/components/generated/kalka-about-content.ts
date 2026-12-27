import type {Label} from './kalka-content'
import type {ProjectSiteUrl} from './kalka-project-sites'

type Entry={title:Label;body:Label}
const entry=(title:Label,body:Label):Entry=>({title,body})

export const aboutCopy={
 location:['Узбекистан','O‘zbekiston','Uzbekistan'],
 experience:['Около двух лет в разработке','Qariyb ikki yil dasturlash tajribasi','About two years in development'],
 roles:['Фулстек-разработчик, специалист по бэкенду','Full-stack dasturchi, backend mutaxassisi','Full-stack developer, backend specialist'],
 leadership:['Основатель BevHub','BevHub asoschisi','Founder of BevHub'],
 intro:['Создаю веб-приложения, серверные системы и продукты с ИИ. Беру прикладную задачу бизнеса и довожу её до работающего продукта, от модели данных до интерфейса и запуска.',
 'Veb-ilovalar, server tizimlari va AI mahsulotlarini yarataman. Biznes vazifasini ma’lumotlar modelidan interfeys va ishga tushirishgacha ishlaydigan mahsulotga aylantiraman.',
 'I build web applications, backend systems and AI products. I turn practical business needs into working software, from the data model through to the interface and deployment.'],
 contents:['Главы профиля','Profil bo‘limlari','Profile chapters'],
 journey:['Мой путь','Mening yo‘lim','My journey'],
 practice:['Что я делаю','Nima qilaman','What I build'],
 process:['Как я работаю','Qanday ishlayman','How I work'],
 companies:['Компании','Kompaniyalar','Companies'],
 growth:['Развитие','Rivojlanish','Growth'],
 workTitle:['Опыт на проектах','Loyihalardagi tajriba','Project experience'],
 sites:['Все мои сайты','Barcha saytlarim','All my websites'],
 processExamples:['Как подход выглядит в продуктах','Bu yondashuv mahsulotlarda qanday ko‘rinadi','How the approach shows up in products'],
 journeyNext:['Чему учусь дальше','Keyin nimalarni o‘rganaman','What I’m learning next'],
 skills:['К выставке навыков','Ko‘nikmalar ko‘rgazmasiga','Explore the skills exhibit'],
 workspace:['Зарисовка рабочего места разработчика','Dasturchi ish joyi eskizi','Developer workspace sketch'],
 steps:['Этапы разработки','Ishlab chiqish bosqichlari','Development stages'],
 principles:['Принципы разработки','Dasturlash tamoyillari','Development principles'],
 schools:['Школы и направления','Maktablar va yo‘nalishlar','Schools and study tracks'],
 programs:['Учебные программы','O‘quv dasturlari','Learning programs'],
 credentials:['Подтверждённые сертификаты','Tasdiqlangan sertifikatlar','Verified certificates'],
 pending:['Подтверждения о завершении и сертификаты пока не представлены.','Tugatganlik dalillari va sertifikatlar hali taqdim etilmagan.','Completion records and certificates have not been supplied.'],
 learning:['Образование и непрерывное обучение','Ta’lim va uzluksiz o‘qish','Education and continuous learning'],
 future:['Куда развиваюсь','Keyingi maqsadlarim','Where I’m growing'],
 futureIntro:['Мои ближайшие направления — архитектура бэкенда, автоматизация релизов и надёжность сервисов. В проектах с ИИ хочу лучше оценивать качество результата и обрабатывать сбои на каждом шаге.','Yaqin yo‘nalishlarim — backend arxitekturasi, relizlarni avtomatlashtirish va servislar ishonchliligi. AI loyihalarida natija sifatini yaxshiroq baholash va har bosqichdagi nosozliklarni boshqarishni o‘rganmoqchiman.','My next priorities are backend architecture, release automation and service reliability. In AI projects, I want to improve how I evaluate output quality and recover from failures at each step.'],
 software:['К кейсу STAI','STAI keysiga','Explore the STAI case'],
 product:['В раздел BevHub','BevHub bo‘limiga','Explore BevHub'],
 companyLink:['Сайт STAI','STAI sayti','STAI website']
} as const satisfies Record<string,Label>

export const journey=[
 entry(['Первый интерес','Ilk qiziqish','The first spark'],[
  'Мне стало интересно программирование, когда я увидел, как разработчики создают приложения, сайты и цифровые продукты, которыми люди пользуются каждый день. Я захотел понять, как устроены эти продукты и как можно сделать собственный.',
  'Dasturchilar odamlar har kuni ishlatadigan ilovalar, saytlar va raqamli mahsulotlarni qanday yaratishini ko‘rib, dasturlashga qiziqdim. Ularning qanday ishlashini va o‘zim qanday mahsulot yarata olishimni tushunmoqchi bo‘ldim.',
  'I became interested in programming after seeing how developers build the applications, websites and digital products people use every day. I wanted to understand how those products worked and how I could build one myself.'
 ]),
 entry(['От отдельных технологий к приложениям','Alohida texnologiyalardan ilovalargacha','From individual tools to complete apps'],[
  'Я начал учиться разработке и пробовал технологии фронтенда и бэкенда. Постепенно вместо отдельных упражнений стал собирать приложения целиком: интерфейс, серверную логику и хранение данных в одном рабочем сценарии.',
  'Dasturlashni o‘rgana boshladim, frontend va backend texnologiyalarini sinab ko‘rdim. Alohida mashqlardan asta-sekin interfeys, server mantiqi va ma’lumotlar saqlanishini bitta ssenariyga bog‘laydigan to‘liq ilovalarga o‘tdim.',
  'I started learning development and explored frontend and backend tools. I gradually moved from isolated exercises to complete apps, bringing the interface, server logic and data storage together around a working user flow.'
 ]),
 entry(['Первые прикладные задачи','Ilk amaliy vazifalar','Early practical projects'],[
  'На сайтах и каталогах я учился доводить интерфейс до реального действия: найти товар, сравнить варианты или перейти к заказу. Дальше появились более сложные сценарии: конфигурация ПК, интеграции и внутренние системы для команд.',
  'Saytlar va kataloglarda interfeysni amaliy harakatgacha yetkazishni o‘rgandim: mahsulotni topish, variantlarni taqqoslash yoki buyurtmaga o‘tish. Keyin kompyuter yig‘ish, integratsiyalar va jamoalar uchun ichki tizimlar kabi murakkabroq ssenariylar paydo bo‘ldi.',
  'Building sites and catalogs taught me to carry an interface through to a real action: finding a product, comparing options or placing an order. I went on to build more complex workflows around PC configuration, integrations and internal tools.'
 ]),
 entry(['Коммерческие продукты','Tijoriy mahsulotlar','Commercial products'],[
  'Сегодня работаю над веб-приложениями, бизнес-системами и автоматизацией. Параллельно развиваю BevHub. В BevHub AI SMM исследую, как превратить описание продукта в задание на создание видео для соцсетей.',
  'Bugun veb-ilovalar, biznes tizimlari va avtomatlashtirish ustida ishlayman. Shu bilan birga BevHub’ni rivojlantiraman. BevHub AI SMM’da mahsulot tavsifini ijtimoiy tarmoq uchun video topshirig‘iga aylantirishni o‘rganaman.',
  'Today I work on web applications, business systems and automation while developing BevHub. BevHub AI SMM explores how a product description can become a brief for a social media video.'
 ])
]

export const capabilities=[
 entry(['Бэкенд и REST API','Backend va REST API','Backend architecture and REST APIs'],[
  'Проектирую серверный слой, в котором применяются правила продукта при обработке запросов, проверка данных, доступ и ответы при ошибках. Создаю API для каталогов, личных кабинетов и внутренних систем, чтобы интерфейсы и интеграции работали по понятному контракту.',
  'So‘rovlar, ma’lumotlarni tekshirish, ruxsatlar va xato javoblarini boshqaradigan server qatlamini loyihalayman. Katalog, kabinet va ichki tizimlar uchun interfeys hamda integratsiyalar tushunadigan API kontraktlarini yarataman.',
  'I design the server layer that handles product rules, requests, validation, access and error responses. I build APIs for catalogs, account areas and internal systems so interfaces and integrations can rely on a clear contract.'
 ]),
 entry(['Фулстек-веб-приложения','Full-stack veb-ilovalar','Full-stack web applications'],[
  'Связываю интерфейс, API и данные в одном продукте. Собираю страницы и формы, учитываю состояния загрузки и ошибок и довожу пользовательский сценарий от первого действия до сохранённого результата.',
  'Interfeys, API va ma’lumotlarni bitta mahsulotga bog‘layman. Sahifalar va shakllar yarataman, yuklanish va xato holatlarini hisobga olaman, foydalanuvchi yo‘lini birinchi amaldan saqlangan natijagacha yetkazaman.',
  'I connect the interface, API and data in one product. I build screens and forms, handle loading and error states and carry the user journey from the first action to a saved result.'
 ]),
 entry(['Электронная коммерция','Elektron tijorat','E-commerce platforms'],[
  'Создаю витрины, каталоги, карточки товаров и сценарии оформления заказа. Проектирую и административную сторону, чтобы команда могла обновлять товары, категории и цены в рамках своего рабочего процесса.',
  'Vitrina, katalog, mahsulot kartochkalari va buyurtma ssenariylarini yarataman. Jamoa mahsulot, toifa va narxlarni o‘z ish jarayonida yangilashi uchun boshqaruv qismini loyihalayman.',
  'I build storefronts, catalogs, product pages and ordering flows. I also design the administration side so a team can update products, categories and prices as part of its regular work.'
 ]),
 entry(['CRM и ERP','CRM va ERP','CRM and ERP systems'],[
  'Перевожу внутренние процессы в структурированные записи, статусы и правила доступа. Проектирую рабочие места сотрудников, сценарии обработки заявок и автоматические уведомления там, где они помогают команде.',
  'Ichki jarayonlarni yozuvlar, holatlar va kirish qoidalariga aylantiraman. Xodim kabinetlari, arizalarni qayta ishlash va jamoaga yordam beradigan avtomatik bildirishnomalarni loyihalayman.',
  'I translate internal processes into structured records, statuses and access rules. I design staff workspaces, request handling and automatic notifications where they help the team.'
 ]),
 entry(['Telegram и внешние интеграции','Telegram va tashqi integratsiyalar','Telegram bots and integrations'],[
  'Соединяю веб-приложения с ботами и внешними сервисами. Могу построить передачу заказа в Telegram, диалог для сбора данных или уведомление, связанное с изменением статуса в системе.',
  'Veb-ilovalarni botlar va tashqi xizmatlar bilan ulayman. Buyurtmani Telegram’ga uzatish, ma’lumot yig‘uvchi muloqot yoki tizim holati o‘zgarganda bildirishnoma yarataman.',
  'I connect web applications to bots and external services. I can build a Telegram order handoff, a conversation that gathers structured information or a notification tied to a status change.'
 ]),
 entry(['Приложения с ИИ','AI ilovalari','AI-powered applications'],[
  'Встраиваю модели в сценарии с конкретным входом и результатом. В BevHub работаю над генерацией материалов для соцсетей: описание продукта становится заданием, а результат можно просмотреть перед дальнейшим использованием.',
  'Modellarni aniq kirish va natijaga ega ssenariylarga ulayman. BevHub’da ijtimoiy tarmoqlar uchun kontent yaratish ustida ishlayman: mahsulot tavsifi topshiriqqa aylanadi, natija keyingi ishlatishdan oldin tekshiriladi.',
  'I integrate models into workflows with a defined input and output. In BevHub I work on social-media content generation, where a product description becomes a brief and the result can be reviewed before use.'
 ]),
 entry(['Архитектура данных','Ma’lumotlar arxitekturasi','Database architecture'],[
  'Определяю сущности, связи, ограничения и запросы, с которыми будет работать приложение. Для магазина это может означать связь товаров и категорий, для внутренней системы — записи и историю их изменения.',
  'Ilova ishlatadigan obyektlar, aloqalar, cheklovlar va so‘rovlarni belgilayman. Do‘konda mahsulot va toifalar aloqasi, ichki tizimda yozuvlar va ularning o‘zgarish tarixi bunga misol.',
  'I define the entities, relationships, constraints and queries an app relies on. For a store this could be products and categories, and for an internal system it might be records and their change history.'
 ]),
 entry(['Развёртывание и инфраструктура','Joylashtirish va infratuzilma','Deployment and infrastructure'],[
  'Готовлю окружение, сборку и способ обновления приложения. Учитываю конфигурацию, журналирование и проверку основных сценариев после выпуска, чтобы системой можно было пользоваться и сопровождать её.',
  'Muhit, yig‘ish va yangilash tartibini tayyorlayman. Tizim ishlashi va unga xizmat ko‘rsatish uchun konfiguratsiya, jurnallar va relizdan keyingi asosiy ssenariylar tekshiruvini hisobga olaman.',
  'I prepare the runtime environment, build and update process. I account for configuration, logs and post-release checks so the application can be used and maintained.'
 ])
]

export type ExperienceEvidence=Entry&{
 projects:readonly string[];
 related:{title:Label;sites:readonly [ProjectSiteUrl,ProjectSiteUrl]};
}
export const experience:ExperienceEvidence[]=[
 {title:['Магазины и каталоги','Do‘konlar va kataloglar','Stores and catalogs'],body:['Anori показывает управление каталогом украшений и категориями. StorePCShop объединяет готовые компьютеры и отдельные комплектующие.','Anori zargarlik mahsulotlari katalogi va toifalarni boshqarishni ko‘rsatadi. StorePCShop tayyor kompyuterlar va qismlarni birlashtiradi.','Anori illustrates jewelry catalog and category management. StorePCShop brings complete PCs and components into one store.'],projects:['anori','storepcshop'],
  related:{title:["Ещё витрины","Yana vitrinlar","More storefronts"],sites:['https://silverium-1mc.pages.dev/','https://dora-1c5.pages.dev/']}
 },
 {title:['Внутренние CRM','Ichki CRM tizimlari','Internal CRM applications'],body:['В кейсах StorePCShop и Shark Denta описаны отдельные CRM-направления для сотрудников. Публичные витрины и внутренние рабочие системы решают разные задачи.','StorePCShop va Shark Denta keyslarida xodimlar uchun alohida CRM yo‘nalishlari tasvirlangan. Ochiq vitrinalar va ichki tizimlarning vazifalari turlicha.','The StorePCShop and Shark Denta cases describe separate CRM initiatives for staff. The public sites and internal systems address different workflows.'],projects:['storepcshop','shark-denta'],
  related:{title:["Демо заявок и статусов","Ariza va holat demolari","Request and status demos"],sites:['https://ok-shoes-bags.pages.dev/','https://zveropolis-uz.pages.dev/']}
 },
 {title:['ИИ для SMM','SMM uchun AI','AI-powered social content'],body:['BevHub AI SMM показывает путь от описания продукта к сценарию генерации видео для соцсетей.','BevHub AI SMM mahsulot tavsifidan ijtimoiy tarmoqlar uchun video generatsiyasi ssenariysigacha bo‘lgan yo‘lni ko‘rsatadi.','BevHub AI SMM shows the path from a product description to a social-media video generation workflow.'],projects:['bevhub-ai-smm'],
  related:{title:["Другие проекты BevHub","BevHub’ning boshqa loyihalari","More BevHub projects"],sites:['https://bevhubaisayt.pages.dev/','https://bevhub-one.pages.dev/']}
 },
 {title:['Конфигурация ПК','Kompyuter konfiguratsiyasi','PC configuration and shopping'],body:['GameZoneBuild посвящён подбору комплектующих, бюджету сборки и AI-помощи. StorePCShop соединяет выбор деталей с каталогом магазина.','GameZoneBuild qismlar, yig‘ma byudjeti va AI yordamiga qaratilgan. StorePCShop qismlar tanlovini do‘kon katalogiga bog‘laydi.','GameZoneBuild focuses on parts, build budgets and AI assistance. StorePCShop connects component selection to a store catalog.'],projects:['gamezonebuild','storepcshop'],
  related:{title:["Каталоги техники","Texnika kataloglari","Electronics catalogs"],sites:['https://grantcomputers.pages.dev/','https://macone.pages.dev/']}
 },
 {title:['Стоматологический бизнес','Stomatologiya biznesi','Dental business systems'],body:['Shark Denta объединяет публичный сайт клиники с отдельным CRM-направлением. В кейсе описано подключение SMS-уведомлений через Eskiz.','Shark Denta klinikaning ochiq sayti va alohida CRM yo‘nalishini qamraydi. Keysda Eskiz orqali SMS bildirishnomalari tasvirlangan.','Shark Denta covers the clinic’s public site and a separate CRM initiative. The case describes SMS notifications through Eskiz.'],projects:['shark-denta'],
  related:{title:["Смежные примеры каталога и записи","Katalog va yozilish bo‘yicha yaqin misollar","Related catalog and appointment examples"],sites:['https://vet-zooplaneta-demo.pages.dev/','https://radiga.pages.dev/']}
 },
 {title:['Многоязычные приложения','Ko‘p tilli ilovalar','Multilingual applications'],body:['Русский и узбекский интерфейсы в Anori и Keyllect поддерживают работу с одним ассортиментом на двух языках.','Anori va Keyllect’dagi ruscha va o‘zbekcha interfeyslar bitta assortimentni ikki tilda taqdim etadi.','The Russian and Uzbek interfaces in Anori and Keyllect present the same assortment in two languages.'],projects:['anori','keyllect'],
  related:{title:["Сайты на русском и узбекском","Ruscha va o‘zbekcha saytlar","Russian and Uzbek websites"],sites:['https://uydizaynerlari.pages.dev/','https://maysa-studio.pages.dev/']}
 },
 {title:['Заказы и автоматизация в Telegram','Telegram’da buyurtma va avtomatlashtirish','Telegram orders and automation'],body:['В Keyllect покупатель начинает с каталога и продолжает сценарий заказа в Telegram.','Keyllect’da xaridor katalogdan boshlaydi va buyurtmani Telegram’da davom ettiradi.','In Keyllect, a customer starts in the catalog and carries the order workflow into Telegram.'],projects:['keyllect'],
  related:{title:["Заказы через Telegram","Telegram orqali buyurtmalar","Ordering through Telegram"],sites:['https://pchelkahoney.pages.dev/','https://naimaamerika.pages.dev/']}
 },
]

export const approach=[
 entry(['Требования','Talablar','Requirements'],[
  'До написания кода выясняю, кто будет работать с продуктом, что происходит сейчас и какой результат должен измениться. Фиксирую основной сценарий, ограничения и условия, по которым можно принять первую версию.',
  'Kod yozishdan oldin mahsulotdan kim foydalanishini, hozirgi jarayonni va qaysi natija o‘zgarishi kerakligini aniqlayman. Asosiy ssenariy, cheklovlar va birinchi versiyani qabul qilish shartlarini belgilayman.',
  'Before writing code, I find out who will use the product, how they work today and what needs to change. I capture the core workflow, constraints and the criteria for accepting the first release.'
 ]),
 entry(['Модели и архитектура','Modellar va arxitektura','Data and architecture'],[
  'Выделяю сущности, связи и правила целостности. Определяю, какие решения принимает сервер, что хранится в базе и по каким контрактам части приложения обмениваются данными.',
  'Obyektlar, aloqalar va yaxlitlik qoidalarini ajrataman. Server qabul qiladigan qarorlar, bazada saqlanadigan ma’lumotlar va ilova qismlarining axborot almashish kontraktlarini belgilayman.',
  'I identify entities, relationships and integrity rules. I decide which decisions belong on the server, what persists in the database and how the application’s parts exchange data.'
 ]),
 entry(['Сервер и безопасность','Server va xavfsizlik','Secure backend and APIs'],[
  'Проектирую проверку входных данных, аутентификацию и разрешения на сервере. Задаю форматы ошибок и правила доступа к записям, чтобы интерфейс и внешние клиенты не обходили бизнес-логику.',
  'Serverda kirish ma’lumotlarini tekshirish, autentifikatsiya va ruxsatlarni loyihalayman. Interfeys va tashqi mijozlar biznes mantiqini chetlab o‘tmasligi uchun xato formatlari hamda yozuvlarga kirish qoidalarini belgilayman.',
  'I design input validation, authentication and authorization on the server. I define error formats and record access rules so the interface and external clients use the same business logic.'
 ]),
 entry(['Интерфейс','Interfeys','Frontend and backend'],[
  'Соединяю формы и экраны с API. Проверяю обычные действия пользователя, пустые состояния, задержку ответа и возможность исправить ошибку или повторить отправку.',
  'Shakllar va ekranlarni API bilan bog‘layman. Odatiy amallar, bo‘sh holatlar, javob kechikishi hamda xatoni tuzatish yoki qayta yuborishni tekshiraman.',
  'I connect forms and screens to the API. I check everyday actions, empty states, slow responses and how someone recovers from an error or retries a submission.'
 ]),
 entry(['Интеграции','Integratsiyalar','External services and AI'],[
  'Определяю, какие данные отправлять внешнему сервису или модели и как читать результат. Продумываю тайм-ауты, неожиданные ответы, повторные события и место для проверки сгенерированного результата.',
  'Tashqi xizmat yoki modelga qanday ma’lumot yuborish va natijani qanday o‘qishni belgilayman. Vaqt chegarasi, kutilmagan javob, takroriy hodisa va generatsiya natijasini tekshirishni hisobga olaman.',
  'I decide what to send to an external service or model and how to handle its output. I account for timeouts, unexpected responses, repeated events and human review of generated material.'
 ]),
 entry(['Проверка и отладка','Tekshirish va diagnostika','Testing and reliability'],[
  'Проверяю сценарий от интерфейса до результата в базе или внешней системе. Воспроизвожу сбои, сверяю факты по журналам и тестам, затем проверяю, что исправление выдерживает исходный сценарий.',
  'Ssenariyni interfeysdan baza yoki tashqi tizimdagi natijagacha tekshiraman. Xatoni qayta hosil qilib jurnal va testlar orqali tahlil qilaman va tuzatishni dastlabki ssenariyda qayta tekshiraman.',
  'I test flows from the interface through to the database or external system. I reproduce failures, use logs and tests to diagnose them and rerun the original workflow after a fix.'
 ]),
 entry(['Запуск и сопровождение','Ishga tushirish va xizmat','Deployment and maintenance'],[
  'Вывожу приложение в рабочее окружение, проверяю конфигурацию и ключевые сценарии после выкладки. Оставляю понятную процедуру обновления и способ диагностировать сбои в эксплуатации.',
  'Ilovani ish muhitiga joylayman, relizdan keyin sozlamalar va asosiy ssenariylarni tekshiraman. Yangilash tartibi va amaldagi xatolarni aniqlash usulini qoldiraman.',
  'I deploy the application, verify its configuration and check key workflows after release. I leave a clear update process and a way to diagnose operational issues.'
 ])
]

export const principles=[
 entry(['Доводить до рабочего продукта','Ishlaydigan mahsulotgacha yetkazish','Build real products'],['Оцениваю работу по завершённому пользовательскому сценарию: он должен выдерживать реальные данные, ошибки и повторное использование.','Ishni yakunlangan foydalanuvchi ssenariysi bilan baholayman: u haqiqiy ma’lumot, xato va takroriy ishlatishga bardosh berishi kerak.','I judge work by a complete user flow that can handle real data, mistakes and repeated everyday use.']),
 entry(['Поддерживаемый код','Qo‘llab-quvvatlanadigan kod','Write maintainable code'],['Стараюсь давать понятные имена, держать связанные правила рядом и делать участки кода достаточно простыми, чтобы к ним можно было вернуться спустя время.','Tushunarli nomlar beraman, bog‘liq qoidalarni bir joyda saqlayman va keyin qaytish oson bo‘ladigan sodda kod yozishga harakat qilaman.','I use clear names, keep related rules together and aim for code that someone can return to and understand later.']),
 entry(['Функциональность, скорость и удобство','Funksiya, tezlik va qulaylik','Balance functionality, speed and usability'],['Сначала делаю ключевое действие понятным и надёжным. Затем измеряю задержки, убираю лишние шаги и проверяю поведение на разных экранах.','Avval asosiy amalni tushunarli va ishonchli qilaman. Keyin kechikishlarni o‘lchayman, ortiqcha qadamlarni qisqartiraman va turli ekranlarda tekshiraman.','I make the core action clear and reliable first. Then I measure delays, remove unnecessary steps and check the experience across screen sizes.']),
 entry(['Учиться и улучшать','O‘rganish va yaxshilash','Keep learning and improving'],['Использую задачи проекта, чтобы глубже понять инструменты. После запуска возвращаюсь к слабым местам, которые проявились в реальной работе.','Loyiha vazifalari orqali vositalarni chuqurroq o‘rganaman. Ishga tushgach, haqiqiy foydalanishda ko‘ringan zaif joylarga qaytaman.','I use project work to deepen my understanding of the tools. After launch I revisit weaknesses that showed up in everyday use.']),
 entry(['Решать прикладную задачу','Amaliy vazifani yechish','Solve a practical problem'],['Выбираю технологию по тому, какой процесс она помогает упростить и какие ограничения накладывает на команду и продукт.','Texnologiyani qaysi jarayonni yengillashtirishi va jamoa hamda mahsulotga qanday cheklov keltirishi bo‘yicha tanlayman.','I choose technology based on the workflow it improves and the constraints it introduces for the team and product.']),
 entry(['Инженерия и дизайн','Muhandislik va dizayn','Care about engineering and design'],['Проверяю и поведение системы, и то, как человек понимает интерфейс. Понятное действие, предсказуемый ответ и аккуратное оформление работают вместе.','Tizim xulqini va foydalanuvchi interfeysni qanday tushunishini tekshiraman. Aniq amal, kutiladigan javob va puxta ko‘rinish birga ishlaydi.','I check how the system behaves and how a person understands its interface. Clear actions, predictable feedback and considered design work together.'])
]

export const goals=[
 entry(['Глубже в бэкенд-архитектуру','Backend arxitekturasini chuqurlashtirish','Deeper backend architecture'],['Углубляю понимание границ модулей, согласованности данных и способов разделять ответственность в серверных приложениях.','Modul chegaralari, ma’lumotlar izchilligi va server ilovasida mas’uliyatni bo‘lish usullarini chuqurroq o‘rganyapman.','I’m developing a deeper understanding of module boundaries, data consistency and how to divide responsibilities in server applications.']),
 entry(['Масштабируемые приложения','Masshtablanuvchi ilovalar','Scalable applications'],['Изучаю обработку растущей нагрузки, фоновую работу и измерение узких мест до усложнения архитектуры.','Yuklama ortishi, fon vazifalari va arxitekturani murakkablashtirishdan oldin tor joylarni o‘lchashni o‘rganyapman.','I’m studying growth in traffic, background work and measuring bottlenecks before introducing architectural complexity.']),
 entry(['DevOps и инфраструктура','DevOps va infratuzilma','DevOps and infrastructure'],['Развиваю практику работы с окружениями, наблюдаемостью и повседневным сопровождением сервисов.','Muhitlar, kuzatuvchanlik va xizmatlarni kundalik qo‘llab-quvvatlash amaliyotini rivojlantiryapman.','I’m building more practice with environments, observability and routine service operations.']),
 entry(['Безопасность приложений','Ilova xavfsizligi','Application security'],['Хочу глубже разбираться в моделировании угроз, проверке доступа и безопасном обращении с данными и секретами.','Tahdidlarni modellashtirish, kirish huquqini tekshirish va ma’lumot hamda sirlarni xavfsiz saqlashni chuqurroq o‘rganmoqchiman.','I want a deeper understanding of threat modeling, access checks and safe handling of data and secrets.']),
 entry(['CI/CD','CI/CD','CI/CD'],['Изучаю автоматическую проверку, сборку, выпуск и откат, чтобы обновления можно было повторять и проверять.','Yangilanishlarni takrorlash va tekshirish uchun avtomatik test, yig‘ish, reliz va qaytarishni o‘rganyapman.','I’m exploring automated checks, builds, releases and rollbacks so updates can be repeated and verified.']),
 entry(['Современные ИИ-системы','Zamonaviy AI tizimlari','Modern AI systems and integrations'],['Развиваюсь в оценке результатов моделей, управлении ошибками и устройстве многошаговых процессов генерации.','Model natijalarini baholash, xatolarni boshqarish va ko‘p bosqichli generatsiya jarayonlarini o‘rganyapman.','I’m learning more about model evaluation, error handling and the design of multi-step generation workflows.'])
]

export const companies={
 studio:['STAI Analytics — платформа ООО «HN STAI» для оценки недвижимости в Узбекистане. На публичном сайте показаны отчёт о стоимости объекта, карты рынка и ипотечный калькулятор.',
 'STAI Analytics — «HN STAI» MChJ’ning O‘zbekistonda ko‘chmas mulkni baholash platformasi. Ochiq saytda obyekt qiymati hisoboti, bozor xaritalari va ipoteka kalkulyatori ko‘rsatilgan.',
 'STAI Analytics is a property valuation platform in Uzbekistan operated by HN STAI LLC. Its public site presents a valuation report, market maps and a mortgage calculator.'],
 bevhub:['Я основал BevHub как направление инструментов на базе ИИ и цифровой автоматизации. Одно его применение — SMM-сценарий, в котором описание продукта становится заданием на генерацию видео. Дальнейшее развитие экосистемы остаётся продуктовым планом.',
 'BevHub’ni AI vositalari va raqamli avtomatlashtirish yo‘nalishi sifatida asosladim. Qo‘llanishlardan biri — mahsulot tavsifi video generatsiyasi vazifasiga aylanadigan SMM ssenariysi. Ekotizimni kengaytirish mahsulot rejasida.',
 'I founded BevHub as an initiative for AI-powered tools and digital automation. One application is a social media workflow that turns a product description into a video generation brief. Expansion of the ecosystem is part of the product plan.']
} as const satisfies Record<string,Label>

export const processExamples=[
 entry(['STAI Analytics: от объекта к отчёту','STAI Analytics: obyektdan hisobotgacha','STAI Analytics: from property to report'],[
  'Публичный пример начинается с параметров жилья. Затем интерфейс показывает диапазон оценки, цену за квадратный метр и распределение цен похожих объектов. Так пользователь может понять, что стоит за итоговой цифрой.',
  'Ochiq misol uy-joy parametrlaridan boshlanadi. Keyin interfeys baholash oralig‘ini, kvadrat metr narxini va o‘xshash obyektlar narxlari taqsimotini ko‘rsatadi. Bu yakuniy raqamni tushunishga yordam beradi.',
  'The public example starts with a property’s characteristics. The interface then shows a valuation range, price per square metre and price distribution for comparable properties, so the result has context.'
 ]),
 entry(['BevHub: от задачи к сценарию','BevHub: vazifadan ssenariygacha','BevHub: from task to brief'],[
  'В BevHub AI SMM исходные данные — описание продукта и материалы для ролика. Я рассматриваю подготовку задания, генерацию и проверку результата как отдельные этапы. Так проще уточнить исходные данные и повторить нужный шаг.',
  'BevHub AI SMM’da dastlabki ma’lumotlar — mahsulot tavsifi va rolik materiallari. Topshiriqni tayyorlash, generatsiya va natijani tekshirishni alohida bosqichlar deb ko‘raman. Shunda ma’lumotni aniqlashtirish va kerakli qadamni takrorlash osonroq.',
  'BevHub AI SMM starts with the product description and material for a video. I treat briefing, generation and review as separate stages, making it easier to refine the inputs and repeat the relevant step.'
 ])
]
