import type {Label} from './kalka-content'

export type Note={title:Label;body:Label}
const note=(title:Label,body:Label):Note=>({title,body})

export const words={
 overview:['Задача','Vazifa','Brief'],
 features:['Сценарий','Ssenariy','Workflow'],
 architecture:['Архитектура','Arxitektura','Architecture'],
 contribution:['Мой вклад','Mening hissam','My contribution'],
 archive:['Архив проектов','Loyihalar arxivi','Project archive'],
 learning:['Образование и обучение','Ta’lim va o‘qish','Education and learning'],
 focus:['Практика','Amaliyot','Applied work'],
 studying:['Технологии в стеке','Stekdagi texnologiyalar','Technologies in scope'],
 archiveStatus:['Публичная ссылка и стадия не подтверждены','Ochiq havola va loyiha holati tasdiqlanmagan','Public link and project status are unconfirmed'],
 diagram:['Схема работы','Ish chizmasi','Workflow diagram'],
 portfolio:['Работа в портфолио','Portfoliodagi loyiha','Portfolio work']
} as const satisfies Record<string,Label>

export const education={
 schools:['Mars IT School','CoddyCamp','PROWEB'],
 paths:['Frontend Developer','Backend Developer','IBM AI Developer','Meta Frontend Developer','Google AI Essentials','Microsoft Learn AI Skills Challenge'],
 status:['Образовательные организации и направления из учебного профиля. Даты, привязка программ к школам и завершение отдельных курсов не подтверждены.','Ta’lim profilidagi tashkilotlar va yo‘nalishlar. Sanalar, dasturlarning maktablarga mansubligi va kurslar tugatilgani tasdiqlanmagan.','Schools and learning tracks from my education profile. Dates, school-to-program associations and completion of individual courses are unconfirmed.'] as Label
}

