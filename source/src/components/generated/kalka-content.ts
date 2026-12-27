
export const locales=['ru','uz','en'] as const
export type Locale=typeof locales[number]
export const sections=['about','skills','work','studio','bevhub','services','contact'] as const
export type Chapter=typeof sections[number]
export const destinations=['home',...sections] as const
export type Destination=typeof destinations[number]
export type Label=readonly [string,string,string]
export const tr=(locale:Locale,text:Label)=>text[locales.indexOf(locale)]
export const bevhubPageUrl=globalThis.location?.protocol==='file:'?'https://bevhub.dpdns.org/bevhub/':'/bevhub/'
export const copy={
 fallback:['Доступны все разделы через указатель','Barcha bo‘limlar yo‘lko‘rsatkichda ochiq','All sections are available through the index'],
 fallbackNext:['Следующий раздел','Keyingi bo‘lim','Next section'],
 remote:['Стрелки для навигации','Yo‘nalish tugmalari bilan boshqaring','Use the arrow keys to explore'],
 name:['Суннат Касимов','Sunnat Kasimov','Sunnat Kasimov'],
 first:['Суннат','Sunnat','Sunnat'],
 last:['Касимов','Kasimov','Kasimov'],
 role:['Фулстек-разработчик и специалист по бэкенду','Full-stack dasturchi va backend mutaxassisi','Full-Stack Developer · Backend Specialist'],
 homeWork:['Создаю веб-продукты, серверные системы и инструменты с ИИ.','Veb-mahsulotlar, server tizimlari va AI vositalarini yarataman.','I build web products, backend systems and AI tools.'],
 viewWork:['Смотреть работы','Ishlarni ko‘rish','View my work'],
 home:['Главная','Bosh sahifa','Home'],
 continueHome:['Прокрутите дальше, чтобы вернуться на главную','Bosh sahifaga qaytish uchun aylantirishda davom eting','Keep scrolling to return home'],
 index:['Указатель','Yo‘lko‘rsatkich','Index'],
 nav:['Разделы портфолио','Portfolio bo‘limlari','Portfolio sections'],
 return:['В коридор','Yo‘lakka qaytish','Back to corridor'],
 reset:['К началу','Boshiga','Back to entrance'],
 enter:['Исследовать коридор','Yo‘lak bo‘ylab','Explore the corridor'],
 scroll:['Прокрутите или потяните','Aylantiring yoki suring','Scroll or drag to explore'],
 swipe:['Смахните вверх или вниз','Yuqoriga yoki pastga suring','Swipe up or down'],
 keyboard:['Коридор портфолио. Для перемещения используйте прокрутку или стрелки.','Portfolio yo‘lagi. Aylantiring yoki yo‘nalish tugmalaridan foydalaning.','Portfolio corridor. Scroll or use the arrow keys to move.'],
 close:['Закрыть','Yopish','Close'],
 lang:['Язык','Til','Language'],
 travel:['Переход в раздел','Bo‘limga o‘tish','Entering section'],
 website:['Открыть сайт','Saytni ochish','Visit website'],
 projectList:['Экспонаты галереи','Galereya eksponatlari','Gallery exhibits'],
 stack:['Подтверждённые технологии','Tasdiqlangan texnologiyalar','Verified technologies'],
 phone:['Телефон','Telefon','Phone'],
 channel:['Канал BevHub','BevHub kanali','BevHub channel'],
 chapterProgress:['Прогресс по разделам','Bo‘limlar bo‘yicha jarayon','Section progress'],
 projectRoles:['Технологии, видимые в публичной версии проекта.','Loyihaning ochiq versiyasida aniqlangan texnologiyalar.','Technologies identified in the public build.']
} as const satisfies Record<string,Label>
export const homeSeo={
 title:['Sunnat Kasimov — Full-Stack разработчик | S|K','Sunnat Kasimov — Full-Stack dasturchi | S|K','Sunnat Kasimov — Full-Stack Developer | S|K'],
 description:[
  'Портфолио Сунната Касимова, Full-Stack разработчика из Узбекистана. Бэкенд, веб-приложения, проекты, компания STAI и AI-направление BevHub.',
  'O‘zbekistonlik Full-Stack dasturchi Sunnat Kasimov portfeli. Backend, veb-ilovalar, loyihalar, STAI va BevHub sun’iy intellekt yo‘nalishi.',
  'Portfolio of Sunnat Kasimov, a full-stack developer from Uzbekistan. Explore backend and web projects, the software company STAI, and the BevHub AI initiative.'
 ]
} as const satisfies Record<string,Label>
export const chapters={
 about:{title:['Обо мне','Men haqimda','About'],ink:'blue',intro:['Пишу серверную логику и создаю веб-приложения целиком, от модели данных до интерфейса.','Server mantiqini yozaman va veb-ilovalarni ma’lumotlar modelidan interfeysgacha yarataman.','I write backend logic and build web applications from the data model through to the interface.']},
 skills:{title:['Навыки','Ko‘nikmalar','Skills'],ink:'red',intro:['Откройте секцию стенда, чтобы изучить инструменты и задачи, для которых я их использую.','Asboblar va ular bilan bajaradigan vazifalarimni ko‘rish uchun stend bo‘limini oching.','Open any part of the exhibit to see the tools I use and the work they support.']},
 work:{title:['Проекты','Loyihalar','Projects'],ink:'blue',intro:['Иллюстрированные кейсы и каталог сайтов.','Illyustratsiyali keyslar va saytlar katalogi.','Illustrated case studies and a directory of sites.']},
 studio:{title:['STAI','STAI','STAI'],ink:'red',intro:['STAI Analytics — платформа аналитической оценки недвижимости в Узбекистане.','STAI Analytics — O‘zbekistonda ko‘chmas mulkni tahliliy baholash platformasi.','STAI Analytics is a property valuation platform for Uzbekistan.']},
 bevhub:{title:['BevHub','BevHub','BevHub'],ink:'blue',intro:['BevHub — моё продуктовое направление в области искусственного интеллекта.','BevHub — mening sun’iy intellektga yo‘naltirilgan mahsulot yo‘nalishim.','BevHub is my product initiative in artificial intelligence.']},
 services:{title:['Услуги','Xizmatlar','Services'],ink:'blue',intro:['Разработка веб-продуктов, интеграции и запуск. Выберите задачу, чтобы раскрыть подробности.','Veb-mahsulotlar yaratish, integratsiyalar va ishga tushirish. Batafsil ko‘rish uchun vazifani tanlang.','Web product development, integration and deployment. Select a service for details.']},
 contact:{title:['Контакты','Aloqa','Contact'],ink:'red',intro:['Обсудим ваш проект. Мне можно напрямую написать в Telegram или позвонить.','Loyihangizni muhokama qilaylik. Menga Telegram orqali yozishingiz yoki telefon qilishingiz mumkin.','Let’s talk about your project. You can reach me directly on Telegram or by phone.']}
} satisfies Record<Chapter,{title:Label;ink:string;intro:Label}>

