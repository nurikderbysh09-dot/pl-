/* Настройки Sapat.Kana: язык, тема, размер текста, «Нашёл ошибку?», полезные предметы.
   Подключается в <head> каждой страницы. Переводы: строка «русский|кыргызча|English». */
(function() {
    var PROF = {};
    var UI = "\n\
Главная|Башкы бет|Home\n\
Калькулятор ОРТ|ЖРТ калькулятору|ORT Calculator\n\
Поиск профессий|Кесип издөө|Find a Career\n\
Все заведения|Бардык окуу жайлар|All Institutions\n\
Настройки|Жөндөөлөр|Settings\n\
Нашёл ошибку?|Ката таптыңбы?|Found a mistake?\n\
Язык|Тил|Language\n\
Тема|Тема|Theme\n\
Тёмная|Караңгы|Dark\n\
Светлая|Жарык|Light\n\
Для глаз|Көзгө жумшак|Eye comfort\n\
Размер текста|Тексттин өлчөмү|Text size\n\
Обычный|Кадимки|Normal\n\
Крупный|Чоң|Large\n\
Готово|Даяр|Done\n\
Что не так? Напиши коротко:|Эмне туура эмес? Кыскача жаз:|What is wrong? Describe it briefly:\n\
Например: неверная цена или балл|Мисалы: баасы же балы туура эмес|For example: wrong price or score\n\
Скопировать текст|Текстти көчүрүү|Copy text\n\
Написать на email|Email жазуу|Send email\n\
Отправить через Telegram|Telegram аркылуу жөнөтүү|Send via Telegram\n\
Сообщение не отправляется само. Отправь его на sapatkana.com@gmail.com. В Telegram нужно самому выбрать получателя.|Билдирүү өзү жөнөтүлбөйт. Аны sapatkana.com@gmail.com дарегине жөнөт. Telegram'да алуучуну өзүң танда.|The message is not sent automatically. Send it to sapatkana.com@gmail.com. In Telegram, choose the recipient yourself.\n\
Сначала напиши, что не так.|Адегенде эмне туура эмес экенин жаз.|Please describe the problem first.\n\
Текст скопирован|Текст көчүрүлдү|Text copied\n\
Скопируй текст:|Текстти көчүр:|Copy the text:\n\
Полезные школьные предметы|Пайдалуу мектеп сабактары|Useful school subjects\n\
ОРТ для медицинских вузов: химия и биология|Медициналык ЖОЖдор үчүн ЖРТ: химия жана биология|ORT for medical universities: chemistry and biology\n\
Предметы ОРТ уточняй в приёмной комиссии|ЖРТ сабактарын кабыл алуу комиссиясынан такта|Confirm ORT subjects with the admissions office\n\
математика|математика|maths\n\
информатика|информатика|computer science\n\
физика|физика|physics\n\
химия|химия|chemistry\n\
биология|биология|biology\n\
география|география|geography\n\
история|тарых|history\n\
обществознание|коом таануу|social studies\n\
языки|тилдер|languages\n\
английский язык|англис тили|English\n\
русский язык и литература|орус тили жана адабияты|Russian language and literature\n\
кыргызский язык и литература|кыргыз тили жана адабияты|Kyrgyz language and literature\n\
литература|адабият|literature\n\
черчение|чийүү|technical drawing\n\
рисование|сүрөт тартуу|art\n\
музыка|музыка|music\n\
технология (труд)|технология (эмгек)|design and technology\n\
физкультура|дене тарбия|physical education\n\
Справочник|Маалымдама:|Guide\n\
ОРТ 2026|ЖРТ 2026|ORT 2026\n\
Пороги|Босоголор|Thresholds\n\
Профили|Профилдер|Subjects\n\
Льготы|Жеңилдиктер|Benefits\n\
Даты|Күндөр|Dates\n\
Пороговые баллы (приём 2026)|Босого баллдар (2026-жылкы кабыл алуу)|Minimum scores (2026 admissions)\n\
Основной тест, вузы:|Негизги тест, ЖОЖдор:|Main test, universities:\n\
Направление|Багыт|Field\n\
Грант|Грант|Grant\n\
Контракт|Контракт|Contract\n\
Общий порог|Жалпы босого|General minimum\n\
Медицина (здравоохранение)|Медицина (саламаттык сактоо)|Medicine (healthcare)\n\
Педагогика|Педагогика|Education\n\
Сельское хозяйство|Айыл чарбасы|Agriculture\n\
Предметные тесты:|Предметтик тесттер:|Subject tests:\n\
минимум 60 баллов.|кеминде 60 балл.|at least 60 points.\n\
После 9 класса:|9-класстан кийин:|After grade 9:\n\
в колледж можно поступить без ОРТ, по свидетельству об основном общем образовании. Есть ли приём после 9 класса на нужную специальность, уточняйте в колледже.|колледжге ЖРТсыз, негизги жалпы билим тууралуу күбөлүк менен тапшырса болот. Керектүү адистикке 9-класстан кийин кабыл алуу бар-жогун колледжден тактаңыз.|you can enter college without the ORT, with your basic education certificate. Ask the college whether your programme accepts students after grade 9.\n\
После 11 класса:|11-класстан кийин:|After grade 11:\n\
для поступления в колледж нужен ОРТ. Пороги: для большинства специальностей 90 баллов; медицина и педагогика: 95 на грант, 90 на контракт; сельское хозяйство: 80.|колледжге тапшыруу үчүн ЖРТ керек. Босоголор: көпчүлүк адистиктерге 90 балл; медицина жана педагогика: грантка 95, контрактка 90; айыл чарбасы: 80.|the ORT is required for college. Minimums: 90 for most programmes; medicine and education: 95 grant, 90 contract; agriculture: 80.\n\
Пороги на 2027 год уточняйте после их официального утверждения. 26 ноября 2026 года на общественное обсуждение вынесли проект об отмене обязательного ОРТ для колледжей после 11 класса. Это пока только проект: следите за новостями.|2027-жылдын босоголорун расмий бекитилгенден кийин тактаңыз. 2026-жылдын 26-ноябрында 11-класстан кийин колледжге милдеттүү ЖРТны жокко чыгаруу долбоору коомдук талкууга коюлду. Бул азырынча долбоор гана: жаңылыктарды байкап туруңуз.|Check the 2027 minimums once officially approved. On 26 November 2026 a draft to drop the compulsory ORT for college after grade 11 was opened for public discussion. It is only a draft: follow the news.\n\
Профильные предметы|Профилдик сабактар|Profile subjects\n\
При регистрации на ОРТ необходимо выбрать профильные предметные тесты (например, химия и биология для медицинских направлений или математика и физика для инженерно-технических), соответствующие выбранной специальности.|ЖРТга катталууда тандалган адистикке ылайык профилдик предметтик тесттерди тандоо керек (мисалы, медицинага химия жана биология, инженердик-техникалык багыттарга математика жана физика).|When registering for the ORT, choose the subject tests that match your programme (for example, chemistry and biology for medicine, or maths and physics for engineering).\n\
Для абитуриентов с инвалидностью I и II групп, инвалидностью с детства, детей-сирот и детей, оставшихся без попечения родителей, действуют отдельные пороги. В вузах это 90 баллов на грант и контракт, кроме медицинских и фармацевтических специальностей.|I жана II топтогу майыптыгы бар, бала кезинен майып абитуриенттерге, жетим жана ата-энесинин кароосуз калган балдарга өзүнчө босоголор бар. ЖОЖдордо грантка жана контрактка 90 балл, медициналык жана фармацевтикалык адистиктерден тышкары.|Separate minimums apply to applicants with group I or II disabilities, childhood disabilities, orphans and children without parental care. At universities it is 90 for grant and contract places, except medicine and pharmacy.\n\
О квотах для других категорий (например, для жителей высокогорных и отдалённых районов) уточняйте в приёмной комиссии.|Башка категориялардын квоталарын (мисалы, бийик тоолуу жана алыскы аймактардын тургундары үчүн) кабыл алуу комиссиясынан тактаңыз.|Ask the admissions office about quotas for other groups (for example, residents of high-mountain and remote areas).\n\
Даты ОРТ|ЖРТ күндөрү|ORT dates\n\
Основной ОРТ 2026 уже прошёл:|2026-жылкы негизги ЖРТ өтүп кетти:|The main 2026 ORT is over:\n\
тестирование было 16–23 мая 2026 года, регистрация была открыта до 2 апреля.|тестирлөө 2026-жылдын 16–23-майында болду, каттоо 2-апрелге чейин ачык болчу.|testing was held 16–23 May 2026; registration was open until 2 April.\n\
Зимний приём (только контракт):|Кышкы кабыл алуу (контракт гана):|Winter intake (contract only):\n\
регистрация шла 14–29 октября, тестирование было предварительно назначено на 20–22 ноября 2026 года.|каттоо 14–29-октябрда жүрдү, тестирлөө алдын ала 2026-жылдын 20–22-ноябрына белгиленген.|registration ran 14–29 October; testing was provisionally set for 20–22 November 2026.\n\
ОРТ 2027:|ЖРТ 2027:|ORT 2027:\n\
следите за объявлениями ЦООМО на сайте|ЦООМОнун кулактандырууларын бул сайттан байкаңыз:|follow announcements from the testing centre at\n\
Какая сфера|Кайсы тармак|Which field\n\
тебе подходит?|сага туура келет?|suits you?\n\
6 коротких вопросов. Это подсказка для поиска, а не психологический тест.|6 кыска суроо. Бул психологиялык тест эмес, издөөгө жардам.|6 short questions. This is a search hint, not a psychological test.\n\
Начать тест|Тестти баштоо|Start the quiz\n\
Каталог|Каталог:|Catalogue of\n\
Профессии|Кесиптер|Careers\n\
Медицина и Хирургия|Медицина жана хирургия|Medicine and Surgery\n\
Юриспруденция|Юриспруденция|Law\n\
Экономика|Экономика|Economics\n\
Какие уроки тебе интереснее?|Кайсы сабактар сага кызыктуураак?|Which lessons interest you more?\n\
Математика и информатика|Математика жана информатика|Maths and computing\n\
Биология и химия|Биология жана химия|Biology and chemistry\n\
История, языки, обществознание|Тарых, тилдер, коом таануу|History, languages, social studies\n\
Труд, черчение, рисование|Эмгек, чийүү, сүрөт|Crafts, drawing, art\n\
Чем приятнее заняться в свободное время?|Бош убакта эмне кылган жагымдуу?|What do you enjoy in your free time?\n\
Разбираться в технике и программах|Техника жана программаларды үйрөнүү|Exploring tech and software\n\
Помогать и объяснять|Жардам берүү жана түшүндүрүү|Helping and explaining\n\
Придумывать и рисовать|Ойлоп табуу жана сүрөт тартуу|Inventing and drawing\n\
Мастерить своими руками|Колдон нерсе жасоо|Making things by hand\n\
Где тебе хотелось бы работать?|Кайда иштегиң келет?|Where would you like to work?\n\
За компьютером|Компьютерде|At a computer\n\
С людьми|Адамдар менен|With people\n\
На объекте или в дороге|Объектте же жолдо|On site or on the road\n\
В лаборатории или на природе|Лабораторияда же жаратылышта|In a lab or outdoors\n\
Что у тебя получается лучше?|Сенин колуңдан эмне жакшыраак келет?|What are you best at?\n\
Считать и планировать|Эсептөө жана пландоо|Counting and planning\n\
Спорить и доказывать|Талашуу жана далилдөө|Arguing and proving\n\
Замечать детали|Майда-чүйдөнү байкоо|Noticing details\n\
Чинить и собирать|Оңдоо жана чогултуу|Fixing and assembling\n\
Какой результат радует больше?|Кайсы натыйжа көбүрөөк кубандырат?|Which result makes you happiest?\n\
Человеку стало лучше|Адамга жакшы болуп калды|Someone feels better\n\
Что-то построено или заработало|Бир нерсе курулду же иштеп кетти|Something got built or started working\n\
Получилось красиво|Кооз болуп чыкты|It looks beautiful\n\
Восстановлена справедливость|Адилеттик орноду|Justice is restored\n\
Что тебе ближе?|Сага эмне жакыныраак?|What is closer to you?\n\
Новые технологии|Жаңы технологиялар|New technology\n\
Бизнес и деньги|Бизнес жана акча|Business and money\n\
Машины, поезда, самолёты|Унаалар, поезддер, учактар|Cars, trains, planes\n\
Растения и животные|Өсүмдүктөр жана жаныбарлар|Plants and animals\n\
Твой результат|Сенин жыйынтыгың|Your result\n\
Начни изучать с этих сфер. Нажми, чтобы увидеть профессии.|Ушул тармактардан баштап изилде. Кесиптерди көрүү үчүн бас.|Start with these fields. Tap to see careers.\n\
Пройти заново|Кайра өтүү|Start again\n\
IT|IT|IT\n\
IT-сфера|IT тармагы|IT\n\
Техника|Техника|Technology\n\
Строительство|Курулуш|Construction\n\
Стройка|Курулуш|Construction\n\
Производство|Өндүрүш|Manufacturing\n\
Транспорт|Транспорт|Transport\n\
Медицина|Медицина|Medicine\n\
Наука|Илим|Science\n\
Гуманитарные|Гуманитардык|Humanities\n\
Сервис|Тейлөө|Services\n\
Искусство|Искусство|Arts\n\
Учителя|Мугалимдер|Teachers\n\
Сельское хоз.|Айыл чарба|Agriculture\n\
Все|Баары|All\n\
Все сферы|Бардык тармактар|All fields\n\
ВУЗы|ЖОЖдор|Universities\n\
Колледжи|Колледждер|Colleges\n\
Проф. лицей|Кесиптик лицей|Vocational\n\
Проф.лицей|Кесиптик лицей|Vocational\n\
Найти|Издөө|Search\n\
Твой балл ОРТ|Сенин ЖРТ балың|Your ORT score\n\
для поступления в колледж нужен ОРТ. Введи свой балл в калькулятор.|колледжге тапшыруу үчүн ЖРТ керек. Балыңды калькуляторго киргиз.|the ORT is required for college. Enter your score in the calculator.\n\
для поступления в колледж нужен ОРТ.|колледжге тапшыруу үчүн ЖРТ керек.|the ORT is required for college.\n\
в колледж можно поступить без ОРТ, по свидетельству об основном общем образовании. Есть ли приём после 9 класса на нужную специальность, уточняйте в колледже. Балл вводить не нужно: нажми кнопку «Колледжи» и не нажимай «Найти» с баллом.|колледжге ЖРТсыз, негизги жалпы билим тууралуу күбөлүк менен тапшырса болот. Керектүү адистикке 9-класстан кийин кабыл алуу бар-жогун колледжден тактаңыз. Балл киргизүүнүн кереги жок: «Колледждер» баскычын бас.|you can enter college without the ORT, with your basic education certificate. Ask the college whether your programme accepts students after grade 9. No score is needed: just tap “Colleges”.\n\
Калькулятор рассчитан на выпускников 11 классов. Он учитывает только балл основного теста и сравнивает его с минимумом для контракта. Это не гарантия поступления: проходной балл на грант обычно выше, а для некоторых специальностей нужны предметные тесты.|Калькулятор 11-класстын бүтүрүүчүлөрү үчүн. Ал негизги тесттин балын гана эске алып, контракттын минимуму менен салыштырат. Бул кабыл алынуунун кепилдиги эмес: грантка өтүү балы адатта жогору, айрым адистиктерге предметтик тесттер керек.|The calculator is for grade 11 leavers. It uses only the main test score and compares it with the contract minimum. It does not guarantee admission: grant scores are usually higher and some programmes need subject tests.\n\
⚠️ Данные могут отличаться. Уточняйте информацию в приёмной комиссии вуза.|⚠️ Маалымат айырмаланышы мүмкүн. ЖОЖдун кабыл алуу комиссиясынан тактаңыз.|⚠️ Data may differ. Check with the university admissions office.\n\
⚠️ Данные могут отличаться. Уточняйте актуальные проходные баллы и стоимость обучения в приёмной комиссии вуза.|⚠️ Маалымат айырмаланышы мүмкүн. Өтүү балын жана окуу акысын кабыл алуу комиссиясынан тактаңыз.|⚠️ Data may differ. Check current scores and tuition with the admissions office.\n\
Каталог Учебных Заведений|Окуу жайлардын каталогу|Catalogue of Institutions\n\
Введи профессию, вуз или направление...|Кесипти, ЖОЖду же багытты жаз...|Type a career, university or field...\n\
❤️ Избранное|❤️ Тандалгандар|❤️ Favourites\n\
🔥 Востребованные|🔥 Суроо-талап барлар|🔥 In demand\n\
🎯 Мой балл ОРТ:|🎯 Менин ЖРТ балым:|🎯 My ORT score:\n\
например, 125|мисалы, 125|e.g. 125\n\
📍 Все города|📍 Бардык шаарлар|📍 All cities\n\
🔥 отмечает профессии из групп, на которые есть спрос по|🔥 белгиси эмгек рыногунда суроо-талап бар топтогу кесиптерди көрсөтөт:|🔥 marks careers in groups that are in demand according to a\n\
обзору рынка труда (июль 2026)|эмгек рыногуна сереп (2026-ж. июль)|labour market review (July 2026)\n\
. Это не гарантия работы. При выборе города скрываются профессии, для которых заведения пока не указаны.|. Бул жумуш кепилдиги эмес. Шаар тандалганда окуу жайы көрсөтүлө элек кесиптер жашырылат.|. This does not guarantee a job. Choosing a city hides careers with no listed institution.\n\
Ничего не найдено. Попробуйте изменить фильтры.|Эч нерсе табылган жок. Чыпкаларды өзгөртүп көрүңүз.|Nothing found. Try changing the filters.\n\
Показать все профессии|Бардык кесиптерди көрсөтүү|Show all careers\n\
Проверяется|Текшерилүүдө|Being checked\n\
ВУЗ|ЖОЖ|University\n\
Колледж|Колледж|College\n\
ПРОФ.ЛИЦЕЙ|КЕСИПТИК ЛИЦЕЙ|VOCATIONAL\n\
Проф. обучение|Кесиптик окутуу|Vocational training\n\
ВУЗ · проверяется|ЖОЖ · текшерилүүдө|University · being checked\n\
Колледж · проверяется|Колледж · текшерилүүдө|College · being checked\n\
Проф. обучение · проверяется|Кесиптик окутуу · текшерилүүдө|Vocational · being checked\n\
Где учиться, стоимость и балл в этом каталоге пока не проверены.|Кайда окуу, баасы жана балы бул каталогдо азырынча текшериле элек.|Where to study, cost and score are not yet checked in this catalogue.\n\
🔥 Есть спрос на рынке труда|🔥 Эмгек рыногунда суроо-талап бар|🔥 In demand on the job market\n\
Срок обучения:|Окуу мөөнөтү:|Duration:\n\
Мин. балл ОРТ:|ЖРТ мин. балы:|Min. ORT score:\n\
После 11 кл. (ОРТ):|11-кл. кийин (ЖРТ):|After grade 11 (ORT):\n\
После 9 кл.:|9-кл. кийин:|After grade 9:\n\
Без ОРТ|ЖРТсыз|No ORT\n\
Выбрать город и ВУЗ|Шаарды жана окуу жайды тандоо|Choose city and institution\n\
⚖️ Сравнить|⚖️ Салыштыруу|⚖️ Compare\n\
✓ В сравнении|✓ Салыштырууда|✓ Comparing\n\
📤 Поделиться|📤 Бөлүшүү|📤 Share\n\
Бесплатно / Лицей|Акысыз / Лицей|Free / Vocational school\n\
Бесплатно (Госзаказ)|Акысыз (мамлекеттик буйрутма)|Free (state order)\n\
✅ ОРТ не нужен|✅ ЖРТ керек эмес|✅ No ORT needed\n\
Выбери ещё одну профессию|Дагы бир кесип танда|Pick one more career\n\
Очистить|Тазалоо|Clear\n\
Сравнение профессий|Кесиптерди салыштыруу|Compare careers\n\
Тип|Түрү|Type\n\
Срок|Мөөнөтү|Duration\n\
Мин. балл ОРТ|ЖРТ мин. балы|Min. ORT score\n\
Стоимость|Баасы|Cost\n\
Города|Шаарлар|Cities\n\
Проф. лицей|Кесиптик лицей|Vocational\n\
Данные ориентировочные. Уточняйте их в приёмной комиссии.|Маалымат болжолдуу. Кабыл алуу комиссиясынан тактаңыз.|Figures are approximate. Confirm them with the admissions office.\n\
Карта|Карта|Map\n\
Можно сравнить не больше 3 профессий. Убери одну из выбранных.|3 кесиптен ашык салыштырууга болбойт. Бирөөнү алып сал.|You can compare up to 3 careers. Remove one.\n\
Ссылка скопирована|Шилтеме көчүрүлдү|Link copied\n\
Скопируй ссылку:|Шилтемени көчүр:|Copy the link:\n\
Введите балл от 0 до 245|0дөн 245ке чейинки балл киргизиңиз|Enter a score from 0 to 245\n\
Ищи профессию осознанно. Сравнивай направления, проходные баллы и выбирай будущее уверенно.|Кесипти ойлонуп танда. Багыттарды, өтүү балдарын салыштырып, келечегиңди ишенимдүү танда.|Choose your career thoughtfully. Compare fields and scores and pick your future with confidence.\n\
Ищи профессию осознанно. Сравнивай направления и выбирай будущее уверенно.|Кесипти ойлонуп танда. Багыттарды салыштырып, келечегиңди ишенимдүү танда.|Choose your career thoughtfully. Compare fields and pick your future with confidence.\n\
Популярное|Белгилүү бөлүмдөр|Popular\n\
Частые вопросы ОРТ|ЖРТ боюнча көп берилген суроолор|ORT FAQ\n\
Какой минимальный балл ОРТ?|ЖРТнын эң төмөнкү балы канча?|What is the minimum ORT score?\n\
В 2026 году общий порог для вузов был 110 баллов. Для медицины, педагогики и сельского хозяйства пороги отличаются: смотри раздел «Пороги». Проходные баллы в конкретных вузах могут быть выше.|2026-жылы ЖОЖдор үчүн жалпы босого 110 балл болгон. Медицина, педагогика жана айыл чарбасында башкача: «Босоголор» бөлүмүн кара. Айрым ЖОЖдордо өтүү балы жогору болушу мүмкүн.|In 2026 the general university minimum was 110. Medicine, education and agriculture differ: see “Thresholds”. Individual universities may require more.\n\
Куда поступить с моим баллом?|Менин балым менен кайда тапшырсам болот?|Where can I apply with my score?\n\
После 11 класса открой Калькулятор ОРТ и введи балл: увидишь подходящие вузы, колледжи и лицеи из каталога. После 9 класса в колледж можно поступить без ОРТ.|11-класстан кийин ЖРТ калькуляторун ачып, балыңды киргиз: ылайыктуу окуу жайларды көрөсүң. 9-класстан кийин колледжге ЖРТсыз тапшырса болот.|After grade 11, open the ORT Calculator and enter your score to see matching options. After grade 9 you can enter college without the ORT.\n\
Где смотреть дедлайны?|Мөөнөттөрдү кайдан көрсө болот?|Where can I see deadlines?\n\
Проверяй раздел «Даты», сайт testing.kg и обязательно уточняй даты в приемной комиссии.|«Күндөр» бөлүмүн жана testing.kg сайтын кара, күндөрдү кабыл алуу комиссиясынан сөзсүз такта.|Check “Dates” and testing.kg, and confirm with the admissions office.\n\
Как понять, прохожу или нет?|Өтөмбү же жокпу, кантип билем?|How do I know if I qualify?\n\
Введи свой балл в калькулятор — система покажет доступные направления.|Балыңды калькуляторго киргиз — жеткиликтүү багыттар көрүнөт.|Enter your score in the calculator to see available fields.\n\
Почему вариантов мало?|Эмне үчүн варианттар аз?|Why are there few options?\n\
Попробуй сбросить фильтр сферы или выбрать все типы заведений.|Тармак чыпкасын алып сал же окуу жайлардын бардык түрүн танда.|Try clearing the field filter or selecting all institution types.\n\
Данные точные?|Маалымат такпы?|Is the data accurate?\n\
Это ориентир для выбора. Финально уточняй в приемной комиссии.|Бул тандоого багыт гана. Акыркы маалыматты кабыл алуу комиссиясынан такта.|It is a guide only. Confirm with the admissions office.\n\
Как найти профессию под себя?|Өзүмө ылайык кесипти кантип табам?|How do I find the right career?\n\
Введи ключевое слово в поиск: стоматолог, IT, юрист и выбери сферу.|Издөөгө ачкыч сөз жаз жана тармакты танда.|Search by keyword and choose a field.\n\
Где узнать шансы по баллу?|Балл боюнча мүмкүнчүлүктү кайдан билем?|Where can I check my chances?\n\
Перейди в калькулятор ОРТ и введи свой балл, чтобы увидеть подходящие варианты.|ЖРТ калькуляторуна өтүп, балыңды киргиз.|Open the ORT calculator and enter your score.\n\
Можно ли доверять данным?|Маалыматка ишенсе болобу?|Can I trust the data?\n\
Это удобный ориентир. Всегда перепроверяй условия в приемной комиссии.|Бул ыңгайлуу багыт. Шарттарды дайыма кабыл алуу комиссиясынан кайра текшер.|It is a handy guide. Always double-check with the admissions office.\n\
Где смотреть проходные баллы?|Өтүү балдарын кайдан көрөм?|Where can I see admission scores?\n\
Открой калькулятор ОРТ и сравни варианты с твоим результатом.|ЖРТ калькуляторун ачып, варианттарды жыйынтыгың менен салыштыр.|Open the ORT calculator and compare options with your result.\n\
Можно ли подать в несколько вузов?|Бир нече ЖОЖго тапшырса болобу?|Can I apply to several universities?\n\
Да, но правила зависят от вуза. Проверь требования приемной комиссии.|Ооба, бирок эрежелер ЖОЖго жараша. Кабыл алуу комиссиясынын талаптарын текшер.|Yes, but rules vary. Check each admissions office.\n\
Когда начинается прием?|Кабыл алуу качан башталат?|When do admissions start?\n\
Основной этап приема документов в вузы Кыргызстана обычно начинается в середине июля, после оглашения официальных результатов ОРТ. Точные даты туров устанавливаются Министерством образования и науки КР.|ЖОЖдорго документ кабыл алуу адатта июлдун ортосунда, ЖРТнын расмий жыйынтыгынан кийин башталат. Турлардын так күндөрүн КР Билим берүү жана илим министрлиги белгилейт.|The main application period usually starts in mid-July after official ORT results. The ministry sets exact round dates.\n\
Сообщество|Коомчулук|Community\n\
Подпишись на Telegram-канал: новые профессии, советы по ОРТ и полезные подборки.|Telegram каналга жазыл: жаңы кесиптер, ЖРТ боюнча кеңештер жана пайдалуу топтомдор.|Join our Telegram channel for new careers, ORT tips and useful lists.\n\
Подпишись на Telegram: новые профессии, баллы, дедлайны и советы.|Telegram'га жазыл: жаңы кесиптер, баллдар, мөөнөттөр жана кеңештер.|Join us on Telegram for careers, scores, deadlines and tips.\n\
Наш Telegram|Биздин Telegram|Our Telegram\n\
© 2026 Sapat.Kana — сервис для подбора вузов, колледжей и анализа баллов ОРТ.|© 2026 Sapat.Kana — ЖОЖ, колледж тандоо жана ЖРТ балын талдоо сервиси.|© 2026 Sapat.Kana — find universities and colleges and check your ORT score.";
    var NAMES = "\n\
1|Медайымдык иш (медайым / медбрат)|Nursing\n\
2|Дарылоо иши (тез жардам фельдшери)|General Medicine (Ambulance Paramedic)\n\
3|Электр тармактарынын жана жабдуулардын электр монтажчысы|Electrical Installer of Networks and Equipment\n\
4|Жалпы практикадагы стоматолог дарыгер|General Dentist\n\
5|Программалык инженерия жана IT-иштеп чыгуу|Software Engineering and IT Development\n\
6|Башталгыч класстардын мугалими|Primary School Teacher\n\
7|Болот конструкцияларынын электр-газ ширетүүчүсү|Electric and Gas Welder of Steel Structures\n\
8|Тигүүчү жана бычуучу|Seamstress, Tailor and Cutter\n\
9|Бухгалтер-аудитор жана салык боюнча кеңешчи|Accountant, Auditor and Tax Consultant\n\
10|Имараттардын архитектору жана долбоорлоочусу|Architect and Building Designer\n\
11|Юрист (жарандык жана кылмыш укугу)|Lawyer (Civil and Criminal Law)\n\
12|Ашпозчу-кондитер жана наабайчы|Cook, Confectioner and Baker\n\
13|Автомеханик жана инжектор системаларынын диагносту|Auto Mechanic and Injection System Diagnostician\n\
14|Агроном жана өсүмдүктөрдү коргоо адиси|Agronomist and Plant Protection Specialist\n\
15|Электр энергетиги жана электр тармактарынын инженери|Power and Electrical Grid Engineer\n\
16|Туризм жана мейманкана бизнесинин менеджери|Tourism and Hotel Manager\n\
17|Банк иши жана финансы адиси|Banking and Finance Specialist\n\
18|Сантехник жана инженердик системалардын монтажчысы|Plumber and Building Systems Installer\n\
19|Психолог жана психология мугалими|Psychologist and Psychology Teacher\n\
20|Жыгач уста жана жыгач иштетүү чебери|Joiner, Carpenter and Woodworker\n\
21|Логистика жана транспортту башкаруу инженери|Logistics and Transport Management Engineer\n\
22|Графикалык дизайнер жана иллюстратор|Graphic Designer and Illustrator\n\
23|Смартфон жана компьютер оңдоо чебери|Smartphone and PC Repair Technician\n\
24|Ветеринар дарыгер жана азык коопсуздугу боюнча эксперт|Veterinarian and Food Safety Expert\n\
25|Курулуш-жасалгалоочу (боёкчу, шыбакчы, плитка төшөөчү)|Finishing Builder (Painter, Plasterer, Tiler)\n\
26|Эколог жана айлана-чөйрөнү коргоо адиси|Ecologist and Environmental Protection Specialist\n\
27|Маркетолог жана SMM адиси|Marketing and SMM Specialist\n\
28|Муздаткыч жана климат жабдууларын оңдоо чебери|Refrigeration and Climate Equipment Technician\n\
29|Фармацевт жана провизор|Pharmacist\n\
30|Станок линияларынын жана ЧПУнун оператору|CNC Machine Operator\n\
31|Журналист жана медиа-коммуникация адиси|Journalist and Media Communications Specialist\n\
32|Жол жана курулуш машиналарынын машинисти (экскаваторчу)|Road and Construction Machine Operator (Excavator)\n\
33|Гидротехник жана суу ресурстарынын инженери|Hydraulic and Water Resources Engineer\n\
34|Чачтарач-стилист жана визажист|Hair Stylist and Makeup Artist\n\
35|Котормочу-референт (англис, кытай, немис)|Translator and Assistant (English, Chinese, German)\n\
36|Тоо-кен инженери жана маркшейдер|Mining Engineer and Mine Surveyor\n\
37|Эмерек жасоо чебери жана жыгач уста|Furniture Maker and Carpenter\n\
38|Айыл чарба азыктарын (эт жана сүт) иштетүү инженер-технологу|Food Processing Engineer (Meat and Dairy)\n\
39|Тиричилик жана кеңсе техникасын оңдоо чебери|Home and Office Equipment Repair Technician\n\
40|Коомчулук менен байланыш адиси (PR-менеджер)|Public Relations Specialist\n\
41|Дарылоо иши (жалпы практикадагы дарыгер / терапевт)|General Medicine (General Practitioner / Therapist)\n\
42|Акушердик иш жана акушерка|Midwifery\n\
43|Массаж жана реабилитация боюнча медайым/медбрат|Massage and Rehabilitation Nurse\n\
44|Педиатрия (балдар дарыгери)|Paediatrics\n\
45|Санитардык фельдшер жана эпидемиология адиси|Sanitary Paramedic and Epidemiology Specialist\n\
46|Стоматолог-хирург (жаак-бет хирургиясы)|Dental and Maxillofacial Surgeon\n\
47|Стоматолог-ортопед (протездөө)|Prosthodontist\n\
48|Стоматолог-терапевт (тиш жана каналдарды дарылоо)|Restorative Dentist\n\
49|Акушер-гинеколог дарыгер|Obstetrician-Gynaecologist\n\
50|Хирург дарыгер (жалпы хирургия)|General Surgeon\n\
51|Нейрохирург дарыгер|Neurosurgeon\n\
52|Травматолог-ортопед дарыгер|Orthopaedic Trauma Surgeon\n\
53|Тиш технигі (протез жана каптама жасоо)|Dental Technician\n\
54|Невролог дарыгер|Neurologist\n\
55|Эндокринолог дарыгер|Endocrinologist\n\
56|Нефролог дарыгер|Nephrologist\n\
57|Кардиолог дарыгер|Cardiologist\n\
58|Гастроэнтеролог дарыгер|Gastroenterologist\n\
59|Медициналык массаж жана ЛФК боюнча медайым/медбрат|Medical Massage and Exercise Therapy Nurse\n\
60|Офтальмолог дарыгер (көз микрохирургиясы)|Ophthalmologist (Eye Microsurgery)\n\
61|Жарандык жана бизнес укугу боюнча юрист|Civil and Business Lawyer\n\
62|Тергөөчү жана ыкчам кызматкер (КР ИИМ)|Investigator and Operative Officer (Interior Ministry)\n\
63|Адвокат жана сот коргоочусу|Defence Attorney\n\
64|Кенже юрист жана сот катчысы|Junior Lawyer and Court Clerk\n\
65|Улуттук коопсуздук органдарынын кызматкери (УКМК)|National Security Officer\n\
66|Бажы инспектору жана тышкы экономикалык иш адиси|Customs Inspector and Foreign Trade Specialist\n\
67|Сот эксперти-криминалист|Forensic Expert\n\
68|Full-stack иштеп чыгуучу|Full-stack Developer (Web and Software)\n\
69|Киберкоопсуздук жана тармактарды коргоо адиси|Cybersecurity and Network Protection Specialist\n\
70|Мобилдик иштеп чыгуучу (Android / iOS)|Mobile Developer (Android / iOS)\n\
71|Data Scientist / маалымат аналитиги|Data Scientist / Data Analyst\n\
72|Компьютердик тармактар технигі жана системалык администратор|Network Technician and System Administrator\n\
73|UX/UI дизайнер|UX/UI Designer\n\
74|Уюмду башкаруу жана бизнес-администрлөө|Management and Business Administration\n\
75|Математика жана информатика мугалими|Mathematics and Computer Science Teacher\n\
76|Орус тили жана адабияты мугалими|Russian Language and Literature Teacher\n\
77|Физика жана астрономия мугалими|Physics and Astronomy Teacher\n\
78|Физик илимий кызматкер|Research Physicist\n\
79|Химик илимий кызматкер|Research Chemist\n\
80|Мектепке чейинки балдардын тарбиячысы|Preschool Teacher\n\
81|Металл электр-газ ширетүүчүсү жана кесүүчүсү|Metal Welder and Cutter\n\
82|Тарых жана коом таануу мугалими|History and Social Studies Teacher\n\
83|Жол жана көпүрө куруучу инженер|Road and Bridge Engineer\n\
84|Универсал токарь жана металл иштетүү оператору|Turner and Metalworking Operator\n\
85|Финансист жана банк аналитиги|Financier and Banking Analyst\n\
86|Эколог-монитор жана өнөр жай коопсуздугу адиси|Environmental Monitoring and Industrial Safety Specialist\n\
87|Күн жана шамал түзүлүштөрүн орнотуу адиси|Solar and Wind Installation Specialist\n\
88|Дене тарбия жана спорт мугалими|Physical Education and Sports Teacher\n\
89|Маалымат коопсуздугу адиси (колледж)|Information Security Specialist (College)\n\
90|Кургак жасалгалоо иштеринин чебери (гипсокартон)|Drywall Finishing Specialist\n\
91|Санарип маркетинг жана SMM адиси|Digital Marketing and SMM Specialist\n\
92|Интерьер дизайнери жана 3D-визуализатор|Interior Designer and 3D Visualiser\n\
93|Эл аралык соода адиси|International Trade Specialist\n\
94|Ресторан жана мейманкана бизнесинин менеджери|Restaurant and Hotel Manager (HoReCa)\n\
95|Электроника жана «Акылдуу үй» системаларын оңдоо чебери|Electronics and Smart Home Technician\n\
96|Видеограф, видео монтаждоочу жана контент жаратуучу|Videographer, Video Editor and Content Creator\n\
97|Компьютердик оюндарды иштеп чыгуучу|Game Developer (Unity / Unreal Engine)\n\
98|Тиш гигиенисти жана стоматологдун жардамчысы|Dental Hygienist and Assistant\n\
99|Электромобиль жана гибрид оңдоо чебери|Electric and Hybrid Vehicle Technician\n\
100|Эл аралык туризм адиси|International Tourism Specialist\n\
101|Жасалма интеллект жана машиналык үйрөнүү инженери|AI and Machine Learning Engineer\n\
102|Темир жол транспорту инженери|Railway Engineer\n\
103|Тигүүчү, бычуучу жана тигүү жабдууларынын оператору|Tailor, Cutter and Sewing Machine Operator\n\
104|Мамлекеттик жана муниципалдык башкаруу|Public and Municipal Administration\n\
105|Кийим конструктору-модельери жана технологу|Fashion Designer and Garment Technologist\n\
113|Дерматовенеролог жана косметолог дарыгер|Dermatologist and Cosmetologist\n\
114|Анестезиолог-реаниматолог дарыгер|Anaesthesiologist and Intensive Care Doctor\n\
115|Сот-медициналык эксперт|Forensic Medical Examiner\n\
116|Прокурор жана көзөмөл органдарынын кызматкери|Prosecutor and Oversight Officer\n\
117|Нотариус жана кыймылсыз мүлк, жер укугу боюнча юрист|Notary and Property and Land Lawyer\n\
118|Салык инспектору жана салык салуу адиси|Tax Inspector and Taxation Specialist\n\
119|Экономикалык коопсуздук жана финансылык мониторинг адиси|Economic Security and Financial Monitoring Specialist\n\
120|Санарип экономика жана IT-бухгалтерия адиси|Digital Economy and IT Accounting Specialist\n\
121|Стоматолог-ортодонт|Orthodontist\n\
122|УЗИ дарыгери|Ultrasound Diagnostician\n\
123|ЛОР дарыгер|ENT Doctor\n\
124|Онколог жана химиотерапевт дарыгер|Oncologist and Chemotherapist\n\
125|Судья жана судьянын жардамчысы|Judge and Judicial Assistant\n\
126|IT жана интеллектуалдык менчик юристи|IT and Intellectual Property Lawyer\n\
127|HR-менеджер жана персоналды башкаруу адиси|HR Manager\n\
128|Инвестициялык аналитик жана фонд рыногу адиси|Investment and Stock Market Analyst\n\
129|Уролог жана андролог дарыгер|Urologist and Andrologist\n\
130|Рентгенолог дарыгер (МРТ, КТ)|Radiologist (MRI, CT, X-ray)\n\
131|Пульмонолог дарыгер|Pulmonologist\n\
132|Тез жана кечиктирилгис жардам дарыгери|Emergency Physician\n\
133|Психиатр жана психотерапевт дарыгер|Psychiatrist and Psychotherapist\n\
134|Клиникалык лабораториялык диагностика дарыгери|Clinical Laboratory Doctor\n\
135|Инфекционист жана эпидемиолог дарыгер|Infectious Disease Doctor and Epidemiologist\n\
200|Программаларды тестирлөөчү (QA)|Software Tester (QA)|Колдонуучулар көргөнгө чейин колдонмолордогу жана сайттардагы каталарды издейт|Finds bugs in apps and websites before users see them\n\
201|DevOps-инженер|DevOps Engineer|Серверлерди тууралайт жана программаларды чыгарууну автоматташтырат|Sets up servers and automates software releases\n\
202|Системалык аналитик|Systems Analyst|Буйрутмачынын тапшырмаларын иштеп чыгуучуларга түшүнүктүү талаптарга айландырат|Turns client needs into clear requirements for developers\n\
203|Маалымат базасынын администратору|Database Administrator|Маалыматты сактайт жана коргойт, базалардын иштөө ылдамдыгын көзөмөлдөйт|Stores and protects data and keeps databases fast\n\
204|IT-долбоорлордун менеджери|IT Project Manager|Команданын ишин пландайт жана мөөнөттөрдү көзөмөлдөйт|Plans the team's work and tracks deadlines\n\
205|Робототехника жана мехатроника инженери|Robotics and Mechatronics Engineer|Роботторду жана автоматтык түзүлүштөрдү долбоорлойт жана тууралайт|Designs and tunes robots and automatic devices\n\
206|Биомедициналык инженер|Biomedical Engineer|Медициналык техниканы иштеп чыгат жана тейлейт|Develops and maintains medical equipment\n\
207|Байланыш жана телекоммуникация инженери|Telecommunications Engineer|Байланыш жана интернет тармактарын курат жана тейлейт|Builds and maintains communication networks\n\
208|Жылуулук энергетикасынын инженери|Thermal Power Engineer|Жылуулук өндүрүү жана берүү системалары менен иштейт|Works with heat generation and supply systems\n\
209|Метрология, стандартташтыруу жана сапат инженери|Metrology and Quality Engineer|Приборлордун тактыгын жана продукциянын стандарттарга ылайыктыгын текшерет|Checks instrument accuracy and product standards\n\
210|Геодезист инженер|Surveying Engineer|Курулуш жана карта түзүү үчүн жерди өлчөйт|Measures land for construction and maps\n\
211|Суу менен камсыздоо жана канализация инженери|Water Supply and Sewerage Engineer|Суу берүү жана агызуу системаларын долбоорлойт|Designs water supply and drainage systems\n\
212|Жылуулук жана желдетүү инженери|Heating and Ventilation Engineer|Имараттардын жылытуу жана желдетүү системасын долбоорлойт|Designs building heating and ventilation\n\
213|Шаар куруучу|Urban Planner|Райондордун жана шаарлардын өнүгүүсүн пландайт|Plans the development of districts and cities\n\
214|Сметачы инженер|Cost Estimator|Курулуштун наркын эсептейт|Calculates construction costs\n\
215|Жарандык авиациянын учкучу|Civil Aviation Pilot|Учакты башкарат; ден соолукка өзгөчө талаптар коюлат|Flies aircraft; special health requirements apply\n\
216|Авиадиспетчер|Air Traffic Controller|Учактардын кыймылын жетектейт; кунт коюу жана англис тили талап кылынат|Directs air traffic; needs focus and English\n\
217|Авиация инженери|Aviation Engineer|Учактарды тейлейт жана алардын абалын текшерет|Maintains and inspects aircraft\n\
218|Автомобиль транспорту инженери|Automotive Transport Engineer|Автотранспортту пайдаланууну жана оңдоону уюштурат|Organises vehicle operation and repair\n\
219|Зоотехник|Livestock Specialist|Айыл чарба малын асылдандыруу жана тоюттандыруу менен алектенет|Works on livestock breeding and feeding\n\
220|Агроинженер|Agricultural Engineer|Айыл чарба техникасы жана жабдуулары менен иштейт|Works with farm machinery and equipment\n\
221|Токой чарбасынын адиси|Forestry Specialist|Токойлорду коргойт жана калыбына келтирет|Protects and restores forests\n\
222|Жерге жайгаштыруучу|Land Use Planner|Жерди пайдаланууну пландайт жана чек араларын тариздейт|Plans land use and records boundaries\n\
223|Багбан жана жүзүмчү|Fruit and Grape Grower|Мөмө жана жүзүм өстүрөт|Grows fruit crops and grapes\n\
224|Биолог|Biologist|Тирүү организмдерди лабораторияда жана жаратылышта изилдейт|Studies living things in labs and nature\n\
225|Биотехнолог|Biotechnologist|Азыктарды жасоо үчүн тирүү клеткаларды жана микроорганизмдерди колдонот|Uses cells and microbes to make products\n\
226|Математик|Mathematician|Маселелерди математикалык моделдер менен чечет|Solves problems with mathematical models\n\
227|Геолог|Geologist|Тоо тектерин изилдейт жана пайдалуу кендерди издейт|Studies rocks and searches for minerals\n\
228|Метеоролог|Meteorologist|Аба ырайына байкоо жүргүзүп, болжол түзөт|Observes weather and makes forecasts\n\
229|Географ жана геомаалыматтык системалар адиси|Geographer and GIS Specialist|Аймактарды изилдейт жана санарип карталар менен иштейт|Studies regions and works with digital maps\n\
230|Социолог|Sociologist|Коомду сурамжылоо жана изилдөө аркылуу изилдейт|Studies society through surveys and research\n\
231|Тарыхчы|Historian|Өткөндү документтер жана табылгалар боюнча изилдейт|Studies the past through documents and finds\n\
232|Кыргыз тили жана адабияты боюнча филолог|Kyrgyz Philologist|Тилди жана тексттерди изилдейт, редактор же изилдөөчү болуп иштейт|Studies language and texts; works as an editor or researcher\n\
233|Эл аралык мамилелер адиси|International Relations Specialist|Өлкөлөр ортосундагы мамилелерди жана эл аралык уюмдарды изилдейт|Studies relations between countries and global organisations\n\
234|Социалдык кызматкер|Social Worker|Адамдарга жана үй-бүлөлөргө колдоо алууга жардам берет|Helps people and families get support\n\
235|Китепканачы жана архивист|Librarian and Archivist|Китептерди жана документтерди сактайт, маалымат табууга жардам берет|Preserves books and documents and helps find information\n\
236|Англис тили мугалими|English Teacher|Мектепте англис тилин окутат|Teaches English at school\n\
237|Химия жана биология мугалими|Chemistry and Biology Teacher|Табигый илимдерди окутат жана тажрыйба жүргүзөт|Teaches natural sciences and runs experiments\n\
238|Кыргыз тили жана адабияты мугалими|Kyrgyz Language and Literature Teacher|Эне тилди жана адабиятты окутат|Teaches the native language and literature\n\
239|География мугалими|Geography Teacher|Географияны окутат жана талаа сабактарын өткөрөт|Teaches geography and field classes\n\
240|Логопед|Speech Therapist|Кеби бузулган балдарга жана чоңдорго жардам берет|Helps children and adults with speech disorders\n\
241|Музыкант жана музыка мугалими|Musician and Music Teacher|Музыка аткарат же ойногонду жана ырдаганды үйрөтөт|Performs or teaches music\n\
242|Театр жана кино актёру|Theatre and Film Actor|Сахнада жана фильмдерде роль ойнойт|Acts on stage and in films\n\
243|Кино жана телевидение режиссёру|Film and TV Director|Коюлушту ойлоп таап, тартууну жетектейт|Plans productions and leads filming\n\
244|Хореограф|Choreographer|Бийлерди коёт жана бийчилерди үйрөтөт|Creates dances and trains dancers\n\
245|Сүрөтчү жана скульптор|Artist and Sculptor|Сүрөт, скульптура жана жасалга жаратат|Creates paintings, sculptures and decor\n\
246|Экономикадагы статистика жана маалымат анализи адиси|Economic Statistics and Data Specialist|Сандарды чогултуп, алардын бизнес жана мамлекет үчүн маанисин түшүндүрөт|Collects figures and explains what they mean\n\
247|Камсыздандыруу адиси|Insurance Specialist|Тобокелдиктерди баалайт жана камсыздандыруу келишимдерин коштойт|Assesses risks and handles insurance contracts\n\
248|Ишкердик адиси|Entrepreneurship Specialist|Өз ишин баштоону жана өнүктүрүүнү үйрөнөт|Learns to start and grow a business\n\
249|Мүлктү баалоо адиси|Property Appraiser|Турак жайдын, техниканын жана бизнестин наркын аныктайт|Values homes, equipment and businesses\n\
300|Таш коюучу|Bricklayer|Кыштан жана блоктордон дубал тургузат|Builds walls from bricks and blocks\n\
301|Бетон куюучу-арматурачы|Concrete and Rebar Worker|Каркастарды чогултуп, бетон конструкцияларын куят|Assembles frames and pours concrete\n\
302|Чатыр жабуучу|Roofer|Чатырларды жабат жана оңдойт|Installs and repairs roofs\n\
303|Терезе, эшик жана фасад орнотуучу|Window, Door and Facade Installer|Терезе, эшик жана сырткы жасалга орнотот|Installs windows, doors and cladding\n\
304|Кран машинисти|Crane Operator|Курулушта жүктөрдү көтөрүп жылдырат|Lifts and moves loads on building sites\n\
305|Жүк ташуучу унаанын айдоочусу|Truck Driver|Жүк ташыйт; тиешелүү категориядагы айдоочулук күбөлүк керек|Carries cargo; needs the right driving licence\n\
306|Автобус айдоочусу|Bus Driver|Жүргүнчүлөрдү ташыйт; тиешелүү категориядагы күбөлүк керек|Carries passengers; needs the right driving licence\n\
307|Борт кызматчысы|Flight Attendant|Учакта жүргүнчүлөрдүн коопсуздугуна жана тейлөөсүнө жооп берет|Looks after passenger safety and service on board\n\
308|Ташуу жана кампа диспетчери|Transport and Warehouse Dispatcher|Маршруттарды пландайт жана жүктүн кыймылын көзөмөлдөйт|Plans routes and tracks cargo\n\
309|Автоэлектрик|Auto Electrician|Унаанын электр бузуктарын таап оңдойт|Finds and fixes vehicle electrical faults\n\
310|Өнөр жай жабдууларын оңдоочу слесарь|Industrial Maintenance Fitter|Станокторду жана механизмдерди тейлеп оңдойт|Maintains and repairs machines\n\
311|Компьютер оператору|Computer Operator|Документтерди терет жана тариздейт, таблицалар менен иштейт|Types documents and works with spreadsheets\n\
312|Веб-дизайнер|Web Designer|Сайттардын тышкы көрүнүшүн жаратат|Designs how websites look\n\
313|1С адиси|1C Software Specialist|Уюмдар үчүн эсепке алуу программаларын тууралайт|Sets up accounting software for organisations\n\
314|Техникалык колдоо технигі|Technical Support Technician|Колдонуучуларга компьютер жана программа көйгөйлөрүн чечүүгө жардам берет|Helps users solve computer and software problems\n\
315|Сатуучу-консультант|Sales Assistant|Сатып алуучуларга товар тандоого жардам берет|Helps customers choose and buy goods\n\
316|Бариста жана бармен|Barista and Bartender|Суусундук даярдайт жана конокторду тейлейт|Makes drinks and serves guests\n\
317|Официант|Waiter|Буйрутма алып, конокторду тейлейт|Takes orders and serves guests\n\
318|Мейманкана администратору|Hotel Receptionist|Конокторду тосуп алып, жайгаштырат|Welcomes and checks in guests\n\
319|Маникюр жана педикюр чебери|Nail Technician|Тырмактарды карайт жана гигиена эрежелерин сактайт|Cares for nails following hygiene rules\n\
320|Косметик-эстетист|Beautician|Тери багуу боюнча косметикалык процедураларды жасайт|Provides cosmetic skin care\n\
321|Гид-экскурсовод|Tour Guide|Экскурсия өткөрүп, жерлер жөнүндө айтып берет|Leads tours and tells about places\n\
322|Иш-чараларды уюштуруучу|Event Planner|Майрамдарды, конференцияларды жана башка иш-чараларды пландайт|Plans celebrations, conferences and events\n\
323|Өрт өчүрүүчү-куткаруучу|Firefighter and Rescuer|Өрт өчүрөт жана өзгөчө кырдаалда адамдарга жардам берет|Fights fires and helps in emergencies\n\
324|Айыл чарба техникасынын тракторист-машинисти|Tractor Operator|Талаада техника айдайт жана анын абалын көзөмөлдөйт|Operates and looks after farm machinery\n\
325|Ветеринардык фельдшер|Veterinary Assistant|Ветеринар дарыгерге жаныбарларды кароого жардам берет|Helps the vet care for animals\n\
326|Аарычы|Beekeeper|Аарыларды багып, бал алат|Keeps bees and collects honey\n\
327|Тамак-аш өндүрүшүнүн оператору|Food Production Operator|Азык жасоочу жабдууларды башкарат|Runs food production equipment\n\
328|Өтүкчү|Shoemaker|Бут кийим жасайт жана оңдойт|Makes and repairs footwear\n\
329|Зергер|Jeweller|Зер буюмдарын жасайт жана оңдойт|Makes and repairs jewellery\n\
330|Сүрөткө тартуучу|Photographer|Адамдарды жана окуяларды тартып, сүрөттөрдү иштетет|Photographs people and events and edits images\n\
331|Экономист|Economist|Чыгашаны жана кирешени талдап, пландоого жардам берет|Analyses costs and income and helps plan\n\
332|Сатуу менеджери|Sales Manager|Кардарларды таап, бүтүмдөрдү жүргүзөт|Finds clients and manages deals\n\
333|Интернет-соода жана маркетплейс адиси|E-commerce and Marketplace Specialist|Товарларды интернетке жайгаштырып, буйрутмаларды көзөмөлдөйт|Lists products online and tracks orders\n\
334|Клиникалык психолог|Clinical Psychologist|Адамдын психикалык абалын изилдеп, бейтаптарга жардам берүүгө катышат|Assesses mental health and helps in patient care\n\
335|Физикалык жана реабилитациялык медицина дарыгери|Physical and Rehabilitation Medicine Doctor|Бейтаптарга оорудан жана жаракаттан кийин калыбына келүүгө жардам берет|Helps patients recover after illness and injury\n\
336|Медициналык лаборатория технигі|Medical Laboratory Technician|Лабораториялык изилдөөлөрдү даярдайт жана жүргүзөт|Prepares and runs laboratory tests\n\
337|Оптик-оптометрист|Optician and Optometrist|Көрүү көрсөткүчтөрүн текшерип, көз айнек тандоого жардам берет|Checks vision and helps fit glasses\n\
338|Педагог-психолог|Educational Psychologist|Окуучуларга окууда жана баарлашууда жардам берет|Helps pupils with learning and communication";
    function read(key, fallback) { try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; } }
    function save(key, value) { try { localStorage.setItem(key, value); return true; } catch (e) { return false; } }
    var query = new URLSearchParams(location.search);
    var lang = query.get('lang') || read('sapatLang', 'ru');
    if (['ru', 'kg', 'en'].indexOf(lang) === -1) lang = 'ru';
    var root = document.documentElement;
    function applyLook(theme, size) { root.setAttribute('data-theme', theme); root.setAttribute('data-size', size); }
    var theme = read('sapatTheme', 'dark'), size = read('sapatSize', 'normal');
    applyLook(theme, size);
    root.lang = lang === 'kg' ? 'ky' : lang;

    var dict = {};
    function addLine(ru, kg, en) { dict[ru] = { kg: kg, en: en }; }
    UI.trim().split('\n').forEach(function(line) { var p = line.split('|'); addLine(p[0], p[1], p[2]); });
    NAMES.trim().split('\n').forEach(function(line) {
        var p = line.split('|'); PROF[p[0]] = p.slice(1);
    });

    /* Фразы с числами и вставками */
    var rules = [
        [/^Найдено направлений: (\d+)$/, 'Табылган багыттар: $1', 'Results: $1'],
        [/^Показать ещё \(осталось (\d+)\)$/, 'Дагы көрсөтүү (калды: $1)', 'Show more ($1 left)'],
        [/^❤️ Избранное \((\d+)\)$/, '❤️ Тандалгандар ($1)', '❤️ Favourites ($1)'],
        [/^Заведений: (\d+) · городов: (\d+)$/, 'Окуу жайлар: $1 · шаарлар: $2', 'Institutions: $1 · cities: $2'],
        [/^Вопрос (\d+) из (\d+)$/, '$2 суроонун $1-си', 'Question $1 of $2'],
        [/^Сравнить: (\d+)$/, 'Салыштыруу: $1', 'Compare: $1'],
        [/^Твой балл: (\d+)$/, 'Сенин балың: $1', 'Your score: $1'],
        [/^от (\d+)$/, '$1ден баштап', 'from $1'],
        [/^~ (.+) сом\/год$/, '~ $1 сом/жыл', '~ $1 som/year'],
        [/^Доступно в учебных заведениях Кыргызстана \((\d+)\):$/, 'Кыргызстандын окуу жайлары ($1):', 'Institutions in Kyrgyzstan ($1):'],
        [/^Заведения в выбранном городе \((\d+)\):$/, 'Тандалган шаардагы окуу жайлар ($1):', 'Institutions in this city ($1):']
    ];
    var cities = { 'Балыкчы': 'Balykchy', 'Бишкек': 'Bishkek', 'Джалал-Абад': 'Jalal-Abad', 'Кант': 'Kant', 'Кара-Куль': 'Kara-Kul', 'Кара-Суу': 'Kara-Suu', 'Каракол': 'Karakol', 'Кара-Кол': 'Karakol', 'Кызыл-Кия': 'Kyzyl-Kiya', 'Нарын': 'Naryn', 'Ош': 'Osh', 'Талас': 'Talas', 'Токмок': 'Tokmok', 'Чолпон-Ата': 'Cholpon-Ata' };

    function duration(text) {
        var words = lang === 'kg'
            ? [[/\(Бакалавр\)/g, '(бакалавр)'], [/ординатура/g, 'ординатура'], [/года|год|лет/g, 'жыл'], [/месяцев|мес/g, 'ай'], [/ВУЗ/g, 'ЖОЖ']]
            : [[/Бакалавр/g, 'Bachelor'], [/Магистратура/g, 'Master'], [/Специалитет/g, 'Specialist degree'], [/ординатура/g, 'residency'], [/года|лет/g, 'years'], [/год/g, 'year'], [/месяцев|мес/g, 'months'], [/ВУЗ/g, 'University'], [/Колледж/g, 'College']];
        words.forEach(function(w) { text = text.replace(w[0], w[1]); });
        return text;
    }

    function tr(value) {
        if (lang === 'ru' || value == null) return value;
        var text = String(value), key = text.replace(/\s+/g, ' ').trim(), result, m;
        if (!/[А-Яа-яЁё]/.test(key)) return text;
        if (dict[key]) result = dict[key][lang];
        else if ((m = key.match(/^До минимума не хватает: (\d+)( \(после 11 кл\.\))?$/)))
            result = (lang === 'kg' ? 'Минимумга жетпейт: ' : 'Points short of minimum: ') + m[1] + (m[2] ? (lang === 'kg' ? ' (11-кл. кийин)' : ' (after grade 11)') : '');
        else if ((m = key.match(/^✅ Твой балл не ниже минимума( \(после 11 кл\.\))?$/)))
            result = (lang === 'kg' ? '✅ Балың минимумдан төмөн эмес' : '✅ Your score meets the minimum') + (m[1] ? (lang === 'kg' ? ' (11-кл. кийин)' : ' (after grade 11)') : '');
        else if ((m = key.match(/^(\d+) \(после 11 кл\.; после 9 кл\. без ОРТ\)$/)))
            result = m[1] + (lang === 'kg' ? ' (11-кл. кийин; 9-кл. кийин ЖРТсыз)' : ' (after grade 11; no ORT after grade 9)');
        else if ((m = key.match(/^После 11 класса: для поступления в колледж нужен ОРТ\. Балл по основному тесту: от (\d+)\.$/)))
            result = lang === 'kg' ? '11-класстан кийин ЖРТ керек. Негизги тест: ' + m[1] + ' баллдан.' : 'After grade 11 the ORT is required. Main test: from ' + m[1] + '.';
        else if ((m = key.match(/^для поступления в колледж нужен ОРТ\. Балл по основному тесту: от (\d+)\.$/)))
            result = lang === 'kg' ? 'колледжге тапшыруу үчүн ЖРТ керек. Негизги тест: ' + m[1] + ' баллдан.' : 'the ORT is required for college. Main test: from ' + m[1] + '.';
        else if (key === 'Балл по основному тесту: от') result = lang === 'kg' ? 'Негизги тесттин балы:' : 'Main test score from';
        else if ((m = key.match(/^(📍 )?г\. (.+)$/)) && cities[m[2]]) result = (m[1] || '') + (lang === 'kg' ? 'ш. ' + m[2] : cities[m[2]]);
        else if (/^[\d\s+\-().\/]*(\d)[^|]*(год|лет|мес)/.test(key) && key.length < 70) result = duration(key);
        else if (/^[А-Яа-я-]+(, [А-Яа-я-]+)*$/.test(key) && key.split(', ').every(function(c) { return cities[c]; }))
            result = lang === 'kg' ? key : key.split(', ').map(function(c) { return cities[c]; }).join(', ');
        else if (key.indexOf('🎓 ') === 0) result = '🎓 ' + tr(key.slice(3));
        else for (var i = 0; i < rules.length; i++) {
            if (rules[i][0].test(key)) { result = key.replace(rules[i][0], rules[i][lang === 'kg' ? 1 : 2]); break; }
        }
        if (result === undefined && / →$/.test(key)) result = tr(key.slice(0, -2)) + ' →';
        return result === undefined ? text : text.match(/^\s*/)[0] + result + text.match(/\s*$/)[0];
    }
    window.tr = tr;

    function translateTree(node) {
        if (lang === 'ru') return;
        if (node.nodeType === 3) {
            if (node.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(node.parentNode.nodeName)) return;
            var next = tr(node.nodeValue);
            if (next !== node.nodeValue) node.nodeValue = next;
        } else if (node.nodeType === 1) {
            ['placeholder', 'aria-label'].forEach(function(a) { if (node.hasAttribute(a)) node.setAttribute(a, tr(node.getAttribute(a))); });
            Array.prototype.forEach.call(node.childNodes, translateTree);
        }
    }

    /* Названия и описания профессий берём по номеру из базы */
    function registerProfessions() {
        if (typeof finalDatabase === 'undefined') return;
        finalDatabase.forEach(function(item) {
            var p = PROF[item.id];
            if (!p) return;
            addLine(item.name, p[0], p[1]);
            if (item.about) addLine(item.about + '.', p[2] + '.', p[3] + '.');
        });
    }

    /* ---------- Полезные школьные предметы ---------- */
    var bySphere = { it: 'математика, информатика, английский язык', tech: 'математика, физика, информатика', construction: 'математика, физика, черчение', production: 'технология (труд), физика, математика', transport: 'математика, физика, география', medicine: 'биология, химия', science: 'математика, физика, химия, биология', agriculture: 'биология, химия, география', pedagogy: 'литература, обществознание, биология', humanities: 'история, обществознание, языки', jurisprudence: 'история, обществознание, языки', economy: 'математика, обществознание, английский язык', services: 'языки, обществознание, технология (труд)', art: 'рисование, литература, технология (труд)' };
    var byId = { 35: 'английский язык, языки, литература', 75: 'математика, информатика', 76: 'русский язык и литература', 77: 'физика, математика', 78: 'физика, математика', 79: 'химия, математика', 82: 'история, обществознание', 88: 'физкультура, биология', 224: 'биология, химия', 226: 'математика, информатика', 227: 'география, физика, химия', 228: 'физика, география, математика', 229: 'география, информатика, математика', 232: 'кыргызский язык и литература, история', 236: 'английский язык, литература', 237: 'химия, биология', 238: 'кыргызский язык и литература', 239: 'география, история', 241: 'музыка, литература' };
    window.subjectsHtml = function(item) {
        var list = (byId[item.id] || bySphere[item.sphere] || '').split(', ').map(tr).join(', ');
        var exam = item.type !== 'vuz' ? '' : '<br><small>' + (item.sphere === 'medicine' && item.id !== 24 ? 'ОРТ для медицинских вузов: химия и биология' : 'Предметы ОРТ уточняй в приёмной комиссии') + '</small>';
        return '<div class="subjects">📚 <b>Полезные школьные предметы</b>: <span>' + list + '</span>' + exam + '</div>';
    };

    /* ---------- Окна «Настройки» и «Нашёл ошибку?» ---------- */
    function openDialog(title, html) {
        closeDialog();
        var wrap = document.createElement('div');
        wrap.id = 'skDialog';
        wrap.innerHTML = '<div class="sk-box" role="dialog" aria-modal="true"><button type="button" class="sk-close" aria-label="×">×</button><h3>' + title + '</h3>' + html + '</div>';
        wrap.addEventListener('click', function(e) { if (e.target === wrap || e.target.className === 'sk-close') closeDialog(); });
        document.body.appendChild(wrap);
        return wrap;
    }
    function closeDialog() { var d = document.getElementById('skDialog'); if (d) d.remove(); }
    document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeDialog(); });

    function openSettings() {
        function group(title, name, current, options) {
            return '<p class="sk-label">' + title + '</p><div class="sk-options">' + options.map(function(o) {
                return '<button type="button" data-set="' + name + '" data-value="' + o[0] + '" aria-pressed="' + (o[0] === current) + '">' + o[1] + '</button>';
            }).join('') + '</div>';
        }
        var d = openDialog('⚙️ ' + tr('Настройки'),
            group('🌐 ' + tr('Язык'), 'lang', lang, [['ru', 'Русский'], ['kg', 'Кыргызча'], ['en', 'English']]) +
            group('🎨 ' + tr('Тема'), 'theme', theme, [['dark', '🌙 ' + tr('Тёмная')], ['light', '☀️ ' + tr('Светлая')], ['eyes', '🌿 ' + tr('Для глаз')]]) +
            group('🔤 ' + tr('Размер текста'), 'size', size, [['normal', tr('Обычный')], ['large', tr('Крупный')]]));
        /* названия языков не переводятся */
        d.querySelectorAll('[data-value="ru"]').forEach(function(b) { b.textContent = 'Русский'; });
        d.addEventListener('click', function(e) {
            var button = e.target.closest('[data-set]');
            if (!button) return;
            var name = button.dataset.set, value = button.dataset.value;
            if (name === 'lang') {
                var url = new URL(location.href);
                if (save('sapatLang', value)) url.searchParams.delete('lang'); else url.searchParams.set('lang', value);
                if (url.href === location.href) location.reload(); else location.replace(url.href);
                return;
            }
            if (name === 'theme') { theme = value; save('sapatTheme', value); } else { size = value; save('sapatSize', value); }
            applyLook(theme, size);
            d.querySelectorAll('[data-set="' + name + '"]').forEach(function(b) { b.setAttribute('aria-pressed', b === button); });
        });
    }

    window.openReport = function(id) {
        var item = id && typeof finalDatabase !== 'undefined' ? finalDatabase.find(function(p) { return p.id === id; }) : null;
        var d = openDialog('⚠️ ' + tr('Нашёл ошибку?'),
            (item ? '<p class="sk-label sk-item"></p>' : '') +
            '<label class="sk-label" for="skText">' + tr('Что не так? Напиши коротко:') + '</label>' +
            '<textarea id="skText" rows="4" maxlength="600" placeholder="' + tr('Например: неверная цена или балл') + '"></textarea>' +
            '<div class="sk-options sk-send"><button type="button" data-send="mail">✉️ ' + tr('Написать на email') + '</button><button type="button" data-send="telegram">📨 ' + tr('Отправить через Telegram') + '</button><button type="button" data-send="copy">📋 ' + tr('Скопировать текст') + '</button></div>' +
            '<p class="sk-note">' + tr('Сообщение не отправляется само. Отправь его на sapatkana.com@gmail.com. В Telegram нужно самому выбрать получателя.') + '</p>');
        if (item) d.querySelector('.sk-item').textContent = tr(item.name);
        d.addEventListener('click', function(e) {
            var button = e.target.closest('[data-send]');
            if (!button) return;
            var text = d.querySelector('#skText').value.trim();
            if (!text) { alert('Сначала напиши, что не так.'); return; }
            var page = location.href.split('#')[0];
            var message = 'Sapat.Kana: ошибка' + (item ? '\nПрофессия: ' + item.name + ' (№' + item.id + ')' : '') + '\nСтраница: ' + page + '\n' + text;
            var how = button.dataset.send;
            if (how === 'mail') location.href = 'mailto:sapatkana.com@gmail.com?subject=' + encodeURIComponent('Sapat.Kana: ошибка') + '&body=' + encodeURIComponent(message);
            else if (how === 'telegram') window.open('https://t.me/share/url?url=' + encodeURIComponent(page) + '&text=' + encodeURIComponent(message), '_blank');
            else {
                var manual = function() { window.prompt('Скопируй текст:', message); };
                if (!navigator.clipboard) return manual();
                navigator.clipboard.writeText(message).then(function() { alert('Текст скопирован'); }, manual);
            }
        });
    };

    var nativeAlert = window.alert.bind(window), nativePrompt = window.prompt.bind(window);
    window.alert = function(m) { nativeAlert(tr(m)); };
    window.prompt = function(m, v) { return nativePrompt(tr(m), v); };

    /* Этот обработчик выполняется раньше отрисовки карточек, потому что файл подключён в <head> */
    document.addEventListener('DOMContentLoaded', function() {
        registerProfessions();
        var nav = document.querySelector('.navbar');
        var holder = nav ? (nav.querySelector('.nav-container') || nav) : document.body;
        /* Шестерёнка в правом верхнем углу, рядом с кодом языка */
        var gear = document.createElement('button');
        gear.type = 'button';
        gear.className = 'sk-gear';
        gear.title = tr('Настройки');
        gear.setAttribute('aria-label', tr('Настройки'));
        gear.innerHTML = '<span class="sk-gear-ico" aria-hidden="true">⚙️</span><span class="sk-gear-lang" aria-hidden="true">' + (lang === 'kg' ? 'KG' : lang.toUpperCase()) + '</span>';
        gear.onclick = openSettings;
        holder.appendChild(gear);
        if (lang !== 'ru') {
            translateTree(document.body);
            document.title = 'Sapat.Kana';
            new MutationObserver(function(changes) {
                changes.forEach(function(c) { c.addedNodes.forEach(translateTree); });
            }).observe(document.body, { childList: true, subtree: true });
        }
    });
})();