export const skillExhibits=[
 {title:['Бэкенд','Backend','Backend'],stack:['Python','Django','Django REST Framework','Node.js','REST API','JWT','WebSockets'],body:['Проектирую бизнес-логику, API и права доступа. Django и DRF указаны в архитектуре Anori. JWT применим для токенов доступа, WebSockets — для двусторонних обновлений; уровень по Node.js, JWT и WebSockets отдельно не заявлен.','Biznes mantiqi, API va ruxsatlarni loyihalayman. Django va DRF Anori arxitekturasida ko‘rsatilgan. JWT tokenlar, WebSockets ikki tomonlama yangilanishlar uchun; Node.js, JWT va WebSockets bo‘yicha daraja alohida ko‘rsatilmagan.','I design business logic, APIs and access rules. Django and DRF are part of Anori’s architecture. JWT supports token-based access and WebSockets two-way updates. Separate proficiency levels for Node.js, JWT and WebSockets are undocumented.'],flow:['Client','API','Data']},
 {title:['Фронтенд','Frontend','Frontend'],stack:['JavaScript','TypeScript','React','HTML5','CSS3','Tailwind CSS','Vite'],body:['Собираю адаптивные интерфейсы, каталоги и кабинеты. React виден в шести экспозициях, Next.js — в Keyllect и StorePCShop. Остальные инструменты входят в стек; отдельная оценка владения не заявлена.','Moslashuvchan interfeyslar, kataloglar va kabinetlar yarataman. React olti ekspozitsiyada, Next.js Keyllect va StorePCShop’da ko‘rinadi. Boshqa vositalar stekka kiradi, alohida daraja ko‘rsatilmagan.','I build responsive interfaces, catalogs and dashboards. React appears across the exhibits; Keyllect and StorePCShop use Next.js. The remaining tools are in scope, with no separate proficiency rating documented.'],flow:['HTML','React','Vite']},
 {title:['Базы данных','Ma’lumotlar bazasi','Databases'],stack:['PostgreSQL','SQLite'],body:['Связываю сущности и проектирую ограничения, запросы и миграции. Для Anori указан PostgreSQL. SQLite подходит для локальных данных и прототипов; отдельный публичный кейс по нему не приведён.','Obyektlar aloqalari, cheklovlar, so‘rovlar va migratsiyalarni loyihalayman. Anori uchun PostgreSQL ko‘rsatilgan. SQLite lokal ma’lumotlar va prototiplarga mos; uning ochiq keysi berilmagan.','I design entity relationships, constraints, queries and migrations. Anori uses PostgreSQL. SQLite suits local data and prototypes; no public SQLite case is listed.'],flow:['Schema','SQL','Records']},
 {title:['Мобильная разработка','Mobil dasturlash','Mobile'],stack:['Flutter','Dart'],body:['Flutter и Dart — направление для кроссплатформенных форм, списков и экранов, связанных с API. Это развиваемое направление, опубликованного мобильного релиза в портфолио нет.','Flutter va Dart API bilan ishlaydigan krossplatformali shakllar, ro‘yxatlar va ekranlar yo‘nalishi. Bu rivojlantirilayotgan yo‘nalish, portfolioda nashr qilingan mobil reliz yo‘q.','Flutter and Dart are a development direction for cross-platform forms, lists and API-backed screens. This is an area I’m developing; there is no published mobile release listed here.'],flow:['Dart','Flutter','API']},
 {title:['ИИ и языковые модели','AI va til modellari','AI and LLMs'],stack:['AI / LLM','OpenAI API','OpenRouter API'],body:['Изучаю и применяю генерацию текста и медиа в сценариях BevHub. Интеграция включает подготовку входных данных, вызов модели и обработку ошибок. OpenAI и OpenRouter входят в направление работы; конфигурация конкретного релиза не раскрыта.','BevHub ssenariylarida matn va media generatsiyasini o‘rganaman va qo‘llayman. Integratsiya kirishni tayyorlash, modelga murojaat va xatolarni qayta ishlashni qamraydi. OpenAI va OpenRouter shu yo‘nalishda; reliz sozlamalari ochiqlanmagan.','I explore and apply text and media generation in BevHub workflows. Integration covers input preparation, model calls and error handling. OpenAI and OpenRouter are in scope; provider settings for specific releases are private.'],flow:['Brief','Model','Review']},
 {title:['Интеграции','Integratsiyalar','Integrations'],stack:['Telegram Bot API','Eskiz SMS API','Payments'],body:['Подключаю внешние каналы к прикладным процессам. Keyllect использует сценарий заказа через Telegram; для Shark Denta CRM описана интеграция с Eskiz SMS. Платёжные интеграции входят в услуги; конкретный провайдер не заявлен.','Tashqi kanallarni biznes jarayonlariga ulayman. Keyllect’da Telegram orqali buyurtma ssenariysi, Shark Denta CRM’da Eskiz SMS integratsiyasi bor. To‘lov integratsiyasi xizmatlar qatorida, aniq provayder ko‘rsatilmagan.','I connect external channels to application workflows. Keyllect has a Telegram ordering workflow and Shark Denta CRM includes an Eskiz SMS integration. Payment integrations are offered without naming a provider.'],flow:['Event','API','Delivery']},
 {title:['Инфраструктура','Infratuzilma','Infrastructure'],stack:['Docker','Linux','Git','VPS','Nginx','Gunicorn','CI/CD','Cloudflare Pages','Koyeb','Render'],body:['Готовлю приложение к повторяемому запуску и обновлениям: окружение, прокси, сборка и журналы. Cloudflare Pages используется в витрине BevHub AI SMM. Конкретные конфигурации VPS и pipelines не опубликованы.','Ilovani takrorlanuvchi ishga tushirish va yangilashga tayyorlayman: muhit, proksi, yig‘ish va jurnallar. BevHub AI SMM vitrinasida Cloudflare Pages ishlatiladi. VPS va pipeline sozlamalari ochiqlanmagan.','I prepare repeatable releases with environment setup, proxying, builds and logs. BevHub AI SMM’s public frontend uses Cloudflare Pages. Private VPS and pipeline configurations are unpublished.'],flow:['Git','Build','Deploy']}
] satisfies {title:Label;stack:string[];body:Label;flow:string[]}[]

// Distinguish work shown in the portfolio from areas of study without assigning unverified ratings.
export const skillLevels:Label[]=[
 ['Основная специализация: серверная разработка и REST API.','Asosiy mutaxassislik: backend va REST API.','Primary specialization: backend development and REST APIs.'],
 ['Практика подтверждается кейсами веб-интерфейсов.','Veb-interfeyslar bo‘yicha amaliyot keyslarda ko‘rsatilgan.','Applied work is shown in the web interface case studies.'],
 ['PostgreSQL используется в Anori. SQLite входит в рабочий стек.','Anori PostgreSQL ishlatadi. SQLite ish stekiga kiradi.','Anori uses PostgreSQL. SQLite is part of the working stack.'],
 ['Направление дальнейшего развития.','Keyingi rivojlanish yo‘nalishi.','An area of further development.'],
 ['Продуктовая практика и дальнейшее изучение моделей.','Mahsulot amaliyoti va modellarni chuqurroq o‘rganish.','Applied product work and further study of models.'],
 ['Telegram и SMS описаны в кейсах. Платёжные интеграции входят в список услуг.','Telegram va SMS keyslarda yoritilgan. To‘lov integratsiyalari xizmatlar ro‘yxatida.','Telegram and SMS appear in the case studies. Payment integration is listed as a service.'],
 ['Практика развёртывания. Более глубокая работа с DevOps остаётся целью развития.','Joylashtirish bo‘yicha amaliyot bor. DevOps’ni chuqurroq o‘rganish rivojlanish maqsadi.','Deployment practice. Deeper DevOps work remains a development goal.']
]