export const projects=[
 {id:'gamezonebuild',name:'GameZoneBuild',link:'https://gamezonebuild.uz',stack:['React'],tone:'blue',desc:['Веб-проект по подбору комплектующих и сборке игровых компьютеров.','O‘yin kompyuterlarini yig‘ish va qismlarini tanlashga oid veb-loyiha.','A web project for choosing components and configuring gaming PCs.']},
 {id:'keyllect',name:'Keyllect',link:'https://keyllect.com',stack:['Next.js','React'],tone:'red',desc:['Интернет-магазин игровой периферии с каталогом клавиатур, мышей, наушников и аксессуаров.','Klaviatura, sichqoncha, quloqchin va aksessuarlar katalogiga ega o‘yin qurilmalari do‘koni.','An online store for gaming keyboards, mice, headsets and accessories.']},
 {id:'storepcshop',name:'StorePCShop',link:'https://storepcshop.uz',stack:['Next.js','React'],tone:'blue',desc:['Магазин готовых игровых ПК и комплектующих с каталогом, сравнением и конфигуратором сборок.','Katalog, taqqoslash va yig‘ish konfiguratoriga ega o‘yin kompyuterlari va qismlari do‘koni.','A store for gaming PCs and parts with a catalog, comparisons and a build configurator.']},
 {id:'shark-denta',name:'Shark Denta',link:'https://sharkdenta.uz',stack:['Next.js','React','Eskiz SMS (CRM)'],tone:'green',desc:['Сайт стоматологической клиники в Ташкенте с информацией о лечении.','Toshkentdagi stomatologiya klinikasi sayti, davolash haqida ma’lumot beradi.','A website for a dental clinic in Tashkent with information about treatment.']},
 {id:'anori',name:'Anori',link:'https://anori.uz',stack:['React','Django','Django REST Framework','PostgreSQL'],tone:'plum',desc:['Веб-витрина серебряных украшений Anori в Ташкенте.','Toshkentdagi Anori kumush taqinchoqlarining veb-vitrinasi.','An online showcase for Anori silver jewelry in Tashkent.']},
 {id:'bevhub-ai-smm',name:'BevHub AI SMM',link:'https://bevhubai-smm.pages.dev/',stack:['React','Cloudflare Pages'],tone:'ochre',desc:['Веб-продукт BevHub для создания видео с помощью ИИ и работы с контентом для соцсетей.','BevHub’ning AI yordamida video yaratish va ijtimoiy tarmoqlar uchun kontent bilan ishlash mahsuloti.','A BevHub web product for AI-assisted video creation and social media content.']}
] satisfies {id:string;name:string;link:string;stack:string[];tone:string;desc:Label}[]