type CaseSheet={purpose:Label;workflow:Label;architecture:Label;role:Label;flow:string[]}
export const cases={
 'gamezonebuild':{
 purpose:['Для покупателей и энтузиастов, которым нужно подобрать игровой ПК под задачу и бюджет. Проект объединяет подбор деталей и AI-помощь в одном конфигураторе.','Vazifa va byudjetga mos o‘yin kompyuteri tanlaydigan xaridor va ishqibozlar uchun. Konfigurator qismlar tanlovi va AI yordamini birlashtiradi.','For buyers and enthusiasts choosing a gaming PC around a use case and budget. The configurator brings component selection and AI assistance into one workflow.'],
 workflow:['Посетитель выбирает комплектующие, собирает конфигурацию и использует AI-помощь при подборе. Интерфейс представлен на русском и узбекском, цены указаны в сумах (UZS).','Mehmon qismlarni tanlaydi, konfiguratsiya tuzadi va tanlashda AI yordamidan foydalanadi. Interfeys ruscha va o‘zbekcha, narxlar so‘mda (UZS).','Visitors select components, assemble a configuration and use AI assistance while choosing. The interface uses Russian and Uzbek, with prices in UZS.'],
 architecture:['Публичный интерфейс использует React. Состояние сборки связано с выбором деталей, бюджетом и языком. Серверная архитектура, модель ИИ и правила совместимости не опубликованы.','Ochiq interfeys React’da. Yig‘ma holati qismlar tanlovi, byudjet va til bilan bog‘liq. Server arxitekturasi, AI modeli va moslik qoidalari ochiqlanmagan.','The public interface uses React. Build state ties together component choices, budget and locale. The server architecture, AI model and compatibility rules are unpublished.'],
 role:['Мой вклад в портфолио представлен сценарием конфигурации ПК и AI-подбора. Распределение обязанностей по отдельным модулям не опубликовано.','Portfoliodagi hissam kompyuter konfiguratsiyasi va AI tanlash ssenariysi bilan ko‘rsatilgan. Modullar bo‘yicha vazifalar taqsimoti ochiqlanmagan.','My portfolio work is represented by the PC configuration and AI-assisted selection flow. Module-by-module ownership is unpublished.'],
 flow:['Budget','Parts','Build']
 },
 'keyllect':{
 purpose:['Онлайн-витрина для покупателей игровых клавиатур, мышей, наушников и аксессуаров. Покупатель может изучить ассортимент, прежде чем перейти к оформлению заказа.','O‘yin klaviaturalari, sichqonchalari, quloqchinlari va aksessuarlari xaridorlari uchun vitrina. Xaridor buyurtmadan oldin assortimentni ko‘radi.','An online showcase for gaming keyboards, mice, headsets and accessories. Shoppers can explore the assortment before moving to order placement.'],
 workflow:['Витрина группирует товары в категории. Раннее направление описано как тёмно-синее, на публичном снимке — чёрный фон и золотой акцент. Русский и узбекский интерфейс обслуживают один ассортимент. Сценарий заказа продолжает работу в Telegram-боте.','Vitrina mahsulotlarni toifalarga ajratadi. Avvalgi yo‘nalish to‘q ko‘k, ochiq suratda qora fon va oltin aksent. Ruscha va o‘zbekcha interfeys bir assortimentga xizmat qiladi. Buyurtma Telegram botda davom etadi.','The storefront groups products by category. The supplied design brief describes a dark blue direction; the current public screenshot shows black and gold. The Russian and Uzbek interfaces serve the same catalog. The order workflow continues in a Telegram bot.'],
 architecture:['Публичный интерфейс использует Next.js и React. Каталог и Telegram образуют отдельные части пользовательского пути. Реализация хранилища, протокол передачи заказа и архитектура CRM не раскрыты.','Ochiq interfeys Next.js va React’da. Katalog va Telegram foydalanuvchi yo‘lining alohida qismlari. Saqlash, buyurtma uzatish va CRM arxitekturasi ochiqlanmagan.','The public frontend uses Next.js and React. The catalog and Telegram are separate parts of the customer journey. Storage, order handoff internals and CRM architecture are unpublished.'],
 role:['В моём портфолио этот кейс показывает двуязычную торговую витрину и переход из каталога к заказу. Keyllect CRM вынесена в архив; подробности её релиза не подтверждены.','Portfolioda keys ikki tilli vitrina va katalogdan buyurtmaga o‘tishni ko‘rsatadi. Keyllect CRM arxivda, reliz tafsilotlari tasdiqlanmagan.','This portfolio case covers the bilingual storefront and its catalog-to-order handoff. Keyllect CRM appears in the archive, with release details unconfirmed.'],
 flow:['Catalog','Product','Telegram']
 },
 'storepcshop':{
 purpose:['Витрина компьютерного магазина для выбора готовых ПК и совместимых комплектующих. Отдельное направление CRM предназначено для внутренних операций магазина.','Tayyor kompyuterlar va qismlar tanlashga mo‘ljallangan do‘kon vitrinası. CRM alohida yo‘nalish bo‘lib, do‘konning ichki ishlariga xizmat qiladi.','A computer store storefront for choosing complete PCs and parts. A separate CRM initiative addresses internal store operations.'],
 workflow:['Публичный магазин объединяет поиск, каталог, сравнение, корзину и конфигуратор. CRM рассматривается отдельно как рабочее место сотрудника, с направлением на настольное приложение.','Ochiq do‘konda qidiruv, katalog, taqqoslash, savat va konfigurator bor. CRM xodimning alohida ish joyi, desktop ilovasi yo‘nalishi bilan.','The storefront brings together search, catalog, comparison, cart and configuration. The separate CRM is intended as a staff workspace, with a desktop application direction.'],
 architecture:['Витрина использует Next.js и React. Для CRM предусмотрены отдельный серверный слой и база операционных данных, связанные с настольным клиентом. СУБД, схема, реализация синхронизации и фактический статус выпуска не подтверждены.','Vitrina Next.js va React’da. CRM desktop mijoziga ulangan alohida server qatlami va operatsion bazani ko‘zda tutadi. MBBT, sxema, sinxronlash va reliz holati tasdiqlanmagan.','The storefront uses Next.js and React. The CRM direction separates the desktop client, server logic and operational database. The database engine, schema, sync implementation and release status are unconfirmed.'],
 role:['Показываю связку клиентского выбора комплектующих с задачами, которые возникают у сотрудников магазина. Публичная витрина и направление CRM имеют самостоятельные сценарии.','Mijozning qismlar tanlovi va do‘kon xodimlari vazifalari bog‘lanishini ko‘rsataman. Ochiq vitrina va CRM alohida ssenariylarga ega.','My case connects customer-facing component selection with the operational problems facing store staff. The public store and CRM direction have distinct workflows.'],
 flow:['Store','Staff client','Data']
 },
 'shark-denta':{
 purpose:['Сайт помогает пациентам найти информацию о клинике и лечении. Отдельный CRM-проект ориентирован на управление процессами стоматологического бизнеса.','Sayt bemorlarga klinika va davolash haqida ma’lumot topishga yordam beradi. Alohida CRM stomatologiya biznesi jarayonlariga qaratilgan.','The website gives patients access to information about the clinic and treatment. A separate CRM project is aimed at dental business operations.'],
 workflow:['На сайте пациент изучает услуги и способы связи. В описанном CRM-сценарии сотрудники ведут внутренние записи, а Eskiz SMS служит каналом операционных уведомлений. Публичный доступ к CRM не подтверждён.','Saytda bemor xizmatlar va aloqa yo‘llarini ko‘radi. CRM ssenariysida xodimlar ichki yozuvlar yuritadi, Eskiz SMS amaliy bildirishnomalar kanali. CRM ochiq kirishi tasdiqlanmagan.','Patients browse services and contact options on the site. The CRM brief covers internal records and operational notifications through Eskiz SMS. Public access to the CRM is unconfirmed.'],
 architecture:['Для публичного сайта указан Next.js и React. В CRM интеграция Eskiz отделяет события внутренней системы от доставки SMS. Состав закрытых модулей, схема данных и параметры доставки не опубликованы.','Ochiq sayt uchun Next.js va React ko‘rsatilgan. CRM’da Eskiz ichki tizim hodisalarini SMS yetkazishdan ajratadi. Yopiq modullar, sxema va yetkazish parametrlari e’lon qilinmagan.','The public site has been identified as Next.js and React. In the CRM, Eskiz connects internal events to SMS delivery. Private modules, data schema and delivery settings are unpublished.'],
 role:['Мой кейс охватывает публичную коммуникацию клиники и направление автоматизации с SMS. Детали распределения работы по модулям не раскрыты.','Keys klinikaning ochiq aloqasi va SMS orqali avtomatlashtirishni qamraydi. Modullar bo‘yicha ish taqsimoti ochiqlanmagan.','My case covers the clinic’s public communication and the SMS automation direction. Module-level ownership is unpublished.'],
 flow:['Clinic','CRM','Eskiz SMS']
 },
 'anori':{
 purpose:['Интернет-магазин Anori Tashkent для покупателей серебряных украшений. Отдельная задача — упростить обновление ассортимента для команды магазина.','Kumush taqinchoq xaridorlari uchun Anori Tashkent onlayn do‘koni. Alohida vazifa — jamoaning assortimentni yangilashini yengillashtirish.','Anori Tashkent is an online store for silver jewelry shoppers. A second goal is to make day-to-day catalog updates easier for the store team.'],
 workflow:['Покупатель просматривает многоязычную витрину. Административный сценарий позволяет управлять товарами и категориями без редактирования интерфейса магазина.','Mijoz ko‘p tilli vitrinani ko‘radi. Administrator mahsulot va toifalarni do‘kon interfeysini tahrirlamay boshqaradi.','Shoppers browse a multilingual storefront. The administration workflow manages products and categories independently of storefront code.'],
 architecture:['React обслуживает публичный интерфейс, Django REST Framework предоставляет API, PostgreSQL хранит данные каталога. Административный контур отвечает за редактирование товаров и категорий.','React ochiq interfeysga, Django REST Framework API’ga xizmat qiladi, PostgreSQL katalogni saqlaydi. Boshqaruv qismi mahsulot va toifalarni tahrirlaydi.','React serves the public UI, Django REST Framework provides the API and PostgreSQL stores catalog data. The administrative side handles product and category editing.'],
 role:['В портфолио Anori показывает полный сценарий от модели каталога и API до витрины и ежедневного обновления ассортимента. Частная схема данных и границы участия по компонентам не опубликованы.','Anori portfolioda katalog modeli va API’dan vitrina hamda kundalik yangilashgacha to‘liq ssenariyni ko‘rsatadi. Ichki sxema va hissalar chegarasi e’lon qilinmagan.','Anori illustrates an end-to-end workflow from catalog data and APIs to the storefront and day-to-day catalog updates. Private schema and component-level ownership are unpublished.'],
 flow:['Admin','DRF','PostgreSQL']
 },
 'bevhub-ai-smm':{
 purpose:['AI-направление для специалистов по соцсетям и команд, которым нужно превращать описание продукта в материал для кампании. Публичная витрина посвящена созданию видео.','Mahsulot tavsifini kampaniya materialiga aylantiradigan ijtimoiy tarmoq mutaxassislari va jamoalar uchun AI yo‘nalishi. Ochiq vitrina video yaratishga bag‘ishlangan.','An AI direction for social media teams turning a product brief into campaign material. The public frontend focuses on video creation.'],
 workflow:['Базовый сценарий начинается с описания продукта, затем переходит к генерации и проверке результата. Расширенный набор медиаинструментов и единая рабочая среда остаются в продуктовом плане.','Asosiy ssenariy mahsulot tavsifidan generatsiya va natijani tekshirishga o‘tadi. Kengroq media vositalari va yagona ish muhiti mahsulot rejasida.','The core workflow starts with a product brief, moves into generation and ends in review. A broader media toolkit and shared work area remain product plans.'],
 architecture:['Публичный интерфейс использует React и Cloudflare Pages. OpenAI API и OpenRouter входят в направление интеграций BevHub; провайдеры и модели, включённые в публичный SMM-демо, не подтверждены.','Ochiq interfeys React va Cloudflare Pages’da. OpenAI API va OpenRouter BevHub integratsiya yo‘nalishiga kiradi; ochiq SMM demodagi provayder va modellar tasdiqlanmagan.','The public frontend uses React and Cloudflare Pages. OpenAI API and OpenRouter are in BevHub’s integration scope; providers and models enabled in the public SMM demo are unconfirmed.'],
 role:['Как основатель BevHub задаю продуктовый сценарий и направление интеграций. Доступ по подписке и токенам рассматривается как концепция; действующий биллинг не заявлен.','BevHub asoschisi sifatida mahsulot ssenariysi va integratsiya yo‘nalishini belgilayman. Obuna va tokenli kirish konsepsiya; amaldagi billing ko‘rsatilmagan.','As BevHub founder, I define the product workflow and integration direction. Subscription and token access is a concept, with no live billing claimed.'],
 flow:['Brief','Generation','Review']
 }
} satisfies Record<string,CaseSheet>

export const archive=[
 {name:'BAHO-MARKET'},
 {name:'Shark Denta CRM',caseId:'shark-denta',body:['Внутренняя система для стоматологии с Eskiz SMS.','Eskiz SMS bilan stomatologiya uchun ichki tizim.','Internal system for a dental business, with Eskiz SMS.']},
 {name:'StorePCShop CRM',caseId:'storepcshop',body:['Внутренний контур компьютерного магазина. Настольный клиент, сервер и база данных описаны как архитектурное направление.','Kompyuter do‘konining ichki tizimi. Desktop mijoz, server va ma’lumotlar bazasi arxitektura yo‘nalishi sifatida tasvirlangan.','The computer shop’s internal system. A desktop client, backend and database are the proposed architectural direction.']},
 {name:'CRM for Keyllect',caseId:'keyllect',body:['CRM-направление рядом с публичным каталогом и Telegram-заказом. Точный состав автоматизации не раскрыт.','Ochiq katalog va Telegram buyurtmasi yonidagi CRM yo‘nalishi. Aniq avtomatlashtirish tarkibi ochiqlanmagan.','A CRM initiative alongside the storefront and Telegram ordering flow. Its automation scope is unpublished.']},
 {name:'BevHub AI',caseId:'bevhub-ai-smm',body:['Более широкое продуктовое направление BevHub. Публичная экспозиция AI SMM показывает одно применение.','BevHub’ning kengroq mahsulot yo‘nalishi. Ochiq AI SMM ekspozitsiyasi uning bir qo‘llanishini ko‘rsatadi.','The broader BevHub AI direction. The public AI SMM exhibit shows one application.']},
 {name:'Dunya Jewellery'},
 {name:'Shahfiya Atelier'},
 {name:'Comfort Mebel'},
 {name:'Jalyuzi Prime'},
 {name:'Resilient Yeot'}
] satisfies {name:string;caseId?:keyof typeof cases;body?:Label}[]