export const studio = {
 body:['Публичный проект STAI посвящён аналитической оценке недвижимости. В студии я совмещаю руководство разработкой с проектированием и реализацией продукта.','STAI’ning ochiq loyihasi ko‘chmas mulkni tahliliy baholashga bag‘ishlangan. Studiyada mahsulotni loyihalash va ishlab chiqish bilan birga dasturlashga rahbarlik qilaman.','STAI’s public product focuses on real estate valuation and analytics. At the studio I combine engineering leadership with product design and implementation.'],
 link:'https://www.stai.uz/uz/analytics-landing'
} satisfies {body:Label;link:string}

export const bevhub = {
 vision:['Идея BevHub — собрать работу с AI-контентом в одном процессе. Публичный пример — создание видео для задач SMM.','BevHub g‘oyasi — AI-kontent bilan ishlashni bitta jarayonga birlashtirish. Ochiq misol — SMM uchun video yaratish.','BevHub’s vision is to bring AI content work into one workflow. Its public example is video creation for social media.'],
 video:['Создание видео','Video yaratish','Video creation'],
 source:['Описание продукта','Mahsulot tavsifi','Product brief'],
 generation:['Генерация видео','Video generatsiyasi','AI video generation'],
 output:['Контент для соцсетей','Ijtimoiy tarmoq kontenti','Social media creative'],
 channel:['Канал проекта','Loyiha kanali','Project channel']
} satisfies Record<string,Label>

export const contacts=[
 {title:['Telegram','Telegram','Telegram'],handle:'@kas1mov_sa',href:'https://t.me/kas1mov_sa'},
 {title:copy.channel,handle:'@BevHub',href:'https://t.me/BevHub'},
 {title:['Instagram','Instagram','Instagram'],handle:'@kas1mov_sa',href:'https://instagram.com/kas1mov_sa'},
 {title:['Instagram','Instagram','Instagram'],handle:'@getbevhub',href:'https://instagram.com/getbevhub'},
 {title:copy.phone,handle:'+998 99 050 19 18',href:'tel:+998990501918'}
] satisfies {title:Label;handle:string;href:string}[]