export const company=[
 note(['Публичное направление','Ochiq yo‘nalish','Public product'],[
  'На публичной странице STAI представлена аналитическая оценка недвижимости. Платформа для Узбекистана описывает отчёт о рыночной стоимости объекта, доходности, рисках и рынке района.',
  'STAI ochiq sahifasida ko‘chmas mulkni tahliliy baholash taqdim etilgan. O‘zbekiston uchun platforma obyektning bozor bahosi, daromadliligi, xatarlari va tuman bozori bo‘yicha hisobotni ta’riflaydi.',
  'STAI’s public site presents analytical real-estate valuation. The Uzbekistan-focused platform describes a report on market value, yield, risk and the district property market.'
 ]),
 note(['Как работает студия','Studiya qanday ishlaydi','How the studio works'],[
  'Я совмещаю руководство и разработку. Отправная точка — задача бизнеса и доступные данные. После этого определяю границы первой версии, проектирую серверную часть и интерфейс, проверяю ключевые сценарии и готовлю запуск.',
  'Rahbarlik va dasturlashni birlashtiraman. Boshlanishi — biznes vazifasi va mavjud ma’lumotlar. Keyin birinchi versiya chegarasi, server hamda interfeysni loyihalayman, asosiy ssenariylarni tekshiraman va ishga tushirishni tayyorlayman.',
  'I combine engineering leadership with hands-on development. I begin with the business problem and available data, then define the first release, design the backend and interface, test key workflows and prepare deployment.'
 ]),
 note(['Что можно обсудить','Nimalarni muhokama qilish mumkin','Work we can discuss'],[
  'Веб-приложения, прикладные API, внутренние системы, автоматизация и интеграции. Точный объём зависит от процессов, источников данных и требований к сопровождению.',
  'Veb-ilovalar, amaliy API, ichki tizimlar, avtomatlashtirish va integratsiyalar. Hajm jarayon, ma’lumot manbasi va texnik xizmat talablariga bog‘liq.',
  'Web applications, application APIs, internal systems, automation and integrations. The scope depends on the workflows, data sources and maintenance requirements.'
 ])
]

export const productVision=[
 note(['Открытая витрина','Ochiq vitrina','Public showcase'],[
  'BevHub AI SMM — публичная демонстрация направления. Её заявленный сценарий — видео для соцсетей. Работа генерации от начала до конца и доступность отдельных провайдеров не подтверждены публичной витриной.',
  'BevHub AI SMM yo‘nalishning ochiq namoyishi. Ko‘rsatilgan ssenariy ijtimoiy tarmoq uchun video. To‘liq generatsiya va ayrim provayderlar mavjudligi vitrinda tasdiqlanmagan.',
  'BevHub AI SMM is the public demonstration for the initiative. Its stated workflow is video for social media. The public frontend does not establish successful end-to-end generation or individual provider availability.'
 ]),
 note(['В разработке и планах','Ishlanma va reja','Development direction and plans'],[
  'Планирую собрать подготовку сценария, генерацию медиа и редакторскую проверку в одной рабочей среде. В продуктовой концепции есть подписка и токены за операции генерации. Действующие тарифы, баланс, платёжный запуск и доступность этих функций не заявлены.',
  'Ssenariy tayyorlash, media generatsiyasi va tahrir tekshiruvini bitta muhitda birlashtirish rejalashtirilgan. Obuna va generatsiya uchun tokenlar konsepsiyaga kiradi. Amaldagi tarif, balans va to‘lovlar tasdiqlanmagan.',
  'The product direction brings brief preparation, media generation and editorial review into one workspace. The access concept combines a subscription with tokens for generation. Live pricing, balances and payments are unconfirmed.'
 ]),
 note(['Как выглядит рабочий процесс','Ish jarayoni qanday','Workflow design'],[
  'Загрузить описание, выбрать формат, получить черновик и оценить его перед публикацией. Для автоматизации важны понятное состояние задачи, обработка ошибки и возможность повторить операцию с изменёнными вводными.',
  'Tavsif kiritish, format tanlash, qoralama olish va e’lon qilishdan oldin baholash. Avtomatlashtirishda topshiriq holati, xatoni qayta ishlash va yangilangan kirish bilan takrorlash muhim.',
  'Provide a brief, choose a format, generate a draft and review it before publication. Automation needs visible job status, error handling and a way to retry with revised inputs.'
 ])
]

export const expandedServices=[
 note(['Бэкенд-разработка','Backend dasturlash','Backend development'],[
  'Когда правила бизнеса разбросаны по интерфейсам, проектирую серверный слой, который применяет их последовательно. На выходе — модули бизнес-логики, проверка ввода и обработка ошибок.',
  'Biznes qoidalari turli interfeyslarda tarqoq bo‘lsa, ularni bir xil qo‘llaydigan server qatlamini loyihalayman. Natija — biznes mantiqi, kiritish tekshiruvi va xatolarni qayta ishlash.',
  'When business rules are scattered across interfaces, I move them into a consistent server layer. Deliverables include business logic modules, validation and error handling.'
 ]),
 note(['Фулстек-приложения','Full-stack ilovalar','Full-stack web applications'],[
  'Для новой системы или кабинета связываю интерфейс, API и данные. Клиент получает рабочие пользовательские сценарии, согласованную структуру приложения и инструкции по запуску.',
  'Yangi tizim yoki kabinet uchun interfeys, API va ma’lumotlarni bog‘layman. Mijoz ishlaydigan ssenariylar, kelishilgan tuzilma va ishga tushirish yo‘riqnomasini oladi.',
  'For a new portal or product, I connect the interface, API and data. You receive working user flows, a coherent application structure and launch instructions.'
 ]),
 note(['Электронная коммерция','Elektron tijorat','E-commerce platforms'],[
  'Когда каталог, цены и заказы требуют ручной координации, настраиваю витрину и управление ассортиментом. Результат может включать поиск, корзину, кабинет администратора и согласованный маршрут заказа.',
  'Katalog, narx va buyurtmalar qo‘lda muvofiqlashtirilsa, vitrina va assortiment boshqaruvini yarataman. Natijaga qidiruv, savat, admin kabineti va buyurtma jarayoni kirishi mumkin.',
  'When catalog, pricing and orders require manual coordination, I build the storefront and catalog management. Scope can include search, cart, admin tools and an agreed order handoff.'
 ]),
 note(['CRM и ERP','CRM va ERP','CRM and ERP systems'],[
  'Когда операции живут в таблицах и переписке, моделирую записи, статусы и доступ. Клиент получает рабочее пространство для основных процессов и правила переходов между ними.',
  'Amallar jadval va yozishmalarda bo‘lsa, yozuvlar, holatlar va ruxsatlarni modellashtiraman. Mijoz asosiy jarayonlar ish muhiti va o‘tish qoidalarini oladi.',
  'When operations rely on spreadsheets and chat, I model records, statuses and access. You receive a workspace for the agreed processes and rules for advancing work.'
 ]),
 note(['Telegram-боты','Telegram botlari','Telegram bots'],[
  'Переношу понятные повторяемые действия в Telegram. На выходе — бот с командами, диалогами, обработкой событий и связью с вашим сервисом.',
  'Takrorlanadigan amallarni Telegram’ga o‘tkazaman. Natija — buyruqlar, dialoglar, hodisalar ishlovi va xizmatingiz bilan ulanishga ega bot.',
  'I move repeatable actions into Telegram. The deliverable is a bot with commands, conversation flows, event handling and a connection to your service.'
 ]),
 note(['Разработка REST API','REST API yaratish','REST API development'],[
  'Если веб-клиент и партнёры нуждаются в общем контракте, проектирую ресурсы, доступ и форматы ответа. Вы получаете реализованные эндпоинты и описание способов интеграции.',
  'Veb mijoz va hamkorlarga umumiy kontrakt kerak bo‘lsa, resurs, ruxsat va javob formatini loyihalayman. Natija — ishlaydigan endpointlar va integratsiya tavsifi.',
  'If clients and partners need a shared contract, I design resources, access and response formats. You receive implemented endpoints and integration documentation.'
 ]),
 note(['Проектирование баз данных','Bazalarni loyihalash','Database design'],[
  'Когда записи дублируются или сложно обновляются, описываю сущности, связи, ограничения и индексы. Вы получаете схему и миграции под конкретные операции приложения.',
  'Yozuvlar takrorlansa yoki yangilash qiyin bo‘lsa, obyektlar, aloqalar, cheklovlar va indekslarni belgilayman. Natija — ilova amallariga mos sxema va migratsiyalar.',
  'When records duplicate or become difficult to update, I design entities, relationships, constraints and indexes. You receive a schema and migrations matched to application workflows.'
 ]),
 note(['Интеграции ИИ и LLM','AI va LLM integratsiyasi','AI and LLM integration'],[
  'Для генерации, классификации или извлечения данных связываю модель с прикладным сценарием. На выходе — интеграция с подготовкой ввода, обработкой ошибок и местом для человеческой проверки.',
  'Generatsiya, tasnif yoki ajratib olishda modelni amaliy ssenariyga ulayman. Natija — kirishni tayyorlash, xatolarni qayta ishlash va inson tekshiruvi bilan integratsiya.',
  'For generation, classification or extraction, I connect a model to the application workflow. You receive an integration with input preparation, error handling and a review step.'
 ]),
 note(['SMS и платежи','SMS va to‘lovlar','SMS and payments'],[
  'Когда приложение должно отправлять SMS или подтверждать оплату, связываю события и ответы провайдера. Результат — согласованные статусы, обработка повторных событий и сценарии сбоя.',
  'SMS yoki to‘lovni tasdiqlash kerak bo‘lsa, hodisalar va provayder javoblarini bog‘layman. Natija — kelishilgan holatlar, takroriy hodisalar va xatolar ishlovi.',
  'When an application needs SMS delivery or payment confirmation, I connect its events to provider responses. You receive status handling, duplicate-event handling and failure paths.'
 ]),
 note(['Автоматизация процессов','Jarayonlarni avtomatlashtirish','Business automation'],[
  'Для ручных повторяющихся операций определяю триггер, условия и результат. Вы получаете автоматический сценарий и способ увидеть, когда он сработал или потребовал вмешательства.',
  'Takroriy qo‘lda amallar uchun trigger, shart va natijani belgilayman. Mijoz avtomatik ssenariy va uning ishlashi yoki aralashuv zaruratini ko‘rish usulini oladi.',
  'For repetitive manual work, I define the trigger, conditions and result. You receive an automated workflow with visibility into whether it succeeded or needs intervention.'
 ]),
 note(['Развёртывание и инфраструктура','Joylashtirish va infratuzilma','Deployment and infrastructure'],[
  'Чтобы выпуск можно было повторять, настраиваю окружение, сборку и запуск. Вы получаете согласованную конфигурацию, процедуру релиза и базовую диагностику.',
  'Reliz takrorlanuvchi bo‘lishi uchun muhit, yig‘ish va ishga tushirishni sozlayman. Natija — kelishilgan konfiguratsiya, reliz tartibi va asosiy diagnostika.',
  'To make releases repeatable, I configure the environment, build and runtime. Deliverables include an agreed configuration, release procedure and baseline diagnostics.'
 ]),
 note(['Сопровождение и отладка','Xizmat va diagnostika','Maintenance and debugging'],[
  'Если рабочий сценарий ломается, воспроизвожу проблему и проверяю её причину. Вы получаете исправление, проверку затронутых сценариев и объяснение изменений.',
  'Ish jarayoni buzilsa, muammoni qayta keltirib chiqaraman va sababni tekshiraman. Mijoz tuzatish, tegishli ssenariylar tekshiruvi va o‘zgarish izohini oladi.',
  'When a production workflow breaks, I reproduce it and isolate the cause. You receive a fix, verification of affected workflows and an explanation of what changed.'
 ])
]
