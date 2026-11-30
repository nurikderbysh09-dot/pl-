const finalDatabase = [
  {
    id: 1,
    name: 'Сестринское дело (Медсестра / Медбрат)',
    sphere: 'medicine',
    cat: 'Среднее мед. образование',
    icon: 'fas fa-notes-medical',
    time: '2 года 10 мес',
    budget: 60,
    price: 40000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский медицинский колледж (БМК)', map: 'https://www.google.com/maps/search/БМК+Бишкек' },
      { city: 'г. Бишкек', univ: 'Мединститут КРСУ (Колледж)', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский медицинский колледж', map: 'https://www.google.com/maps/search/Ошский+медицинский+колледж' },
      { city: 'г. Токмок', univ: 'Токмокский медицинский колледж', map: 'https://www.google.com/maps/search/Токмокский+медицинский+колледж' },
      { city: 'г. Джалал-Абад', univ: 'Джалал-Абадский медицинский колледж', map: 'https://www.google.com/maps/search/Джалал-Абадский+медицинский+колледж' },
      { city: 'г. Нарын', univ: 'Нарынский медицинский колледж', map: 'https://www.google.com/maps/search/Нарынский+медицинский+колледж' },
      { city: 'г. Талас', univ: 'Таласский медицинский колледж', map: 'https://www.google.com/maps/search/Таласский+медицинский+колледж' },
      { city: 'г. Кара-Кол', univ: 'Иссык-Кульский медицинский колледж', map: 'https://www.google.com/maps/search/Каракол+медицинский+колледж' }
    ]
  },
  {
    id: 2,
    name: 'Лечебное дело (Фельдшер скорой помощи)',
    sphere: 'medicine',
    cat: 'Среднее мед. образование',
    icon: 'fas fa-truck-medical',
    time: '3 года 10 мес',
    budget: 60,
    price: 42000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский медицинский колледж (БМК)', map: 'https://www.google.com/maps/search/БМК+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский медицинский колледж', map: 'https://www.google.com/maps/search/Ошский+медицинский+колледж' },
      { city: 'г. Джалал-Абад', univ: 'Джалал-Абадский медицинский колледж', map: 'https://www.google.com/maps/search/Джалал-Абадский+медицинский+колледж' },
      { city: 'г. Токмок', univ: 'Токмокский медицинский колледж', map: 'https://www.google.com/maps/search/Токмокский+медицинский+колледж' },
      { city: 'г. Нарын', univ: 'Нарынский медицинский колледж', map: 'https://www.google.com/maps/search/Нарынский+медицинский+колледж' }
    ]
  },
  {
    id: 3,
    name: 'Электромонтажник электрических сетей и оборудования',
    sphere: 'production',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-bolt',
    time: '2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Кара-Куль', univ: 'Кесиптик лицей №89', map: 'https://maps.app.goo.gl/Rp29qLNXEAqhwRjA9' },
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №93', map: 'https://www.google.com/maps/search/Лицей+93+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №113', map: 'https://www.google.com/maps/search/Лицей+113+Ош' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №23', map: 'https://www.google.com/maps/search/Лицей+23+Токмок' },
      { city: 'г. Джалал-Абад', univ: 'Профессиональный лицей №75', map: 'https://www.google.com/maps/search/Лицей+75+Джалал-Абад' }
    ]
  },
  {
    id: 4,
    name: 'Врач-стоматолог общей практики',
    sphere: 'medicine',
    cat: 'Высшее мед. образование',
    icon: 'fas fa-tooth',
    time: '5 лет',
    budget: 130,
    price: 130000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет (ОшГУ)', map: 'https://www.google.com/maps/search/ОшГУ+медицинский+факультет' },
      { city: 'г. Джалал-Абад', univ: 'Джалал-Абадский Государственный Университет (ЖАМУ)', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Кант', univ: 'Азиатский медицинский институт (АзМИ)', map: 'https://www.google.com/maps/search/АзМИ+Кант' }
    ]
  },
  {
    id: 5,
    name: 'Программная инженерия и IT-разработка',
    sphere: 'it',
    cat: 'Информационные технологии',
    icon: 'fas fa-code',
    time: '4 года',
    budget: 110,
    price: 75000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский Государственный Технический Университет (КГТУ им. Раззакова)', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Бишкек', univ: 'Американский Университет в Центральной Азии (АУЦА)', map: 'https://www.google.com/maps/search/АУЦА+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Технологический Университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Кара-Кол', univ: 'Иссык-Кульский Государственный Университет (ИГУ)', map: 'https://www.google.com/maps/search/ИГУ+Каракол' },
      { city: 'г. Нарын', univ: 'Университет Центральной Азии (УЦА)', map: 'https://www.google.com/maps/search/УЦА+Нарын' }
    ]
  },
  {
    id: 6,
    name: 'Учитель начальных классов',
    sphere: 'pedagogy',
    cat: 'Педагогика и образование',
    icon: 'fas fa-chalkboard-user',
    time: '2 года 10 мес',
    budget: 60,
    price: 35000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Педагогический колледж КНУ им. Ж. Баласагына', map: 'https://www.google.com/maps/search/Педагогический+колледж+КНУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский гуманитарно-педагогический институт (ОГПИ)', map: 'https://www.google.com/maps/search/ОГПИ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Джалал-Абадский колледж ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+колледж+Джалал-Абад' },
      { city: 'г. Нарын', univ: 'Нарынский педагогический колледж (НГУ)', map: 'https://www.google.com/maps/search/НГУ+Нарын' },
      { city: 'г. Талас', univ: 'Таласский государственный университет (ТалГУ)', map: 'https://www.google.com/maps/search/ТалГУ+Талас' },
      { city: 'г. Кара-Кол', univ: 'Каракольский педагогический колледж', map: 'https://www.google.com/maps/search/Педагогический+колледж+Каракол' }
    ]
  },
  {
    id: 7,
    name: 'Электрогазосварщик стальных металлоконструкций',
    sphere: 'production',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-fire',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Кара-Куль', univ: 'Кесиптик лицей №89', map: 'https://maps.app.goo.gl/Rp29qLNXEAqhwRjA9' },
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №20', map: 'https://www.google.com/maps/search/Лицей+20+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №16', map: 'https://www.google.com/maps/search/Лицей+16+Ош' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №23', map: 'https://www.google.com/maps/search/Лицей+23+Токмок' },
      { city: 'г. Балыкчы', univ: 'Профессиональный лицей №22', map: 'https://www.google.com/maps/search/Лицей+22+Балыкчы' }
    ]
  },
  {
    id: 8,
    name: 'Швея, портной и закройщик',
    sphere: 'services',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-cut',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Кара-Куль', univ: 'Кесиптик лицей №89', map: 'https://maps.app.goo.gl/Rp29qLNXEAqhwRjA9' },
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №92', map: 'https://www.google.com/maps/search/Лицей+92+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №113', map: 'https://www.google.com/maps/search/Лицей+113+Ош' },
      { city: 'г. Кара-Суу', univ: 'Профессиональный лицей №103', map: 'https://www.google.com/maps/search/Лицей+103+Кара-Суу' },
      { city: 'г. Кызыл-Кия', univ: 'Профессиональный лицей №70', map: 'https://www.google.com/maps/search/Лицей+70+Кызыл-Кия' }
    ]
  },
  {
    id: 9,
    name: 'Бухгалтер-аудитор и налоговый консультант',
    sphere: 'economy',
    cat: 'Экономика и финансы',
    icon: 'fas fa-file-invoice-dollar',
    time: '3 года (Колледж) / 4 года (ВУЗ)',
    budget: 110,
    price: 55000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский экономический университет (КЭУ им. М. Рыскулбекова)', map: 'https://www.google.com/maps/search/КЭУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Бишкекский финансово-экономический техникум (БФЭТ)', map: 'https://www.google.com/maps/search/БФЭТ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский государственный университет (Экономический факультет)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ (Экономический колледж)', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский государственный университет (ИГУ)', map: 'https://www.google.com/maps/search/ИГУ+Каракол' },
      { city: 'г. Нарын', univ: 'Нарынский государственный университет (НГУ)', map: 'https://www.google.com/maps/search/НГУ+Нарын' }
    ]
  },
  {
    id: 10,
    name: 'Архитектор и проектировщик зданий',
    sphere: 'construction',
    cat: 'Строительство и архитектура',
    icon: 'fas fa-drafting-compass',
    time: '5 лет',
    budget: 115,
    price: 75000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский Государственный Технический Университет (КГТУ им. Раззакова / КГУСТА)', map: 'https://www.google.com/maps/search/КГУСТА+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский технологический университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Джалал-Абадский инженерно-технический институт', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 11,
    name: 'Юрист (Гражданское и уголовное право)',
    sphere: 'jurisprudence',
    cat: 'Юриспруденция',
    icon: 'fas fa-balance-scale',
    time: '4 года',
    budget: 120,
    price: 65000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский государственный юридический университет (КГЮУ / КГЮА)', map: 'https://www.google.com/maps/search/КГЮА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызский Национальный Университет (КНУ им. Баласагына)', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский государственный университет (Юридический факультет)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ (Юридический факультет)', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' },
      { city: 'г. Талас', univ: 'Таласский государственный университет', map: 'https://www.google.com/maps/search/ТалГУ+Талас' }
    ]
  },
  {
    id: 12,
    name: 'Повар-кондитер и пекарь',
    sphere: 'services',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-utensils',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Кара-Куль', univ: 'Кесиптик лицей №89', map: 'https://maps.app.goo.gl/Rp29qLNXEAqhwRjA9' },
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №10', map: 'https://www.google.com/maps/search/Лицей+10+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №18', map: 'https://www.google.com/maps/search/Лицей+18+Ош' },
      { city: 'г. Каракол', univ: 'Профессиональный лицей №4', map: 'https://www.google.com/maps/search/Лицей+4+Каракол' },
      { city: 'г. Нарын', univ: 'Профессиональный лицей №8', map: 'https://www.google.com/maps/search/Лицей+8+Нарын' }
    ]
  },
  {
    id: 13,
    name: 'Автомеханик и диагност инжекторных систем',
    sphere: 'tech',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-wrench',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Кара-Куль', univ: 'Кесиптик лицей №89', map: 'https://maps.app.goo.gl/Rp29qLNXEAqhwRjA9' },
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №12', map: 'https://www.google.com/maps/search/Лицей+12+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №15', map: 'https://www.google.com/maps/search/Лицей+15+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Профессиональный лицей №75', map: 'https://www.google.com/maps/search/Лицей+75+Джалал-Абад' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №21', map: 'https://www.google.com/maps/search/Лицей+21+Токмок' }
    ]
  },
  {
    id: 14,
    name: 'Агроном и специалист по защите растений',
    sphere: 'agriculture',
    cat: 'Сельское хозяйство',
    icon: 'fas fa-seedling',
    time: '4 года',
    budget: 100,
    price: 42000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский национальный аграрный университет им. К.И. Скрябина (КНАУ)', map: 'https://www.google.com/maps/search/КНАУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский государственный университет (Аграрный факультет)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ (Агрономический факультет)', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский аграрный колледж', map: 'https://www.google.com/maps/search/Каракол+аграрный+колледж' }
    ]
  },
  {
    id: 15,
    name: 'Электроэнергетик и инженер электрических сетей',
    sphere: 'tech',
    cat: 'Энергетика и производство',
    icon: 'fas fa-plug',
    time: '4 года',
    budget: 115,
    price: 70000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский Государственный Технический Университет (КГТУ им. И. Раззакова — Энергофак)', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Технологический Университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' },
      { city: 'г. Кара-Куль', univ: 'Энергетический колледж КГТУ', map: 'https://www.google.com/maps/search/Кара-Куль+энергетический+колледж' },
      { city: 'г. Нарын', univ: 'НГУ (Энергетическое направление)', map: 'https://www.google.com/maps/search/НГУ+Нарын' }
    ]
  },
  {
    id: 16,
    name: 'Менеджер по туризму и гостиничному бизнесу (Отельер)',
    sphere: 'services',
    cat: 'Туризм и сервис',
    icon: 'fas fa-hotel',
    time: '3 года (Колледж) / 4 года (ВУЗ)',
    budget: 105,
    price: 60000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский государственный университет (БГУ им. К. Карасаева)', map: 'https://www.google.com/maps/search/БГУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Международный университет Кыргызстана (МУК)', map: 'https://www.google.com/maps/search/МУК+Бишкек' },
      { city: 'г. Чолпон-Ата', univ: 'Иссык-Кульский колледж туризма', map: 'https://www.google.com/maps/search/Чолпон-Ата+колледж+туризма' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 17,
    name: 'Специалист по банковскому делу и финансам',
    sphere: 'economy',
    cat: 'Экономика и финансы',
    icon: 'fas fa-piggy-bank',
    time: '2 года 10 мес (Колледж)',
    budget: 60,
    price: 38000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский финансово-экономический техникум (БФЭТ)', map: 'https://www.google.com/maps/search/БФЭТ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Колледж КЭУ им. М. Рыскулбекова', map: 'https://www.google.com/maps/search/КЭУ+Бишкек' },
      { city: 'г. Ош', univ: 'Финансово-экономический колледж ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Экономико-юридический колледж ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский финансово-экономический колледж', map: 'https://www.google.com/maps/search/Каракол+колледж' },
      { city: 'г. Нарын', univ: 'Нарынский колледж НГУ', map: 'https://www.google.com/maps/search/НГУ+Нарын' }
    ]
  },
  {
    id: 18,
    name: 'Сантехник и монтажник инженерных систем',
    sphere: 'construction',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-faucet-drip',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Кара-Куль', univ: 'Кесиптик лицей №89', map: 'https://maps.app.goo.gl/Rp29qLNXEAqhwRjA9' },
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №3', map: 'https://www.google.com/maps/search/Лицей+3+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №16', map: 'https://www.google.com/maps/search/Лицей+16+Ош' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №23', map: 'https://www.google.com/maps/search/Лицей+23+Токмок' }
    ]
  },
  {
    id: 19,
    name: 'Психолог и преподаватель психологии',
    sphere: 'humanities',
    cat: 'Гуманитарные науки',
    icon: 'fas fa-brain',
    time: '4 года',
    budget: 110,
    price: 50000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский Национальный Университет (КНУ им. Баласагына)', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызский государственный университет им. И. Арабаева', map: 'https://www.google.com/maps/search/КГУ+Арабаева+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ (Педагогический факультет)', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 20,
    name: 'Столяр, плотник и мастер по обработке дерева',
    sphere: 'construction',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-hammer',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Кара-Куль', univ: 'Кесиптик лицей №89', map: 'https://maps.app.goo.gl/Rp29qLNXEAqhwRjA9' },
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №17', map: 'https://www.google.com/maps/search/Лицей+17+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №18', map: 'https://www.google.com/maps/search/Лицей+18+Ош' },
      { city: 'г. Талас', univ: 'Профессиональный лицей №78', map: 'https://www.google.com/maps/search/Лицей+78+Талас' }
    ]
  },
  {
    id: 21,
    name: 'Инженер по логистике и управлению транспортом',
    sphere: 'transport',
    cat: 'Транспорт и логистика',
    icon: 'fas fa-truck-fast',
    time: '4 года',
    budget: 110,
    price: 60000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский Государственный Технический Университет (КГТУ им. Раззакова)', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызский государственный университет транспорта и архитектуры', map: 'https://www.google.com/maps/search/КГУСТА+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Технологический Университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ (Инженерный факультет)', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 22,
    name: 'Графический дизайнер и иллюстратор',
    sphere: 'art',
    cat: 'Дизайн и искусство',
    icon: 'fas fa-palette',
    time: '2 года 10 мес (Колледж) / 4 года (ВУЗ)',
    budget: 60,
    price: 45000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызское государственное художественное училище им. С. Чуйкова', map: 'https://www.google.com/maps/search/КГХУ+Чуйкова+Бишкек' },
      { city: 'г. Бишкек', univ: 'Колледж КГТУ им. И. Раззакова', map: 'https://www.google.com/maps/search/КГТУ+колледж+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский государственный университет (Колледж искусств)', map: 'https://www.google.com/maps/search/ОшГУ+колледж+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Джалал-Абадский колледж', map: 'https://www.google.com/maps/search/Джалал-Абадский+колледж' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский педагогический колледж', map: 'https://www.google.com/maps/search/Каракол+колледж' }
    ]
  },
  {
    id: 23,
    name: 'Мастер по ремонту и обслуживанию смартфонов и ПК',
    sphere: 'tech',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-mobile-screen',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №20', map: 'https://www.google.com/maps/search/Лицей+20+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №16', map: 'https://www.google.com/maps/search/Лицей+16+Ош' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №23', map: 'https://www.google.com/maps/search/Лицей+23+Токмок' },
      { city: 'г. Нарын', univ: 'Профессиональный лицей №8', map: 'https://www.google.com/maps/search/Лицей+8+Нарын' }
    ]
  },
  {
    id: 24,
    name: 'Ветеринарный врач и эксперт безопасности продуктов',
    sphere: 'medicine',
    cat: 'Сельское хозяйство и ветеринария',
    icon: 'fas fa-paw',
    time: '5 лет',
    budget: 105,
    price: 44000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский национальный аграрный университет им. К.И. Скрябина (КНАУ)', map: 'https://www.google.com/maps/search/КНАУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский государственный университет (Аграрно-биологический факультет)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ (Ветеринарный факультет)', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский аграрный техникум', map: 'https://www.google.com/maps/search/Каракол+аграрный+техникум' },
      { city: 'г. Талас', univ: 'Таласский государственный университет', map: 'https://www.google.com/maps/search/ТалГУ+Талас' }
    ]
  },
  {
    id: 25,
    name: 'Строитель-отделочник (Маляр, штукатур, плиточник)',
    sphere: 'construction',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-trowel-bricks',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [

      { city: 'г. Бишкек', univ: 'Профессиональный лицей №17', map: 'https://www.google.com/maps/search/Лицей+17+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №18', map: 'https://www.google.com/maps/search/Лицей+18+Ош' },
      { city: 'г. Каракол', univ: 'Профессиональный лицей №4', map: 'https://www.google.com/maps/search/Лицей+4+Каракол' },
      { city: 'г. Джалал-Абад', univ: 'Профессиональный лицей №75', map: 'https://www.google.com/maps/search/Лицей+75+Джалал-Абад' }
    ]
  },
  {
    id: 26,
    name: 'Эколог и специалист по охране окружающей среды',
    sphere: 'agriculture',
    cat: 'Экология и природопользование',
    icon: 'fas fa-leaf',
    time: '4 года',
    budget: 110,
    price: 52000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский Государственный Технический Университет (КГТУ им. Раззакова)', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызский национальный университет (КНУ им. Баласагына)', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ (Экологический факультет)', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский государственный университет (ИГУ)', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 27,
    name: 'Маркетолог и специалист по SMM и продвижению',
    sphere: 'economy',
    cat: 'Маркетинг и бизнес',
    icon: 'fas fa-bullhorn',
    time: '3 года (Колледж) / 4 года (ВУЗ)',
    budget: 115,
    price: 60000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский экономический университет (КЭУ им. Рыскулбекова)', map: 'https://www.google.com/maps/search/КЭУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Бишкекский государственный университет (БГУ им. Карасаева)', map: 'https://www.google.com/maps/search/БГУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский государственный университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Экономико-юридический факультет ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 28,
    name: 'Мастер по ремонту холодильного и климатического оборудования',
    sphere: 'tech',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-snowflake',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №20', map: 'https://www.google.com/maps/search/Лицей+20+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №16', map: 'https://www.google.com/maps/search/Лицей+16+Ош' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №23', map: 'https://www.google.com/maps/search/Лицей+23+Токмок' }
    ]
  },
  {
    id: 29,
    name: 'Фармацевт и провизор',
    sphere: 'medicine',
    cat: 'Фармацевтика',
    icon: 'fas fa-pills',
    time: '2 года 10 мес (Колледж) / 5 лет (ВУЗ)',
    budget: 60,
    price: 45000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский медицинский колледж (БМК)', map: 'https://www.google.com/maps/search/БМК+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский медицинский колледж', map: 'https://www.google.com/maps/search/Ошский+медицинский+колледж' },
      { city: 'г. Джалал-Абад', univ: 'Джалал-Абадский медицинский колледж', map: 'https://www.google.com/maps/search/Джалал-Абадский+медицинский+колледж' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский медицинский колледж', map: 'https://www.google.com/maps/search/Каракол+медицинский+колледж' }
    ]
  },
  {
    id: 30,
    name: 'Оператор станочных линий и чпу (CNC Operator)',
    sphere: 'production',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-gears',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №3', map: 'https://www.google.com/maps/search/Лицей+3+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №15', map: 'https://www.google.com/maps/search/Лицей+15+Ош' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №21', map: 'https://www.google.com/maps/search/Лицей+21+Токмок' }
    ]
  },
{
    id: 31,
    name: 'Журналист и специалист по медиа-коммуникациям',
    sphere: 'humanities',
    cat: 'Журналистика и СМИ',
    icon: 'fas fa-newspaper',
    time: '4 года',
    budget: 110,
    price: 58000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский Национальный Университет (КНУ им. Баласагына)', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Бишкекский государственный университет (БГУ им. Карасаева)', map: 'https://www.google.com/maps/search/БГУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет (Факультет журналистики)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский государственный университет (ИГУ)', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 32,
    name: 'Машинист дорожных и строительных машин (Экскаваторщик)',
    sphere: 'construction',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-truck-monster',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №1', map: 'https://www.google.com/maps/search/Лицей+1+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №15', map: 'https://www.google.com/maps/search/Лицей+15+Ош' },
      { city: 'г. Балыкчы', univ: 'Профессиональный лицей №22', map: 'https://www.google.com/maps/search/Лицей+22+Балыкчы' }
    ]
  },
  {
    id: 33,
    name: 'Гидротехник и инженер водных ресурсов',
    sphere: 'tech',
    cat: 'Водное хозяйство и мелиорация',
    icon: 'fas fa-water',
    time: '4 года',
    budget: 105,
    price: 45000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский национальный аграрный университет (КНАУ им. Скрябина)', map: 'https://www.google.com/maps/search/КНАУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский технологический университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Джалал-Абадский инженерно-технологический институт ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Талас', univ: 'Таласский государственный университет (ТалГУ)', map: 'https://www.google.com/maps/search/ТалГУ+Талас' }
    ]
  },
  {
    id: 34,
    name: 'Парикмахер-стилист и визажист',
    sphere: 'services',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-scissors',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №17', map: 'https://www.google.com/maps/search/Лицей+17+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №113', map: 'https://www.google.com/maps/search/Лицей+113+Ош' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №23', map: 'https://www.google.com/maps/search/Лицей+23+Токмок' },
      { city: 'г. Джалал-Абад', univ: 'Профессиональный лицей №75', map: 'https://www.google.com/maps/search/Лицей+75+Джалал-Абад' }
    ]
  },
  {
    id: 35,
    name: 'Переводчик референт (Английский, Китайский, Немецкий)',
    sphere: 'humanities',
    cat: 'Лингвистика и филология',
    icon: 'fas fa-language',
    time: '4 года',
    budget: 115,
    price: 62000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский государственный университет (БГУ им. К. Карасаева)', map: 'https://www.google.com/maps/search/БГУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызский национальный университет (КНУ им. Баласагына)', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский государственный университет (Факультет иностранных языков)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ (Филологический факультет)', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский государственный университет (ИГУ)', map: 'https://www.google.com/maps/search/ИГУ+Каракол' },
      { city: 'г. Нарын', univ: 'Нарынский государственный университет (НГУ)', map: 'https://www.google.com/maps/search/НГУ+Нарын' }
    ]
  },
  {
    id: 36,
    name: 'Горный инженер и маркшейдер',
    sphere: 'tech',
    cat: 'Горнодобывающая промышленность',
    icon: 'fas fa-mountain',
    time: '5 лет',
    budget: 110,
    price: 68000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Институт горного дела и горных технологий им. У. Асаналиева КГТУ', map: 'https://www.google.com/maps/search/Институт+горного+дела+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызско-Российский Славянский Университет (КРСУ)', map: 'https://www.google.com/maps/search/КРСУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Технологический Университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' },
      { city: 'г. Нарын', univ: 'Нарынский государственный университет (НГУ)', map: 'https://www.google.com/maps/search/НГУ+Нарын' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова (Инженерно-технологический факультет)', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 37,
    name: 'Мастер столярно-мебельного производства и плотник',
    sphere: 'construction',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-ruler-combined',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №17', map: 'https://www.google.com/maps/search/Лицей+17+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №15', map: 'https://www.google.com/maps/search/Лицей+15+Ош' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №23', map: 'https://www.google.com/maps/search/Лицей+23+Токмок' },
      { city: 'г. Джалал-Абад', univ: 'Профессиональный лицей №75', map: 'https://www.google.com/maps/search/Лицей+75+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'Профессиональный лицей №14', map: 'https://www.google.com/maps/search/Лицей+14+Каракол' }
    ]
  },
  {
    id: 38,
    name: 'Инженер-технолог переработки сельхозпродукции (Мяса и молока)',
    sphere: 'agriculture',
    cat: 'Пищевая промышленность',
    icon: 'fas fa-apple-whole',
    time: '4 года',
    budget: 105,
    price: 48000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский национальный аграрный университет им. К.И. Скрябина (КНАУ)', map: 'https://www.google.com/maps/search/КНАУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызский Государственный Технический Университет (КГТУ им. Раззакова)', map: 'https://www.google.com/maps/search/КГТУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет (Аграрный факультет)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Токмок', univ: 'Агропромышленный колледж КНАУ', map: 'https://www.google.com/maps/search/Токмок+агроколледж' }
    ]
  },
  {
    id: 39,
    name: 'Мастер по ремонту и обслуживанию бытовой и офисной техники',
    sphere: 'tech',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-screwdriver-wrench',
    time: '10 месяцев - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №93', map: 'https://www.google.com/maps/search/Лицей+93+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №16', map: 'https://www.google.com/maps/search/Лицей+16+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Профессиональный лицей №75', map: 'https://www.google.com/maps/search/Лицей+75+Джалал-Абад' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №23', map: 'https://www.google.com/maps/search/Лицей+23+Токмок' }
    ]
  },
  {
    id: 40,
    name: 'Специалист по связям с общественностью (PR-менеджер)',
    sphere: 'humanities',
    cat: 'Реклама и связям с общественностью',
    icon: 'fas fa-comments',
    time: '4 года',
    budget: 115,
    price: 60000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский государственный университет (БГУ им. К. Карасаева)', map: 'https://www.google.com/maps/search/БГУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызско-Российский Славянский Университет (КРСУ)', map: 'https://www.google.com/maps/search/КРСУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский государственный университет (ИГУ)', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 41,
    name: 'Лечебное дело (Врач общей практики / Терапевт)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-user-doctor',
    time: '6 лет',
    budget: 135,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА им. И.К. Ахунбаева)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ им. Б. Ельцина', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет Ошского Государственного Университета (ОшГУ)', map: 'https://www.google.com/maps/search/ОшГУ+медицинский+факультет' },
      { city: 'г. Джалал-Абад', univ: 'Медицинский факультет ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+медицинский+факультет' },
      { city: 'г. Каракол', univ: 'Медицинский факультет ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' },
      { city: 'г. Нарын', univ: 'Медицинский факультет НГУ', map: 'https://www.google.com/maps/search/НГУ+Нарын' }
    ]
  },
  {
    id: 42,
    name: 'Акушерское дело и акушерка',
    sphere: 'medicine',
    cat: 'Среднее медицинское образование',
    icon: 'fas fa-baby',
    time: '2 года 10 мес',
    budget: 60,
    price: 40000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский медицинский колледж (БМК)', map: 'https://www.google.com/maps/search/БМК+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский медицинский колледж', map: 'https://www.google.com/maps/search/Ошский+медицинский+колледж' },
      { city: 'г. Джалал-Абад', univ: 'Джалал-Абадский медицинский колледж', map: 'https://www.google.com/maps/search/Джалал-Абадский+медицинский+колледж' },
      { city: 'г. Токмок', univ: 'Токмокский медицинский колледж', map: 'https://www.google.com/maps/search/Токмокский+медицинский+колледж' },
      { city: 'г. Нарын', univ: 'Нарынский медицинский колледж', map: 'https://www.google.com/maps/search/Нарынский+медицинский+колледж' }
    ]
  },
  {
    id: 43,
    name: 'Медицинская сестра/брат по массажу и реабилитации',
    sphere: 'medicine',
    cat: 'Среднее медицинское образование',
    icon: 'fas fa-hand-holding-medical',
    time: '1 год 10 мес - 2 года 10 мес',
    budget: 60,
    price: 38000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский медицинский колледж (БМК)', map: 'https://www.google.com/maps/search/БМК+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский медицинский колледж', map: 'https://www.google.com/maps/search/Ошский+медицинский+колледж' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский медицинский колледж', map: 'https://www.google.com/maps/search/Каракол+медицинский+колледж' },
      { city: 'г. Талас', univ: 'Таласский медицинский колледж', map: 'https://www.google.com/maps/search/Таласский+медицинский+колледж' }
    ]
  },
  {
    id: 44,
    name: 'Педиатрия (Детский врач)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-child',
    time: '6 лет',
    budget: 130,
    price: 115000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА им. И.К. Ахунбаева)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет (Медицинский факультет)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ (Медицинский институт)', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 45,
    name: 'Санитарный фельдшер и специалист по эпидемиологии',
    sphere: 'medicine',
    cat: 'Среднее медицинское образование',
    icon: 'fas fa-shield-virus',
    time: '2 года 10 мес',
    budget: 60,
    price: 38000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский медицинский колледж (БМК)', map: 'https://www.google.com/maps/search/БМК+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский медицинский колледж', map: 'https://www.google.com/maps/search/Ошский+медицинский+колледж' },
      { city: 'г. Токмок', univ: 'Токмокский медицинский колледж', map: 'https://www.google.com/maps/search/Токмокский+медицинский+колледж' },
      { city: 'г. Джалал-Абад', univ: 'Джалал-Абадский медицинский колледж', map: 'https://www.google.com/maps/search/Джалал-Абадский+медицинский+колледж' }
    ]
  },
  {
    id: 46,
    name: 'Стоматолог-хирург (Челюстно-лицевая хирургия)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-tooth',
    time: '5 лет + 2 года ординатура',
    budget: 130,
    price: 130000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА им. И.К. Ахунбаева)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ им. Б. Ельцина', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+медицинский+факультет' },
      { city: 'г. Джалал-Абад', univ: 'Медицинский институт ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+медицинский+факультет' }
    ]
  },
  {
    id: 47,
    name: 'Стоматолог-ортопед (Протезирование)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-teeth-open',
    time: '5 лет + 2 года ординатура',
    budget: 130,
    price: 130000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет (ОшГУ)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Кант', univ: 'Азиатский медицинский институт (АзМИ)', map: 'https://www.google.com/maps/search/АзМИ+Кант' }
    ]
  },
  {
    id: 48,
    name: 'Стоматолог-терапевт (Лечение зубов и каналов)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-tooth',
    time: '5 лет',
    budget: 125,
    price: 120000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГМА им. И.К. Ахунбаева', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Мединститут КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 49,
    name: 'Врач акушер-гинеколог',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-person-pregnant',
    time: '6 лет + 2 года ординатура',
    budget: 130,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+медицинский+факультет' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 50,
    name: 'Врач-хирург (Общая хирургия)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-user-doctor',
    time: '6 лет + 2 года ординатура',
    budget: 135,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет (ОшГУ)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Медицинский факультет ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 51,
    name: 'Врач нейрохирург',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-brain',
    time: '6 лет + 2-3 года ординатура',
    budget: 135,
    price: 130000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГМА им. И.К. Ахунбаева (Кафедра нейрохирургии / Национальный госпиталь)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ (Ошская областная больница)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 52,
    name: 'Врач травматолог-ортопед',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-bone',
    time: '6 лет + 2 года ординатура',
    budget: 130,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГМА им. И.К. Ахунбаева (БНИЦТО / 4-я горбольница)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 53,
    name: 'Зубной техник (Изготовление протезов и коронок)',
    sphere: 'medicine',
    cat: 'Среднее медицинское образование',
    icon: 'fas fa-teeth',
    time: '2 года 10 мес',
    budget: 60,
    price: 45000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский медицинский колледж (БМК)', map: 'https://www.google.com/maps/search/БМК+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский медицинский колледж', map: 'https://www.google.com/maps/search/Ошский+медицинский+колледж' },
      { city: 'г. Джалал-Абад', univ: 'Джалал-Абадский медицинский колледж', map: 'https://www.google.com/maps/search/Джалал-Абадский+медицинский+колледж' },
      { city: 'г. Нарын', univ: 'Нарынский медицинский колледж', map: 'https://www.google.com/maps/search/Нарынский+медицинский+колледж' }
    ]
  },
  {
    id: 54,
    name: 'Врач-невролог (Нервная система и мозг)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-brain',
    time: '6 лет + 2 года ординатура',
    budget: 130,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ им. Б. Ельцина', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+медицинский+факультет' },
      { city: 'г. Джалал-Абад', univ: 'Медицинский институт ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+медицинский+факультет' }
    ]
  },
  {
    id: 55,
    name: 'Врач-эндокринолог (Гормоны и обмен веществ)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-syringe',
    time: '6 лет + 2 года ординатура',
    budget: 135,
    price: 130000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+медицинский+факультет' }
    ]
  },
  {
    id: 56,
    name: 'Врач-нефролог (Болезни почек)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-capsules',
    time: '6 лет + 2 года ординатура',
    budget: 130,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГМА им. И.К. Ахунбаева (Национальный центр охраны материнства и детства / Нгоспиталь)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет (Медицинский факультет)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 57,
    name: 'Врач-кардиолог (Сердечно-сосудистая система)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-heart-pulse',
    time: '6 лет + 2 года ординатура',
    budget: 135,
    price: 130000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГМА им. И.К. Ахунбаева (Научно-исследовательский институт сердца и хирургии)', map: 'https://www.google.com/maps/search/НИИ+сердца+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 58,
    name: 'Врач-гастроэнтеролог (Желудочно-кишечный тракт)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-stethoscope',
    time: '6 лет + 2 года ординатура',
    budget: 130,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'КРСУ им. Б. Ельцина', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'ОшГУ (Медицинский факультет)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 59,
    name: 'Медицинский братец / сестра по медицинскому массажу и ЛФК',
    sphere: 'medicine',
    cat: 'Среднее медицинское образование',
    icon: 'fas fa-hands-holding',
    time: '1 год 10 мес',
    budget: 60,
    price: 38000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский медицинский колледж (БМК)', map: 'https://www.google.com/maps/search/БМК+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский медицинский колледж', map: 'https://www.google.com/maps/search/Ошский+медицинский+колледж' },
      { city: 'г. Джалал-Абад', univ: 'Джалал-Абадский медицинский колледж', map: 'https://www.google.com/maps/search/Джалал-Абадский+медицинский+колледж' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский медицинский колледж', map: 'https://www.google.com/maps/search/Каракол+медицинский+колледж' },
      { city: 'г. Нарын', univ: 'Нарынский медицинский колледж', map: 'https://www.google.com/maps/search/Нарынский+медицинский+колледж' }
    ]
  },
  {
    id: 60,
    name: 'Врач-офтальмолог (Микрохирургия глаза)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-eye',
    time: '6 лет + 2 года ординатура',
    budget: 135,
    price: 130000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГМА им. И.К. Ахунбаева (МЦ Микрохирургия глаза)', map: 'https://www.google.com/maps/search/Микрохирургия+глаза+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 61,
    name: 'Юрист по гражданскому и бизнес-праву',
    sphere: 'jurisprudence',
    cat: 'Высшее юридическое образование',
    icon: 'fas fa-scale-balanced',
    time: '4 года',
    budget: 120,
    price: 65000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская государственная юридическая академия (КГЮА / КГЮУ)', map: 'https://www.google.com/maps/search/КГЮА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызский национальный университет (КНУ им. Баласагына)', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызско-Российский Славянский Университет (КРСУ)', map: 'https://www.google.com/maps/search/КРСУ+Бишкек' },
      { city: 'г. Ош', univ: 'Юридический факультет Ошского Государственного Университета (ОшГУ)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Юридический факультет ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'Юридический факультет ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' },
      { city: 'г. Нарын', univ: 'Юридический факультет НГУ', map: 'https://www.google.com/maps/search/НГУ+Нарын' }
    ]
  },
  {
    id: 62,
    name: 'Следователь и оперативный сотрудник (МВД КР)',
    sphere: 'jurisprudence',
    cat: 'Правоохранительная деятельность',
    icon: 'fas fa-user-shield',
    time: '5 лет',
    budget: 110,
    price: 0,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Академия Министерства внутренних дел Кыргызской Республики (Академия МВД КР)', map: 'https://www.google.com/maps/search/Академия+МВД+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский филиал Академии МВД КР', map: 'https://www.google.com/maps/search/Академия+МВД+Ош' }
    ]
  },
  {
    id: 63,
    name: 'Адвокат и судебный защитник',
    sphere: 'jurisprudence',
    cat: 'Высшее юридическое образование',
    icon: 'fas fa-gavel',
    time: '4 года',
    budget: 125,
    price: 70000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГЮА (Юридическая академия)', map: 'https://www.google.com/maps/search/КГЮА+Бишкек' },
      { city: 'г. Бишкек', univ: 'КНУ им. Ж. Баласагына', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 64,
    name: 'Младший юрист и судебный секретарь',
    sphere: 'jurisprudence',
    cat: 'Среднее специальное образование',
    icon: 'fas fa-book',
    time: '2 года 10 мес',
    budget: 60,
    price: 42000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Юридический колледж КГЮА', map: 'https://www.google.com/maps/search/Юридический+колледж+КГЮА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Колледж КНУ им. Баласагына', map: 'https://www.google.com/maps/search/КНУ+колледж+Бишкек' },
      { city: 'г. Ош', univ: 'Юридический колледж ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+колледж+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Экономико-юридический колледж ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+колледж+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский юридический колледж', map: 'https://www.google.com/maps/search/Каракол+юридический+колледж' }
    ]
  },
  {
    id: 65,
    name: 'Сотрудник органов национальной безопасности (ГКНБ)',
    sphere: 'jurisprudence',
    cat: 'Государственная безопасность',
    icon: 'fas fa-shield-alt',
    time: '5 лет',
    budget: 130,
    price: 0,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Институт пограничной службы / Академия спецслужб КР', map: 'https://www.google.com/maps/search/Пограничный+институт+Бишкек' }
    ]
  },
  {
    id: 66,
    name: 'Таможенный инспектор и специалист по ВЭД',
    sphere: 'jurisprudence',
    cat: 'Таможенное дело',
    icon: 'fas fa-box-open',
    time: '4 года (ВУЗ) / 2 года 10 мес (Колледж)',
    budget: 115,
    price: 65000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская государственная юридическая академия (КГЮА)', map: 'https://www.google.com/maps/search/КГЮА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызский экономический университет (КЭУ им. Рыскулбекова)', map: 'https://www.google.com/maps/search/КЭУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский технологический университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' },
      { city: 'г. Кара-Суу', univ: 'Колледж при таможенном терминале', map: 'https://www.google.com/maps/search/Кара-Суу+колледж' }
    ]
  },
  {
    id: 67,
    name: 'Судебный эксперт-криминалист',
    sphere: 'jurisprudence',
    cat: 'Криминалистика и экспертиза',
    icon: 'fas fa-fingerprint',
    time: '5 лет',
    budget: 125,
    price: 70000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Академия МВД КР (Экспертно-криминалистический факультет)', map: 'https://www.google.com/maps/search/Академия+МВД+Бишкек' },
      { city: 'г. Бишкек', univ: 'КГЮА (Судебно-экспертное дело)', map: 'https://www.google.com/maps/search/КГЮА+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 68,
    name: 'Full-stack разработчик (Веб и программные приложения)',
    sphere: 'it',
    cat: 'Информационные технологии',
    icon: 'fas fa-laptop-code',
    time: '4 года',
    budget: 125,
    price: 80000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский Государственный Технический Университет (КГТУ им. Раззакова)', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Бишкек', univ: 'Международный университет инновационных технологий (МУИТ)', map: 'https://www.google.com/maps/search/МУИТ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Американский Университет в Центральной Азии (АУЦА)', map: 'https://www.google.com/maps/search/АУЦА+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский технологический университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова (ИТ факультет)', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 69,
    name: 'Специалист по кибербезопасности и защите сетей',
    sphere: 'it',
    cat: 'Информационная безопасность',
    icon: 'fas fa-shield-halved',
    time: '4 года',
    budget: 130,
    price: 85000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГТУ им. И. Раззакова (Факультет кибернетики)', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Бишкек', univ: 'Международный университет Кыргызстана (МУК)', map: 'https://www.google.com/maps/search/МУК+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 70,
    name: 'Мобильный разработчик (Android / iOS)',
    sphere: 'it',
    cat: 'Информационные технологии',
    icon: 'fas fa-mobile-screen-button',
    time: '4 года',
    budget: 120,
    price: 75000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'МУИТ (Международный университет инновационных технологий)', map: 'https://www.google.com/maps/search/МУИТ+Бишкек' },
      { city: 'г. Бишкек', univ: 'КГТУ им. И. Раззакова', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Ош', univ: 'ОшТУ', map: 'https://www.google.com/maps/search/ОшТУ+Ош' }
    ]
  },
  {
    id: 71,
    name: 'Data Scientist / Аналитик данных',
    sphere: 'it',
    cat: 'Анализ данных и искусственный интеллект',
    icon: 'fas fa-chart-line',
    time: '4 года',
    budget: 135,
    price: 90000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'АУЦА (Department of Software Engineering & Data Science)', map: 'https://www.google.com/maps/search/АУЦА+Бишкек' },
      { city: 'г. Бишкек', univ: 'КГТУ им. И. Раззакова', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Ош', univ: 'ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 72,
    name: 'Техник по компьютерным сетям и системный администратор',
    sphere: 'it',
    cat: 'Среднее специальное образование (IT)',
    icon: 'fas fa-network-wired',
    time: '2 года 10 мес',
    budget: 60,
    price: 42000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Колледж КГТУ им. И. Раззакова (Политехнический колледж)', map: 'https://www.google.com/maps/search/Политехнический+колледж+Бишкек' },
      { city: 'г. Бишкек', univ: 'КИТ колледж (Колледж инновационных технологий)', map: 'https://www.google.com/maps/search/КИТ+колледж+Бишкек' },
      { city: 'г. Ош', univ: 'Колледж ОшТУ', map: 'https://www.google.com/maps/search/ОшТУ+колледж+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Экономико-юридический колледж ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+колледж+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский технический колледж', map: 'https://www.google.com/maps/search/Каракол+колледж' }
    ]
  },
  {
    id: 73,
    name: 'UX/UI Дизайнер цифровых интерфейсов',
    sphere: 'it',
    cat: 'Дизайн и IT',
    icon: 'fas fa-pen-ruler',
    time: '3 года (Колледж) / 4 года (ВУЗ)',
    budget: 110,
    price: 70000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский Государственный Технический Университет (КГТУ)', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Бишкек', univ: 'МУИТ (Колледж и ВУЗ)', map: 'https://www.google.com/maps/search/МУИТ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский технологический университет', map: 'https://www.google.com/maps/search/ОшТУ+Ош' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 74,
    name: 'Менеджмент организации и бизнес-администрирование',
    sphere: 'economy',
    cat: 'Менеджмент и управление',
    icon: 'fas fa-briefcase',
    time: '4 года',
    budget: 115,
    price: 65000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский экономический университет (КЭУ им. М. Рыскулбекова)', map: 'https://www.google.com/maps/search/КЭУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Международный университет в Центральной Азии (АУЦА — Бизнес-управление)', map: 'https://www.google.com/maps/search/АУЦА+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет (Факультет бизнеса и менеджмента)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' },
      { city: 'г. Нарын', univ: 'НГУ', map: 'https://www.google.com/maps/search/НГУ+Нарын' }
    ]
  },
  {
    id: 75,
    name: 'Учитель математики и информатики',
    sphere: 'pedagogy',
    cat: 'Педагогическое образование',
    icon: 'fas fa-square-root-variable',
    time: '4 года',
    budget: 100,
    price: 42000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский государственный университет им. И. Арабаева', map: 'https://www.google.com/maps/search/КГУ+Арабаева+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызский национальный университет (КНУ им. Баласагына)', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский государственный педагогический институт (ОГПИ)', map: 'https://www.google.com/maps/search/ОГПИ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ (Педагогический факультет)', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Талас', univ: 'Таласский государственный университет', map: 'https://www.google.com/maps/search/ТалГУ+Талас' }
    ]
  },
  {
    id: 76,
    name: 'Учитель русского языка и литературы',
    sphere: 'pedagogy',
    cat: 'Педагогическое образование',
    icon: 'fas fa-book-open',
    time: '4 года',
    budget: 100,
    price: 40000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский государственный университет (БГУ им. К. Карасаева)', map: 'https://www.google.com/maps/search/БГУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'КНУ им. Ж. Баласагына', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' },
      { city: 'г. Нарын', univ: 'Нарынский государственный университет', map: 'https://www.google.com/maps/search/НГУ+Нарын' }
    ]
  },
  {
    id: 77,
    name: 'Учитель физики и астрономии',
    sphere: 'pedagogy',
    cat: 'Педагогическое образование',
    icon: 'fas fa-atom',
    time: '4 года',
    budget: 95,
    price: 40000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский национальный университет (КНУ им. Баласагына)', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'КГУ им. И. Арабаева', map: 'https://www.google.com/maps/search/КГУ+Арабаева+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский государственный университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 78,
    name: 'Научный сотрудник-физик (Фундаментальная наука)',
    sphere: 'science',
    cat: 'Научные исследования',
    icon: 'fas fa-flask-vial',
    time: '4 года (Бакалавр) + 2 года (Магистратура)',
    budget: 110,
    price: 45000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Национальная академия наук КР / КНУ им. Баласагына (Физический факультет)', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызско-Российский Славянский Университет (КРСУ — Естественно-научный блок)', map: 'https://www.google.com/maps/search/КРСУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 79,
    name: 'Научный сотрудник-химик (Лабораторные исследования)',
    sphere: 'science',
    cat: 'Научные исследования',
    icon: 'fas fa-vial',
    time: '4 года',
    budget: 110,
    price: 45000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КНУ им. Ж. Баласагына (Химический факультет)', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'КГТУ им. И. Раззакова', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 80,
    name: 'Воспитатель детей дошкольного возраста (Детский сад)',
    sphere: 'pedagogy',
    cat: 'Среднее специальное педагогическое образование',
    icon: 'fas fa-child-reaching',
    time: '2 года 10 мес',
    budget: 60,
    price: 35000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Педагогический колледж КНУ им. Ж. Баласагына', map: 'https://www.google.com/maps/search/Педагогический+колледж+КНУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Гуманитарно-педагогический колледж БГУ', map: 'https://www.google.com/maps/search/БГУ+колледж+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский гуманитарно-педагогический институт (Колледж)', map: 'https://www.google.com/maps/search/ОГПИ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Колледж ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский педагогический колледж', map: 'https://www.google.com/maps/search/Каракол+колледж' }
    ]
  },
  {
    id: 81,
    name: 'Электрогазосварщик и резчик металла',
    sphere: 'production',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-fire',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Кара-Куль', univ: 'Кесиптик лицей №89', map: 'https://maps.app.goo.gl/Rp29qLNXEAqhwRjA9' },
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №20', map: 'https://www.google.com/maps/search/Лицей+20+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №16', map: 'https://www.google.com/maps/search/Лицей+16+Ош' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №23', map: 'https://www.google.com/maps/search/Лицей+23+Токмок' },
      { city: 'г. Джалал-Абад', univ: 'Профессиональный лицей №75', map: 'https://www.google.com/maps/search/Лицей+75+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'Профессиональный лицей №14', map: 'https://www.google.com/maps/search/Лицей+14+Каракол' }
    ]
  },
  {
    id: 82,
    name: 'Учитель истории и обществознания',
    sphere: 'pedagogy',
    cat: 'Педагогическое образование',
    icon: 'fas fa-landmark',
    time: '4 года',
    budget: 100,
    price: 40000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский национальный университет (КНУ им. Баласагына)', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Бишкекский государственный университет (БГУ им. Карасаева)', map: 'https://www.google.com/maps/search/БГУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет (Исторический факультет)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 83,
    name: 'Инженер-строитель автодорог и мостов',
    sphere: 'construction',
    cat: 'Строительство и дорожное хозяйство',
    icon: 'fas fa-road',
    time: '4 года',
    budget: 110,
    price: 68000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский Государственный Технический Университет (КГТУ / КГУСТА — Автодорожный факультет)', map: 'https://www.google.com/maps/search/КГУСТА+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Технологический Университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 84,
    name: 'Токарь-универсал и оператор металлообработки',
    sphere: 'production',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-gears',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №3', map: 'https://www.google.com/maps/search/Лицей+3+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №15', map: 'https://www.google.com/maps/search/Лицей+15+Ош' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №21', map: 'https://www.google.com/maps/search/Лицей+21+Токмок' }
    ]
  },
  {
    id: 85,
    name: 'Финансист и банковский аналитик',
    sphere: 'economy',
    cat: 'Экономика и финансы',
    icon: 'fas fa-coins',
    time: '4 года',
    budget: 120,
    price: 70000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский экономический университет (КЭУ им. Рыскулбекова)', map: 'https://www.google.com/maps/search/КЭУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызско-Российский Славянский Университет (КРСУ)', map: 'https://www.google.com/maps/search/КРСУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 86,
    name: 'Эколог-монитор и специалист по промышленной безопасности',
    sphere: 'agriculture',
    cat: 'Экология и безопасность',
    icon: 'fas fa-earth-americas',
    time: '4 года',
    budget: 110,
    price: 55000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский Государственный Технический Университет (КГТУ им. Раззакова)', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызский национальный аграрный университет (КНАУ)', map: 'https://www.google.com/maps/search/КНАУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский технологический университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 87,
    name: 'Специалист по монтажу и обслуживанию солнечных и ветровых установок',
    sphere: 'tech',
    cat: 'Альтернативная энергетика',
    icon: 'fas fa-solar-panel',
    time: '1 год 6 мес - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №93', map: 'https://www.google.com/maps/search/Лицей+93+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №16', map: 'https://www.google.com/maps/search/Лицей+16+Ош' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №21', map: 'https://www.google.com/maps/search/Лицей+21+Токмок' }
    ]
  },
  {
    id: 88,
    name: 'Учитель физической культуры и спорта',
    sphere: 'pedagogy',
    cat: 'Педагогическое образование',
    icon: 'fas fa-person-running',
    time: '4 года',
    budget: 95,
    price: 40000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская государственная академия физической культуры и спорта (КГАФКиС)', map: 'https://www.google.com/maps/search/КГАФКиС+Бишкек' },
      { city: 'г. Бишкек', univ: 'КГУ им. И. Арабаева', map: 'https://www.google.com/maps/search/КГУ+Арабаева+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский государственный педагогический институт (ОГПИ)', map: 'https://www.google.com/maps/search/ОГПИ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 89,
    name: 'Специалист по информационной безопасности и защите данных (Колледж)',
    sphere: 'it',
    cat: 'Информационные технологии',
    icon: 'fas fa-user-lock',
    time: '2 года 10 мес',
    budget: 60,
    price: 45000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Политехнический колледж КГТУ им. Раззакова', map: 'https://www.google.com/maps/search/Политехнический+колледж+Бишкек' },
      { city: 'г. Бишкек', univ: 'Колледж МУИТ', map: 'https://www.google.com/maps/search/МУИТ+Бишкек' },
      { city: 'г. Ош', univ: 'Колледж ОшТУ', map: 'https://www.google.com/maps/search/ОшТУ+колледж+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Экономико-юридический колледж ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 90,
    name: 'Мастер отделочных строительных работ сухого типа (Гипсокартон)',
    sphere: 'construction',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-hammer',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №17', map: 'https://www.google.com/maps/search/Лицей+17+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №18', map: 'https://www.google.com/maps/search/Лицей+18+Ош' },
      { city: 'г. Каракол', univ: 'Профессиональный лицей №4', map: 'https://www.google.com/maps/search/Лицей+4+Каракол' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №23', map: 'https://www.google.com/maps/search/Лицей+23+Токмок' }
    ]
  },
  {
    id: 91,
    name: 'Специалист по цифровому маркетингу и SMM-стратегиям',
    sphere: 'economy',
    cat: 'Маркетинг и digital-коммуникации',
    icon: 'fas fa-bullseye',
    time: '4 года',
    budget: 115,
    price: 65000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский экономический университет (КЭУ им. Рыскулбекова)', map: 'https://www.google.com/maps/search/КЭУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Бишкекский государственный университет (БГУ им. Карасаева)', map: 'https://www.google.com/maps/search/БГУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 92,
    name: 'Дизайнер интерьеров и 3D-визуализатор',
    sphere: 'art',
    cat: 'Дизайн и проектирование',
    icon: 'fas fa-couch',
    time: '3 года (Колледж) / 4 года (ВУЗ)',
    budget: 110,
    price: 70000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский Государственный Технический Университет (КГУСТА / КГТУ)', map: 'https://www.google.com/maps/search/КГУСТА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Международный университет инновационных технологий (МУИТ)', map: 'https://www.google.com/maps/search/МУИТ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский технологический университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 93,
    name: 'Специалист по международной торговле и ВЭД',
    sphere: 'economy',
    cat: 'Экономика и логистика',
    icon: 'fas fa-globe',
    time: '4 года',
    budget: 115,
    price: 65000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский экономический университет (КЭУ им. Рыскулбекова)', map: 'https://www.google.com/maps/search/КЭУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызский национальный университет (КНУ им. Баласагына)', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Кара-Суу', univ: 'Колледж международной торговли и логистики', map: 'https://www.google.com/maps/search/Кара-Суу+колледж' }
    ]
  },
  {
    id: 94,
    name: 'Менеджер ресторанного и гостиничного бизнеса (HoReCa)',
    sphere: 'services',
    cat: 'Туризм и сервис',
    icon: 'fas fa-concierge-bell',
    time: '2 года 10 мес (Колледж) / 4 года (ВУЗ)',
    budget: 105,
    price: 55000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский колледж сервиса и менеджмента', map: 'https://www.google.com/maps/search/Колледж+сервиса+Бишкек' },
      { city: 'г. Чолпон-Ата', univ: 'Иссык-Кульский колледж туризма и сферы услуг', map: 'https://www.google.com/maps/search/Чолпон-Ата+колледж+туризма' },
      { city: 'г. Ош', univ: 'Колледж ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+колледж+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Экономико-юридический колледж ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+колледж+Джалал-Абад' }
    ]
  },
  {
    id: 95,
    name: 'Мастер по ремонту электроники и систем «Умный дом»',
    sphere: 'tech',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-house-signal',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №93', map: 'https://www.google.com/maps/search/Лицей+93+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №16', map: 'https://www.google.com/maps/search/Лицей+16+Ош' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №21', map: 'https://www.google.com/maps/search/Лицей+21+Токмок' }
    ]
  },
  {
    id: 96,
    name: 'Видеограф, монтёр видео и контент-мейкер',
    sphere: 'art',
    cat: 'Медиа и цифровые технологии',
    icon: 'fas fa-video',
    time: '2 года 10 мес (Колледж) / 4 года (ВУЗ)',
    budget: 105,
    price: 55000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский государственный университет культуры и искусств им. Б. Бейшеналиевой', map: 'https://www.google.com/maps/search/КГУКИ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Колледж КНУ им. Ж. Баласагына', map: 'https://www.google.com/maps/search/КНУ+колледж+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский государственный университет (Колледж искусств)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Экономико-юридический колледж ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 97,
    name: 'Разработчик компьютерных игр (Game Dev / Unity / Unreal Engine)',
    sphere: 'it',
    cat: 'Информационные технологии и Геймдев',
    icon: 'fas fa-gamepad',
    time: '4 года',
    budget: 125,
    price: 80000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский Государственный Технический Университет (КГТУ им. Раззакова)', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Бишкек', univ: 'Международный университет инновационных технологий (МУИТ)', map: 'https://www.google.com/maps/search/МУИТ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский технологический университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' }
    ]
  },
  {
    id: 98,
    name: 'Зубной гигиенист и ассистент стоматолога',
    sphere: 'medicine',
    cat: 'Среднее медицинское образование',
    icon: 'fas fa-tooth',
    time: '2 года 10 мес',
    budget: 60,
    price: 42000,
    type: 'college',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский медицинский колледж (БМК)', map: 'https://www.google.com/maps/search/БМК+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский медицинский колледж', map: 'https://www.google.com/maps/search/Ошский+медицинский+колледж' },
      { city: 'г. Джалал-Абад', univ: 'Джалал-Абадский медицинский колледж', map: 'https://www.google.com/maps/search/Джалал-Абадский+медицинский+колледж' },
      { city: 'г. Каракол', univ: 'Иссык-Кульский медицинский колледж', map: 'https://www.google.com/maps/search/Каракол+медицинский+колледж' },
      { city: 'г. Нарын', univ: 'Нарынский медицинский колледж', map: 'https://www.google.com/maps/search/Нарынский+медицинский+колледж' }
    ]
  },
  {
    id: 99,
    name: 'Мастер по ремонту и обслуживанию электромобилей и гибридов (EV Service)',
    sphere: 'tech',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-charging-station',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №12', map: 'https://www.google.com/maps/search/Лицей+12+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №15', map: 'https://www.google.com/maps/search/Лицей+15+Ош' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №21', map: 'https://www.google.com/maps/search/Лицей+21+Токмок' }
    ]
  },
  {
    id: 100,
    name: 'Специалист по международному туризму и организации туров',
    sphere: 'services',
    cat: 'Туризм и гостиничный бизнес',
    icon: 'fas fa-plane-departure',
    time: '4 года',
    budget: 110,
    price: 58000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Бишкекский государственный университет (БГУ им. К. Карасаева)', map: 'https://www.google.com/maps/search/БГУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызский национальный университет (КНУ им. Баласагына)', map: 'https://www.google.com/maps/search/КНУ+Бишкек' },
      { city: 'г. Чолпон-Ата', univ: 'Иссык-Кульский государственный университет (Филиал / Колледж туризма)', map: 'https://www.google.com/maps/search/Чолпон-Ата+ИГУ' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 101,
    name: 'Инженер искусственного интеллекта и машинного обучения (AI Engineer)',
    sphere: 'it',
    cat: 'Искусственный интеллект и IT',
    icon: 'fas fa-robot',
    time: '4 года',
    budget: 130,
    price: 85000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский Государственный Технический Университет (КГТУ им. И. Раззакова)', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Бишкек', univ: 'Международный университет инновационных технологий (МУИТ)', map: 'https://www.google.com/maps/search/МУИТ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызско-Турецкий университет «Манас»', map: 'https://www.google.com/maps/search/Университет+Манас+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский технологический университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' }
    ]
  },
  {
    id: 102,
    name: 'Инженер железнодорожного транспорта и строительства путей',
    sphere: 'transport',
    cat: 'Транспорт и инфраструктура',
    icon: 'fas fa-train',
    time: '4 года - 5 лет',
    budget: 110,
    price: 65000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГТУ им. И. Раззакова (Институт транспорта и коммуникаций)', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский технологический университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова (Инженерно-технический факультет)', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Балыкчы', univ: 'Железнодорожный колледж', map: 'https://www.google.com/maps/search/Балыкчы+колледж' }
    ]
  },
  {
    id: 103,
    name: 'Портной, закройщик и оператор швейного оборудования',
    sphere: 'production',
    cat: 'Начальное проф. образование',
    icon: 'fas fa-shirt',
    time: '1 год - 2 года',
    budget: 0,
    price: 0,
    type: 'vocational_school',
    locations: [
      { city: 'г. Кара-Куль', univ: 'Кесиптик лицей №89', map: 'https://maps.app.goo.gl/Rp29qLNXEAqhwRjA9' },
      { city: 'г. Бишкек', univ: 'Профессиональный лицей №17 (Индустрия моды и дизайна)', map: 'https://www.google.com/maps/search/Лицей+17+Бишкек' },
      { city: 'г. Ош', univ: 'Профессиональный лицей №113', map: 'https://www.google.com/maps/search/Лицей+113+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Профессиональный лицей №75', map: 'https://www.google.com/maps/search/Лицей+75+Джалал-Абад' },
      { city: 'г. Токмок', univ: 'Профессиональный лицей №23', map: 'https://www.google.com/maps/search/Лицей+23+Токмок' },
      { city: 'г. Каракол', univ: 'Профессиональный лицей №14', map: 'https://www.google.com/maps/search/Лицей+14+Каракол' }
    ]
  },
  {
    id: 104,
    name: 'Государственное и муниципальное управление (Госслужба)',
    sphere: 'economy',
    cat: 'Управление и администрирование',
    icon: 'fas fa-building-columns',
    time: '4 года',
    budget: 115,
    price: 60000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Академия государственного управления при Президенте КР (АГУПКР)', map: 'https://www.google.com/maps/search/АГУПКР+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызский экономический университет (КЭУ им. М. Рыскулбекова)', map: 'https://www.google.com/maps/search/КЭУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский государственный университет (ОшГУ)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' },
      { city: 'г. Нарын', univ: 'Нарынский государственный университет (НГУ)', map: 'https://www.google.com/maps/search/НГУ+Нарын' }
    ]
  },
  {
    id: 105,
    name: 'Конструктор-модельер одежды и технолог швейного производства',
    sphere: 'art',
    cat: 'Легкая промышленность и дизайн',
    icon: 'fas fa-scissors',
    time: '2 года 10 мес (Колледж) / 4 года (ВУЗ)',
    budget: 105,
    price: 55000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГТУ им. И. Раззакова (Технологический факультет)', map: 'https://www.google.com/maps/search/КГТУ+Раззакова+Бишкек' },
      { city: 'г. Бишкек', univ: 'Бишкекский колледж архитектуры и менеджмента в строительстве (БКАМС)', map: 'https://www.google.com/maps/search/БКАМС+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский технологический университет (ОшТУ)', map: 'https://www.google.com/maps/search/ОшТУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 113,
    name: 'Врач-дерматовенеролог и косметолог',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-spa',
    time: '6 лет + 2 года ординатура',
    budget: 130,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА им. И.К. Ахунбаева)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ им. Б. Ельцина', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 114,
    name: 'Врач анестезиолог-реаниматолог',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-heart-circle-bolt',
    time: '6 лет + 2 года ординатура',
    budget: 130,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'Медицинский институт ЖАМУ', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 115,
    name: 'Судебно-медицинский эксперт (СМЭ)',
    sphere: 'medicine',
    cat: 'Медицина и криминалистика',
    icon: 'fas fa-microscope',
    time: '6 лет + 2 года ординатура',
    budget: 125,
    price: 120000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГМА им. И.К. Ахунбаева (Кафедра судебной медицины)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 116,
    name: 'Прокурор и сотрудник органов надзора',
    sphere: 'jurisprudence',
    cat: 'Высшее юридическое образование',
    icon: 'fas fa-scale-unbalanced-flip',
    time: '4 года (Бакалавр) + 2 года (Магистратура)',
    budget: 125,
    price: 70000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская государственная юридическая академия (КГЮА / КГЮУ)', map: 'https://www.google.com/maps/search/КГЮА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Юридический институт КНУ им. Ж. Баласагына', map: 'https://www.google.com/maps/search/Юридический+институт+КНУ+Бишкек' },
      { city: 'г. Ош', univ: 'Юридический факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 117,
    name: 'Нотариус и юрист по недвижимости и земельному праву',
    sphere: 'jurisprudence',
    cat: 'Высшее юридическое образование',
    icon: 'fas fa-file-signature',
    time: '4 года',
    budget: 115,
    price: 65000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГЮА им. К.Ш. Токтомаматова / КГЮУ', map: 'https://www.google.com/maps/search/КГЮА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызско-Российский Славянский Университет (КРСУ)', map: 'https://www.google.com/maps/search/КРСУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 118,
    name: 'Налоговый инспектор и специалист по налогообложению',
    sphere: 'economy',
    cat: 'Экономика и финансы',
    icon: 'fas fa-receipt',
    time: '4 года (ВУЗ) / 2 года 10 мес (Колледж)',
    budget: 115,
    price: 60000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский экономический университет (КЭУ им. М. Рыскулбекова)', map: 'https://www.google.com/maps/search/КЭУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Бишкекский финансово-экономический техникум (БФЭТ)', map: 'https://www.google.com/maps/search/БФЭТ+Бишкек' },
      { city: 'г. Ош', univ: 'Институт экономики, бизнеса и менеджмента ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 119,
    name: 'Специалист по экономической безопасности и финмониторингу',
    sphere: 'economy',
    cat: 'Экономика и безопасность',
    icon: 'fas fa-vault',
    time: '5 лет (Специалитет) / 4 года',
    budget: 120,
    price: 68000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский экономический университет (КЭУ им. Рыскулбекова)', map: 'https://www.google.com/maps/search/КЭУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызско-Российский Славянский Университет (КРСУ)', map: 'https://www.google.com/maps/search/КРСУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет (ОшГУ)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 120,
    name: 'Специалист по цифровой экономике и IT-бухгалтерии',
    sphere: 'economy',
    cat: 'Экономика и цифровые технологии',
    icon: 'fas fa-laptop-file',
    time: '4 года',
    budget: 115,
    price: 65000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КЭУ им. М. Рыскулбекова', map: 'https://www.google.com/maps/search/КЭУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Международный университет «Ала-Тоо»', map: 'https://www.google.com/maps/search/Международный+университет+Ала-Тоо+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет (ОшГУ)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Каракол', univ: 'ИГУ им. К. Тыныстанова', map: 'https://www.google.com/maps/search/ИГУ+Каракол' }
    ]
  },
  {
    id: 121,
    name: 'Стоматолог-ортодонт (Брекеты, элайнеры и исправление прикуса)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-teeth',
    time: '5 лет + 2 года ординатура',
    budget: 135,
    price: 135000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА им. И.К. Ахунбаева)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ им. Б. Ельцина', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 122,
    name: 'Врач ультразвуковой диагностики (Врач УЗИ)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-wave-square',
    time: '6 лет + 2 года ординатура',
    budget: 130,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГМА им. И.К. Ахунбаева', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет (ОшГУ)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 123,
    name: 'Врач-оториноларинголог (ЛОР)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-ear-listen',
    time: '6 лет + 2 года ординатура',
    budget: 130,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 124,
    name: 'Врач-онколог и химиотерапевт',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-ribbon',
    time: '6 лет + 2 года ординатура',
    budget: 130,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГМА им. И.К. Ахунбаева (Национальный центр онкологии и гематологии)', map: 'https://www.google.com/maps/search/Национальный+центр+онкологии+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ (Ошский межобластной центр онкологии)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 125,
    name: 'Судья и помощник судьи (Судебная система КР)',
    sphere: 'jurisprudence',
    cat: 'Высшее юридическое образование',
    icon: 'fas fa-landmark-dome',
    time: '4 года (Бакалавр) + 2 года (Магистратура)',
    budget: 125,
    price: 70000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская государственная юридическая академия (КГЮА / КГЮУ)', map: 'https://www.google.com/maps/search/КГЮА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Юридический институт КНУ им. Ж. Баласагына', map: 'https://www.google.com/maps/search/Юридический+институт+КНУ+Бишкек' },
      { city: 'г. Ош', univ: 'Юридический факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 126,
    name: 'Юрист в сфере IT и интеллектуальной собственности',
    sphere: 'jurisprudence',
    cat: 'Современная юриспруденция',
    icon: 'fas fa-laptop-code',
    time: '4 года',
    budget: 120,
    price: 75000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Американский Университет в Центральной Азии (АУЦА — Факультет права)', map: 'https://www.google.com/maps/search/АУЦА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызско-Российский Славянский Университет (КРСУ)', map: 'https://www.google.com/maps/search/КРСУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Международный университет «Ала-Тоо»', map: 'https://www.google.com/maps/search/Международный+университет+Ала-Тоо+Бишкек' }
    ]
  },
  {
    id: 127,
    name: 'HR-менеджер и специалист по управлению персоналом',
    sphere: 'economy',
    cat: 'Менеджмент и управление',
    icon: 'fas fa-users-gear',
    time: '4 года',
    budget: 115,
    price: 60000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызский экономический университет (КЭУ им. М. Рыскулбекова)', map: 'https://www.google.com/maps/search/КЭУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Бишкекский государственный университет (БГУ им. К. Карасаева)', map: 'https://www.google.com/maps/search/БГУ+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет (ОшГУ)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 128,
    name: 'Инвестиционный аналитик и специалист по фондовым рынкам',
    sphere: 'economy',
    cat: 'Финансы и инвестиции',
    icon: 'fas fa-arrow-trend-up',
    time: '4 года',
    budget: 125,
    price: 75000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КЭУ им. М. Рыскулбекова', map: 'https://www.google.com/maps/search/КЭУ+Бишкек' },
      { city: 'г. Бишкек', univ: 'Американский Университет в Центральной Азии (АУЦА)', map: 'https://www.google.com/maps/search/АУЦА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Кыргызско-Турецкий университет «Манас»', map: 'https://www.google.com/maps/search/Университет+Манас+Бишкек' }
    ]
  },
  {
    id: 129,
    name: 'Врач-уролог и андролог',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-notes-medical',
    time: '6 лет + 2 года ординатура',
    budget: 130,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА им. И.К. Ахунбаева)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ им. Б. Ельцина', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 130,
    name: 'Врач-рентгенолог (Специалист МРТ, КТ и рентген-диагностики)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-x-ray',
    time: '6 лет + 2 года ординатура',
    budget: 130,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГМА им. И.К. Ахунбаева (Кафедра лучевой диагностики)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 131,
    name: 'Врач-пульмонолог (Лечение легких и дыхательных путей)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-lungs',
    time: '6 лет + 2 года ординатура',
    budget: 130,
    price: 125000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГМА им. И.К. Ахунбаева (Национальный центр кардиологии и терапии)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 132,
    name: 'Врач скорой и неотложной медицинской помощи',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-truck-medical',
    time: '6 лет + 2 года ординатура',
    budget: 125,
    price: 120000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Ошский Государственный Университет (ОшГУ)', map: 'https://www.google.com/maps/search/ОшГУ+Ош' },
      { city: 'г. Джалал-Абад', univ: 'ЖАМУ им. Б. Осмонова', map: 'https://www.google.com/maps/search/ЖАМУ+Джалал-Абад' }
    ]
  },
  {
    id: 133,
    name: 'Врач-психиатр и психотерапевт',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-head-side-virus',
    time: '6 лет + 2 года ординатура',
    budget: 125,
    price: 120000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГМА им. И.К. Ахунбаева (Республиканский центр психиатрии и наркологии)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Бишкек', univ: 'Медицинский факультет КРСУ', map: 'https://www.google.com/maps/search/КРСУ+медфак+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 134,
    name: 'Врач клинической лабораторной диагностики (Врач-лаборант)',
    sphere: 'medicine',
    cat: 'Высшее медицинское образование',
    icon: 'fas fa-vials',
    time: '6 лет + 2 года ординатура',
    budget: 125,
    price: 115000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'Кыргызская Государственная Медицинская Академия (КГМА)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  {
    id: 135,
    name: 'Врач-инфекционист и эпидемиолог',
    sphere: 'medicine',
    cat: 'Медико-профилактическое дело',
    icon: 'fas fa-virus',
    time: '6 лет + 2 года ординатура',
    budget: 120,
    price: 110000,
    type: 'vuz',
    locations: [
      { city: 'г. Бишкек', univ: 'КГМА им. И.К. Ахунбаева (Медико-профилактический факультет)', map: 'https://www.google.com/maps/search/КГМА+Бишкек' },
      { city: 'г. Ош', univ: 'Медицинский факультет ОшГУ', map: 'https://www.google.com/maps/search/ОшГУ+Ош' }
    ]
  },
  
];


/* ========== НОВЫЕ ПРОФЕССИИ (данные о вузах ещё не проверены) ==========
   Когда проверите профессию: добавьте ей budget, price, time и locations,
   перенесите в finalDatabase и удалите отсюда. */
const draftProfessions = [
  {"id": 200, "name": "Тестировщик программ (QA)", "sphere": "it", "about": "Ищет ошибки в приложениях и сайтах до того, как их увидят пользователи", "icon": "fas fa-laptop-code"},
  {"id": 201, "name": "DevOps-инженер", "sphere": "it", "about": "Настраивает серверы и автоматизирует выпуск программ", "icon": "fas fa-laptop-code"},
  {"id": 202, "name": "Системный аналитик", "sphere": "it", "about": "Превращает задачи заказчика в понятные требования для разработчиков", "icon": "fas fa-laptop-code"},
  {"id": 203, "name": "Администратор баз данных", "sphere": "it", "about": "Хранит и защищает данные, следит за скоростью работы баз", "icon": "fas fa-laptop-code"},
  {"id": 204, "name": "Менеджер IT-проектов", "sphere": "it", "about": "Планирует работу команды и следит за сроками", "icon": "fas fa-laptop-code"},
  {"id": 205, "name": "Инженер по робототехнике и мехатронике", "sphere": "tech", "about": "Проектирует и настраивает роботов и автоматические устройства", "icon": "fas fa-gears"},
  {"id": 206, "name": "Биомедицинский инженер", "sphere": "tech", "about": "Разрабатывает и обслуживает медицинскую технику", "icon": "fas fa-gears"},
  {"id": 207, "name": "Инженер связи и телекоммуникаций", "sphere": "tech", "about": "Строит и обслуживает сети связи и интернета", "icon": "fas fa-gears"},
  {"id": 208, "name": "Инженер-теплоэнергетик", "sphere": "tech", "about": "Работает с системами выработки и передачи тепла", "icon": "fas fa-gears"},
  {"id": 209, "name": "Инженер-метролог по стандартизации и качеству", "sphere": "tech", "about": "Проверяет точность приборов и соответствие продукции стандартам", "icon": "fas fa-gears"},
  {"id": 210, "name": "Инженер-геодезист", "sphere": "construction", "about": "Измеряет местность для строительства и составления карт", "icon": "fas fa-ruler-combined"},
  {"id": 211, "name": "Инженер водоснабжения и канализации", "sphere": "construction", "about": "Проектирует системы подачи и отвода воды", "icon": "fas fa-ruler-combined"},
  {"id": 212, "name": "Инженер теплоснабжения и вентиляции", "sphere": "construction", "about": "Проектирует отопление и вентиляцию зданий", "icon": "fas fa-ruler-combined"},
  {"id": 213, "name": "Градостроитель", "sphere": "construction", "about": "Планирует развитие районов и городов", "icon": "fas fa-ruler-combined"},
  {"id": 214, "name": "Инженер-сметчик", "sphere": "construction", "about": "Рассчитывает стоимость строительства", "icon": "fas fa-ruler-combined"},
  {"id": 215, "name": "Пилот гражданской авиации", "sphere": "transport", "about": "Управляет самолётом; к здоровью предъявляются особые требования", "icon": "fas fa-plane-departure"},
  {"id": 216, "name": "Авиадиспетчер", "sphere": "transport", "about": "Руководит движением самолётов; требуются внимательность и английский язык", "icon": "fas fa-plane-departure"},
  {"id": 217, "name": "Авиационный инженер", "sphere": "transport", "about": "Обслуживает самолёты и проверяет их исправность", "icon": "fas fa-plane-departure"},
  {"id": 218, "name": "Инженер автомобильного транспорта", "sphere": "transport", "about": "Организует эксплуатацию и ремонт автотранспорта", "icon": "fas fa-plane-departure"},
  {"id": 219, "name": "Зоотехник", "sphere": "agriculture", "about": "Занимается разведением и кормлением сельскохозяйственных животных", "icon": "fas fa-seedling"},
  {"id": 220, "name": "Агроинженер", "sphere": "agriculture", "about": "Работает с сельскохозяйственной техникой и оборудованием", "icon": "fas fa-seedling"},
  {"id": 221, "name": "Специалист лесного хозяйства", "sphere": "agriculture", "about": "Охраняет и восстанавливает леса", "icon": "fas fa-seedling"},
  {"id": 222, "name": "Землеустроитель", "sphere": "agriculture", "about": "Планирует использование земель и оформляет их границы", "icon": "fas fa-seedling"},
  {"id": 223, "name": "Садовод и виноградарь", "sphere": "agriculture", "about": "Выращивает плодовые культуры и виноград", "icon": "fas fa-seedling"},
  {"id": 224, "name": "Биолог", "sphere": "science", "about": "Изучает живые организмы в лаборатории и в природе", "icon": "fas fa-microscope"},
  {"id": 225, "name": "Биотехнолог", "sphere": "science", "about": "Использует живые клетки и микроорганизмы для создания продуктов", "icon": "fas fa-microscope"},
  {"id": 226, "name": "Математик", "sphere": "science", "about": "Решает задачи с помощью математических моделей", "icon": "fas fa-microscope"},
  {"id": 227, "name": "Геолог", "sphere": "science", "about": "Изучает горные породы и ищет полезные ископаемые", "icon": "fas fa-microscope"},
  {"id": 228, "name": "Метеоролог", "sphere": "science", "about": "Наблюдает за погодой и составляет прогнозы", "icon": "fas fa-microscope"},
  {"id": 229, "name": "Географ и специалист по геоинформационным системам", "sphere": "science", "about": "Изучает территории и работает с цифровыми картами", "icon": "fas fa-microscope"},
  {"id": 230, "name": "Социолог", "sphere": "humanities", "about": "Изучает общество с помощью опросов и исследований", "icon": "fas fa-book-open"},
  {"id": 231, "name": "Историк", "sphere": "humanities", "about": "Исследует прошлое по документам и находкам", "icon": "fas fa-book-open"},
  {"id": 232, "name": "Филолог кыргызского языка и литературы", "sphere": "humanities", "about": "Изучает язык и тексты, работает редактором или исследователем", "icon": "fas fa-book-open"},
  {"id": 233, "name": "Специалист по международным отношениям", "sphere": "humanities", "about": "Изучает отношения между странами и международные организации", "icon": "fas fa-book-open"},
  {"id": 234, "name": "Социальный работник", "sphere": "humanities", "about": "Помогает людям и семьям получить поддержку", "icon": "fas fa-book-open"},
  {"id": 235, "name": "Библиотекарь и архивист", "sphere": "humanities", "about": "Сохраняет книги и документы, помогает находить информацию", "icon": "fas fa-book-open"},
  {"id": 236, "name": "Учитель английского языка", "sphere": "pedagogy", "about": "Преподаёт английский язык в школе", "icon": "fas fa-chalkboard-user"},
  {"id": 237, "name": "Учитель химии и биологии", "sphere": "pedagogy", "about": "Преподаёт естественные науки и проводит опыты", "icon": "fas fa-chalkboard-user"},
  {"id": 238, "name": "Учитель кыргызского языка и литературы", "sphere": "pedagogy", "about": "Преподаёт родной язык и литературу", "icon": "fas fa-chalkboard-user"},
  {"id": 239, "name": "Учитель географии", "sphere": "pedagogy", "about": "Преподаёт географию и проводит полевые занятия", "icon": "fas fa-chalkboard-user"},
  {"id": 240, "name": "Логопед", "sphere": "pedagogy", "about": "Помогает детям и взрослым с нарушениями речи", "icon": "fas fa-chalkboard-user"},
  {"id": 241, "name": "Музыкант и преподаватель музыки", "sphere": "art", "about": "Исполняет музыку или учит играть и петь", "icon": "fas fa-palette"},
  {"id": 242, "name": "Актёр театра и кино", "sphere": "art", "about": "Играет роли на сцене и в фильмах", "icon": "fas fa-palette"},
  {"id": 243, "name": "Режиссёр кино и телевидения", "sphere": "art", "about": "Придумывает постановку и руководит съёмкой", "icon": "fas fa-palette"},
  {"id": 244, "name": "Хореограф", "sphere": "art", "about": "Ставит танцы и обучает танцоров", "icon": "fas fa-palette"},
  {"id": 245, "name": "Художник и скульптор", "sphere": "art", "about": "Создаёт картины, скульптуры и оформление", "icon": "fas fa-palette"},
  {"id": 246, "name": "Специалист по статистике и анализу данных в экономике", "sphere": "economy", "about": "Собирает цифры и объясняет, что они означают для бизнеса и государства", "icon": "fas fa-chart-line"},
  {"id": 247, "name": "Специалист по страхованию", "sphere": "economy", "about": "Оценивает риски и сопровождает страховые договоры", "icon": "fas fa-chart-line"},
  {"id": 248, "name": "Специалист по предпринимательству", "sphere": "economy", "about": "Учится запускать и развивать своё дело", "icon": "fas fa-chart-line"},
  {"id": 249, "name": "Специалист по оценке имущества", "sphere": "economy", "about": "Определяет стоимость жилья, техники и бизнеса", "icon": "fas fa-chart-line"},
  {"id": 300, "name": "Каменщик", "sphere": "construction", "about": "Возводит стены из кирпича и блоков", "icon": "fas fa-trowel-bricks", "type": "vocational_school"},
  {"id": 301, "name": "Бетонщик-арматурщик", "sphere": "construction", "about": "Собирает каркасы и заливает бетонные конструкции", "icon": "fas fa-trowel-bricks", "type": "vocational_school"},
  {"id": 302, "name": "Кровельщик", "sphere": "construction", "about": "Устраивает и ремонтирует крыши", "icon": "fas fa-hammer", "type": "vocational_school"},
  {"id": 303, "name": "Монтажник окон, дверей и фасадов", "sphere": "construction", "about": "Устанавливает окна, двери и наружную отделку зданий", "icon": "fas fa-hammer", "type": "vocational_school"},
  {"id": 304, "name": "Машинист крана", "sphere": "construction", "about": "Поднимает и перемещает грузы на стройке", "icon": "fas fa-gears", "type": "vocational_school"},
  {"id": 305, "name": "Водитель грузового транспорта", "sphere": "transport", "about": "Перевозит грузы; нужны водительские права подходящей категории", "icon": "fas fa-truck-fast", "type": "vocational_school"},
  {"id": 306, "name": "Водитель автобуса", "sphere": "transport", "about": "Перевозит пассажиров; нужны водительские права подходящей категории", "icon": "fas fa-truck-fast", "type": "vocational_school"},
  {"id": 307, "name": "Бортпроводник", "sphere": "transport", "about": "Отвечает за безопасность и обслуживание пассажиров в самолёте", "icon": "fas fa-plane-departure", "type": "college"},
  {"id": 308, "name": "Диспетчер перевозок и склада", "sphere": "transport", "about": "Планирует маршруты и следит за движением грузов", "icon": "fas fa-truck-fast", "type": "college"},
  {"id": 309, "name": "Автоэлектрик", "sphere": "tech", "about": "Ищет и устраняет неисправности электрики автомобиля", "icon": "fas fa-screwdriver-wrench", "type": "vocational_school"},
  {"id": 310, "name": "Слесарь по ремонту промышленного оборудования", "sphere": "tech", "about": "Обслуживает и ремонтирует станки и механизмы", "icon": "fas fa-screwdriver-wrench", "type": "vocational_school"},
  {"id": 311, "name": "Оператор персонального компьютера", "sphere": "it", "about": "Набирает и оформляет документы, работает с таблицами", "icon": "fas fa-laptop-code", "type": "vocational_school"},
  {"id": 312, "name": "Веб-дизайнер", "sphere": "it", "about": "Создаёт внешний вид сайтов", "icon": "fas fa-laptop-code", "type": "college"},
  {"id": 313, "name": "Специалист по 1С", "sphere": "it", "about": "Настраивает программы учёта для организаций", "icon": "fas fa-laptop-code", "type": "college"},
  {"id": 314, "name": "Техник технической поддержки", "sphere": "it", "about": "Помогает пользователям решать проблемы с компьютерами и программами", "icon": "fas fa-laptop-code", "type": "college"},
  {"id": 315, "name": "Продавец-консультант", "sphere": "services", "about": "Помогает покупателям выбрать товар и оформляет продажу", "icon": "fas fa-concierge-bell", "type": "vocational_school"},
  {"id": 316, "name": "Бариста и бармен", "sphere": "services", "about": "Готовит напитки и обслуживает гостей", "icon": "fas fa-concierge-bell", "type": "vocational_school"},
  {"id": 317, "name": "Официант", "sphere": "services", "about": "Принимает заказы и обслуживает гостей", "icon": "fas fa-concierge-bell", "type": "vocational_school"},
  {"id": 318, "name": "Администратор гостиницы", "sphere": "services", "about": "Встречает гостей и оформляет заселение", "icon": "fas fa-concierge-bell", "type": "college"},
  {"id": 319, "name": "Мастер маникюра и педикюра", "sphere": "services", "about": "Ухаживает за ногтями и соблюдает правила гигиены", "icon": "fas fa-scissors", "type": "vocational_school"},
  {"id": 320, "name": "Косметик-эстетист", "sphere": "services", "about": "Проводит косметические процедуры по уходу за кожей", "icon": "fas fa-scissors", "type": "vocational_school"},
  {"id": 321, "name": "Гид-экскурсовод", "sphere": "services", "about": "Проводит экскурсии и рассказывает о местах", "icon": "fas fa-concierge-bell", "type": "college"},
  {"id": 322, "name": "Организатор мероприятий", "sphere": "services", "about": "Планирует праздники, конференции и другие события", "icon": "fas fa-concierge-bell", "type": "college"},
  {"id": 323, "name": "Пожарный-спасатель", "sphere": "services", "about": "Тушит пожары и помогает людям в чрезвычайных ситуациях", "icon": "fas fa-shield-halved", "type": "college"},
  {"id": 324, "name": "Тракторист-машинист сельхозтехники", "sphere": "agriculture", "about": "Управляет техникой в поле и следит за её состоянием", "icon": "fas fa-seedling", "type": "vocational_school"},
  {"id": 325, "name": "Ветеринарный фельдшер", "sphere": "agriculture", "about": "Помогает ветеринарному врачу ухаживать за животными", "icon": "fas fa-seedling", "type": "college"},
  {"id": 326, "name": "Пчеловод", "sphere": "agriculture", "about": "Ухаживает за пчёлами и получает мёд", "icon": "fas fa-seedling", "type": "vocational_school"},
  {"id": 327, "name": "Оператор пищевого производства", "sphere": "production", "about": "Управляет оборудованием для изготовления продуктов", "icon": "fas fa-gears", "type": "vocational_school"},
  {"id": 328, "name": "Обувщик", "sphere": "production", "about": "Изготавливает и ремонтирует обувь", "icon": "fas fa-gears", "type": "vocational_school"},
  {"id": 329, "name": "Ювелир", "sphere": "art", "about": "Изготавливает и ремонтирует украшения", "icon": "fas fa-palette", "type": "vocational_school"},
  {"id": 330, "name": "Фотограф", "sphere": "art", "about": "Снимает людей и события, обрабатывает снимки", "icon": "fas fa-palette", "type": "college"},
  {"id": 331, "name": "Экономист", "sphere": "economy", "about": "Анализирует расходы и доходы, помогает планировать", "icon": "fas fa-chart-line", "type": "vuz"},
  {"id": 332, "name": "Менеджер по продажам", "sphere": "economy", "about": "Находит клиентов и ведёт сделки", "icon": "fas fa-chart-line", "type": "college"},
  {"id": 333, "name": "Специалист по интернет-торговле и маркетплейсам", "sphere": "economy", "about": "Размещает товары в интернете и следит за заказами", "icon": "fas fa-chart-line", "type": "college"},
  {"id": 334, "name": "Клинический психолог", "sphere": "medicine", "about": "Изучает психическое состояние людей и участвует в помощи пациентам", "icon": "fas fa-user-doctor", "type": "vuz"},
  {"id": 335, "name": "Врач физической и реабилитационной медицины", "sphere": "medicine", "about": "Помогает пациентам восстановиться после болезней и травм", "icon": "fas fa-user-doctor", "type": "vuz"},
  {"id": 336, "name": "Медицинский лабораторный техник", "sphere": "medicine", "about": "Готовит и выполняет лабораторные исследования", "icon": "fas fa-vials", "type": "college"},
  {"id": 337, "name": "Оптик-оптометрист", "sphere": "medicine", "about": "Проверяет параметры зрения и помогает подобрать очки", "icon": "fas fa-eye", "type": "college"},
  {"id": 338, "name": "Педагог-психолог", "sphere": "pedagogy", "about": "Помогает ученикам в учёбе и общении", "icon": "fas fa-chalkboard-user", "type": "vuz"}
];

draftProfessions.forEach(function(p) {
    finalDatabase.push(Object.assign({ draft: true, type: 'vuz', cat: p.about, budget: 0, locations: [] }, p));
});

/* ========== ВОСТРЕБОВАННЫЕ ==========
   Группы профессий из обзора рынка труда по данным Минтруда КР (economist.kg, 29.07.2026).
   Это не рейтинг и не гарантия работы. Обновляйте список по свежим данным. */
var HOT_IDS = new Set([4, 5, 6, 7, 8, 9, 12, 13, 15, 18, 19, 21, 25, 26, 36, 41, 44, 46, 47, 48, 49, 50, 51, 52, 54, 55, 56, 57, 58, 60, 68, 69, 70, 71, 74, 75, 76, 77, 81, 82, 83, 86, 87, 88, 89, 90, 101, 102, 103, 113, 114, 121, 122, 123, 124, 129, 130, 131, 132, 133, 134, 135, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 214, 217, 218, 220, 236, 237, 238, 239, 300, 301, 302, 303, 304, 305, 306, 308, 312, 313, 314, 315, 331, 334, 335, 338]);
window.onlyHot = false;
window.toggleHotFilter = function(button) {
    window.onlyHot = !window.onlyHot;
    button.classList.toggle('active', window.onlyHot);
    button.setAttribute('aria-pressed', window.onlyHot);
    window.renderList();
};

/* ========== ФИЛЬТР ПО ГОРОДУ ========== */
window.currentCity = '';
function cityName(city) { return city === 'г. Кара-Кол' ? 'г. Каракол' : city; }
function setupCityFilter() {
    var select = document.getElementById('cityFilter');
    if (!select) return;
    var cities = [];
    finalDatabase.forEach(function(item) {
        item.locations.forEach(function(l) {
            if (cities.indexOf(cityName(l.city)) === -1) cities.push(cityName(l.city));
        });
    });
    cities.sort(function(a, b) { return a.localeCompare(b, 'ru'); });
    cities.forEach(function(c) { select.add(new Option(c, c)); });
    window.currentCity = select.value;
    select.addEventListener('change', function() {
        window.currentCity = select.value;
        window.renderList();
    });
}

function hotLabel(item) {
    return HOT_IDS.has(item.id) ? '<p class="hot-label">🔥 Есть спрос на рынке труда</p>' : '';
}

/* ========== ИЗБРАННОЕ (хранится только в браузере пользователя) ========== */
var favorites = [];
try { favorites = JSON.parse(localStorage.getItem('sapatFavorites')) || []; } catch (e) {}
if (!Array.isArray(favorites)) favorites = [];
window.onlyFavorites = false;

window.toggleFavorite = function(id) {
    var index = favorites.indexOf(id);
    if (index === -1) favorites.push(id); else favorites.splice(index, 1);
    try { localStorage.setItem('sapatFavorites', JSON.stringify(favorites)); } catch (e) {}
    if (window.onlyFavorites) { window.renderList(); return; }
    var on = index === -1;
    document.querySelectorAll('[data-fav="' + id + '"]').forEach(function(button) {
        button.classList.toggle('on', on);
        button.setAttribute('aria-pressed', on);
        button.textContent = on ? '♥' : '♡';
    });
    updateFavoriteCount();
};

function updateFavoriteCount() {
    var button = document.querySelector('.fav-filter');
    if (button) button.textContent = '❤️ Избранное (' + favorites.length + ')';
}

window.toggleFavoritesFilter = function(button) {
    window.onlyFavorites = !window.onlyFavorites;
    button.classList.toggle('active', window.onlyFavorites);
    button.setAttribute('aria-pressed', window.onlyFavorites);
    window.renderList();
};

/* --- ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ --- */
window.currentType = 'all';
window.currentSphere = 'all';
window.currentQuery = '';

function normalizeText(value) {
    return (value || '').toString().toLowerCase().trim();
}

window.setupRevealAnimations = function() {
    var targets = document.querySelectorAll('.info-card, .prof-card, .section-title, .answer-box, .search-container-box, .filter-section, .site-footer, .feature-card');
    targets.forEach(function(el) {
        el.classList.add('reveal-on-scroll');
    });

    if (!('IntersectionObserver' in window)) {
        targets.forEach(function(el) {
            el.classList.add('is-visible');
        });
        return;
    }

    var observer = new IntersectionObserver(function(entries, obs) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    targets.forEach(function(el) {
        observer.observe(el);
    });
};

/* --- ОФИЦИАЛЬНЫЕ МИНИМАЛЬНЫЕ ПОРОГИ ОРТ (приём 2026, основной тест) ---
   Обновляйте эту таблицу каждый год. Берётся порог для КОНТРАКТА (самый низкий).
   Колледжи: порог действует при поступлении после 11 класса. */
var ORT_FLOORS = {
    vuz:     { general: 110, medicine: 110, pedagogy: 115, agriculture: 100 },
    college: { general: 90,  medicine: 90,  pedagogy: 90,  agriculture: 80 }
};
var ORT_MAX = 245;

/* Балл для карточки и калькулятора: не может быть ниже официального порога */
function getMinScore(item) {
    var floors = ORT_FLOORS[item.type];
    if (!floors) return 0;
    return Math.max(item.budget, floors[item.sphere] || floors.general);
}

function showResultsCount(container, count) {
    var el = document.getElementById('resultsCount');
    if (!el) {
        el = document.createElement('p');
        el.id = 'resultsCount';
        el.className = 'results-count';
        el.setAttribute('aria-live', 'polite');
        container.parentNode.insertBefore(el, container);
    }
    el.textContent = 'Найдено направлений: ' + count;
}

/* --- УНИВЕРСАЛЬНЫЙ РЕНДЕР СПИСКА --- */
window.renderList = function() {
    var searchContainer = document.getElementById('schoolsContainer');
    var catalogContainer = document.getElementById('all-list');
    var targetContainer = catalogContainer || searchContainer;

    if (!targetContainer) return;

    var scoreInput = document.getElementById('userScore');
    var score = scoreInput ? parseInt(scoreInput.value) : NaN;
    var queryInput = document.getElementById('professionQuery');
    var query = queryInput ? normalizeText(queryInput.value) : normalizeText(window.currentQuery);

    var isSearchPage = !!searchContainer;

    var filtered = finalDatabase.filter(function(item) {
        var matchType = (window.currentType === 'all' || item.type === window.currentType);
        var matchSphere = (window.currentSphere === 'all' || item.sphere === window.currentSphere);
        var places = (item.locations || []).map(function(l) { return l.univ + ' ' + l.city; });
        var searchableText = normalizeText([item.name, window.tr ? window.tr(item.name) : '', item.cat, item.sphere].concat(places).join(' '));
        var matchQuery = !query || searchableText.indexOf(query) !== -1;

        /* Непроверенные профессии не участвуют в калькуляторе */
        if (isSearchPage && item.draft) return false;
        if (window.onlyHot && !HOT_IDS.has(item.id)) return false;
        if (window.currentCity && !item.locations.some(function(l) { return cityName(l.city) === window.currentCity; })) return false;
        if (window.onlyFavorites && favorites.indexOf(item.id) === -1) return false;

        if (isSearchPage && !isNaN(score) && score > 0) {
            return matchType && matchSphere && matchQuery && score >= getMinScore(item);
        }

        return matchType && matchSphere && matchQuery;
    });

    filtered.sort((a, b) => (!!a.draft - !!b.draft) || getMinScore(b) - getMinScore(a));
    showResultsCount(targetContainer, filtered.length);

    /* Открыта ссылка на одну профессию: ?p=номер */
    if (window.singleId) filtered = finalDatabase.filter(function(item) { return item.id === window.singleId; });

    /* Показываем по 20 карточек. При смене фильтров начинаем сначала */
    var filterKey = [window.currentType, window.currentSphere, query, score, window.currentCity, window.onlyHot, window.onlyFavorites, window.singleId].join('|');
    if (filterKey !== window.lastFilterKey) { window.lastFilterKey = filterKey; window.visibleLimit = PAGE_SIZE; }

    targetContainer.innerHTML = filtered.length
        ? filtered.slice(0, window.visibleLimit).map(createCard).join('')
        : '<p style="grid-column: 1/-1; text-align: center; padding: 50px;">Ничего не найдено. Попробуйте изменить фильтры.</p>';

    showMoreButton(targetContainer, filtered.length);
    window.setupRevealAnimations();
};

var PAGE_SIZE = 20;

function showMoreButton(container, total) {
    var box = document.getElementById('moreBox');
    if (!box) {
        box = document.createElement('div');
        box.id = 'moreBox';
        container.parentNode.insertBefore(box, container.nextSibling);
    }
    box.innerHTML = '';
    var button = document.createElement('button');
    button.type = 'button';
    if (window.singleId) {
        button.textContent = 'Показать все профессии';
        button.onclick = function() {
            window.singleId = 0;
            history.replaceState(null, '', location.pathname);
            window.renderList();
        };
    } else if (total > window.visibleLimit) {
        button.textContent = 'Показать ещё (осталось ' + (total - window.visibleLimit) + ')';
        button.onclick = function() {
            window.visibleLimit += PAGE_SIZE;
            window.renderList();
        };
    } else return;
    box.appendChild(button);
}

/* ========== ПОДЕЛИТЬСЯ ПРОФЕССИЕЙ ========== */
window.shareProfession = function(id) {
    var item = finalDatabase.find(function(p) { return p.id === id; });
    var url = new URL('professions.html?p=' + id, location.href).href;
    var copy = function() {
        var manual = function() { window.prompt('Скопируй ссылку:', url); };
        if (!navigator.clipboard) return manual();
        navigator.clipboard.writeText(url).then(function() { alert('Ссылка скопирована'); }, manual);
    };
    if (!navigator.share) return copy();
    navigator.share({ title: window.tr ? window.tr(item.name) : item.name, text: window.tr ? window.tr(item.name) : item.name, url: url })
        .catch(function(error) { if (error.name !== 'AbortError') copy(); });
};

function shareButton(item) {
    return '<button type="button" class="share-btn" onclick="event.stopPropagation(); shareProfession(' + item.id + ')">📤 Поделиться</button>';
}

/* ========== КНОПКА «НАВЕРХ» ========== */
function setupTopButton() {
    var button = document.createElement('button');
    button.id = 'toTop';
    button.type = 'button';
    button.textContent = '↑';
    button.setAttribute('aria-label', 'Наверх');
    button.hidden = true;
    button.onclick = function() { window.scrollTo({ top: 0, behavior: 'smooth' }); };
    document.body.appendChild(button);
    window.addEventListener('scroll', function() { button.hidden = window.scrollY < 700; }, { passive: true });
}

/* --- ФИЛЬТРЫ И КНОПКИ --- */
window.filterCatalog = function(type, event) {
    window.currentType = type;
    var parent = event.currentTarget.parentElement;
    parent.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');
    window.renderList();
};

window.filterByCategory = function(sphere, event) {
    window.currentSphere = sphere;
    var parent = event.currentTarget.parentElement;
    parent.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');
    window.renderList();
};

window.setProfessionQuery = function(value) {
    window.currentQuery = normalizeText(value);
    window.renderList();
};

window.filterSchools = function() {
    var input = document.getElementById('userScore');
    if (input && (input.value === '' || (Number(input.value) >= 0 && Number(input.value) <= ORT_MAX))) saveScore(input.value);
    if (input && input.value !== '') {
        var value = Number(input.value);
        if (value < 0 || value > ORT_MAX) {
            alert('Введите балл от 0 до ' + ORT_MAX);
            return;
        }
    }
    var title = document.getElementById('resultsTitle');
    if (title) title.style.display = 'block';
    window.renderList();
    if (title) title.scrollIntoView({ behavior: 'smooth' });
};

window.setSearchType = function(type, element) {
    window.currentType = type;
    element.parentElement.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
};

window.setSearchSphere = function(sphere, element) {
    window.currentSphere = sphere;
    element.parentElement.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
    
    if (document.getElementById('all-list') || (document.getElementById('userScore') && document.getElementById('userScore').value !== '')) {
        window.renderList();
    }
};

/* --- ЗАПУСК ПРИ ЗАГРУЗКЕ --- */
document.addEventListener('DOMContentLoaded', function() {
    setupCityFilter();
    setupTopButton();
    if (document.getElementById('all-list')) window.singleId = Number(new URLSearchParams(location.search).get('p')) || 0;
    updateFavoriteCount();
    ['myScore', 'userScore'].forEach(function(id) {
        var field = document.getElementById(id);
        if (field) field.value = myScore;
    });
    var scoreInput = document.getElementById('userScore');
    if (scoreInput) {
        scoreInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') window.filterSchools();
        });
    }

    /* Переход с главной: professions.html?sphere=it */
    var sphere = new URLSearchParams(window.location.search).get('sphere');
    if (sphere && document.getElementById('all-list')) {
        var button = document.querySelector('[onclick*="filterByCategory(\'' + CSS.escape(sphere) + '\'"]');
        if (button) {
            window.currentSphere = sphere;
            button.parentElement.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('active'); });
            button.classList.add('active');
        }
    }

    if (document.getElementById('all-list')) {
        window.renderList();
    }
    window.setupRevealAnimations();
});

/* ========================================================
   МОДАЛЬНОЕ ОКНО И КАРТОЧКИ (В САМОМ КОНЦЕ ФАЙЛА)
   ======================================================== */

/* 1. Открытие модального окна со всеми городами и вузами по клику */
function openProfessionModal(itemId) {
    const item = finalDatabase.find(p => p.id === itemId);
    if (!item) return;

    if (!item.locations || item.locations.length === 0) {
        return;
    }

    const places = item.locations.filter(l => !window.currentCity || cityName(l.city) === window.currentCity);
    let listHtml = places.map(loc => `
        <div style="padding: 12px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: center;">
            <div>
                <strong style="color: #2c3e50;">📍 ${loc.city}</strong><br>
                <span style="color: #555; font-size: 14px;">🏛️ ${loc.univ}</span>
            </div>
            <a href="${loc.map}" target="_blank" style="padding: 7px 14px; background: #1abc9c; color: #fff; text-decoration: none; border-radius: 6px; font-size: 13px; font-weight: bold; white-space: nowrap;">
                Карта
            </a>
        </div>
    `).join('');

    let modalHtml = `
        <div id="profModal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center; z-index: 9999; animation: fadeIn 0.2s;">
            <div style="background: #fff; width: 90%; max-width: 520px; padding: 24px; border-radius: 12px; max-height: 80vh; overflow-y: auto; position: relative; box-shadow: 0 10px 25px rgba(0,0,0,0.2);">
                <button onclick="document.getElementById('profModal').remove()" style="position: absolute; right: 15px; top: 15px; border: none; background: #eee; width: 30px; height: 30px; border-radius: 50%; font-size: 18px; cursor: pointer; color: #333;">&times;</button>
                <h3 style="margin-top: 0; color: #2c3e50; padding-right: 30px;">🎓 ${item.name}</h3>
                <p style="color: #7f8c8d; font-size: 14px; margin-bottom: 15px;">${window.currentCity ? 'Заведения в выбранном городе' : 'Доступно в учебных заведениях Кыргызстана'} (${places.length}):</p>
                ${item.type === 'college' ? '<p style="background: #e8f8f5; color: #2c3e50; padding: 10px 12px; border-radius: 8px; font-size: 14px; margin-bottom: 15px;"><strong>После 11 класса:</strong> для поступления в колледж нужен ОРТ. Балл по основному тесту: от ' + getMinScore(item) + '.<br><strong>После 9 класса:</strong> в колледж можно поступить без ОРТ, по свидетельству об основном общем образовании. Есть ли приём после 9 класса на нужную специальность, уточняйте в колледже.</p>' : ''}
                <div style="border: 1px solid #eee; border-radius: 8px; overflow: hidden;">${listHtml}</div>
            </div>
        </div>
    `;

    const oldModal = document.getElementById('profModal');
    if (oldModal) oldModal.remove();

    document.body.insertAdjacentHTML('beforeend', modalHtml);

    /* Закрытие по клику на тёмный фон */
    const modal = document.getElementById('profModal');
    modal.addEventListener('click', function(e) {
        if (e.target === modal) modal.remove();
    });
}

/* Закрытие по клавише Esc */
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('profModal');
    if (e.key === 'Escape' && modal) modal.remove();
});

function placesText(item) {
    if (!item.locations || !item.locations.length) return 'Доступно в КР';
    var cities = new Set(item.locations.map(function(l) { return l.city; }));
    return 'Заведений: ' + item.locations.length + ' · городов: ' + cities.size;
}

/* 2. Генерация карточки профессии */
function favoriteButton(item) {
    var on = favorites.indexOf(item.id) !== -1;
    return '<button type="button" class="fav-btn' + (on ? ' on' : '') + '" aria-pressed="' + on + '" aria-label="Добавить в избранное" data-fav="' + item.id + '" onclick="event.stopPropagation(); toggleFavorite(' + item.id + ')">' + (on ? '♥' : '♡') + '</button>';
}

/* ========== МОЙ БАЛЛ ========== */
var myScore = '';
try { myScore = localStorage.getItem('sapatScore') || ''; } catch (e) {}

function saveScore(value) {
    var number = Number(value);
    myScore = value !== '' && number >= 0 && number <= ORT_MAX ? String(number) : '';
    try { localStorage.setItem('sapatScore', myScore); } catch (e) {}
}

window.setMyScore = function(value) {
    saveScore(value);
    window.renderList();
};

function scoreStatus(item) {
    if (myScore === '') return '';
    var min = getMinScore(item);
    var note = item.type === 'college' ? ' (после 11 кл.)' : '';
    if (!min) return '<p class="score-status ok">✅ ОРТ не нужен</p>';
    if (Number(myScore) >= min) return '<p class="score-status ok">✅ Твой балл не ниже минимума' + note + '</p>';
    return '<p class="score-status no">До минимума не хватает: ' + (min - Number(myScore)) + note + '</p>';
}

/* ========== СРАВНЕНИЕ ПРОФЕССИЙ (до 3) ========== */
var compareIds = [];

function compareButton(item) {
    var on = compareIds.indexOf(item.id) !== -1;
    return '<button type="button" class="compare-btn' + (on ? ' on' : '') + '" data-compare="' + item.id + '" aria-pressed="' + on + '" onclick="event.stopPropagation(); toggleCompare(' + item.id + ')">' + (on ? '✓ В сравнении' : '⚖️ Сравнить') + '</button>';
}

window.toggleCompare = function(id) {
    var index = compareIds.indexOf(id);
    if (index !== -1) compareIds.splice(index, 1);
    else if (compareIds.length < 3) compareIds.push(id);
    else { alert('Можно сравнить не больше 3 профессий. Убери одну из выбранных.'); return; }
    updateCompare();
};

window.clearCompare = function() {
    compareIds = [];
    updateCompare();
};

function updateCompare() {
    document.querySelectorAll('[data-compare]').forEach(function(button) {
        var on = compareIds.indexOf(Number(button.dataset.compare)) !== -1;
        button.classList.toggle('on', on);
        button.setAttribute('aria-pressed', on);
        button.textContent = on ? '✓ В сравнении' : '⚖️ Сравнить';
    });
    var bar = document.getElementById('compareBar');
    if (!bar) {
        bar = document.createElement('div');
        bar.id = 'compareBar';
        document.body.appendChild(bar);
    }
    bar.hidden = !compareIds.length;
    document.body.classList.toggle('comparing', compareIds.length > 0);
    bar.innerHTML = '<button type="button" class="compare-open" onclick="openCompare()"' + (compareIds.length < 2 ? ' disabled' : '') + '>' +
        (compareIds.length < 2 ? 'Выбери ещё одну профессию' : 'Сравнить: ' + compareIds.length) + '</button>' +
        '<button type="button" class="compare-clear" onclick="clearCompare()">Очистить</button>';
}

function priceLabel(item) {
    if (item.type === 'vocational_school') return 'Бесплатно / Лицей';
    return item.price === 0 ? 'Бесплатно (Госзаказ)' : '~ ' + item.price.toLocaleString() + ' сом/год';
}

window.openCompare = function() {
    var items = compareIds.map(function(id) { return finalDatabase.find(function(p) { return p.id === id; }); });
    var rows = [
        ['Тип', function(i) { return { vuz: 'ВУЗ', college: 'Колледж', vocational_school: 'Проф. лицей' }[i.type]; }],
        ['Срок', function(i) { return i.time; }],
        ['Мин. балл ОРТ', function(i) { return (getMinScore(i) || 'Без ОРТ') + (i.type === 'college' ? ' (после 11 кл.; после 9 кл. без ОРТ)' : ''); }],
        ['Стоимость', priceLabel],
        ['Города', function(i) { return Array.from(new Set(i.locations.map(function(l) { return cityName(l.city).replace('г. ', ''); }))).join(', '); }]
    ];
    if (myScore !== '') rows.push(['Твой балл: ' + myScore, scoreStatus]);
    var head = '<tr>' + items.map(function(i) { return '<th>' + i.name + '</th>'; }).join('') + '</tr>';
    var body = rows.map(function(row) {
        return '<tr class="compare-label"><td colspan="' + items.length + '">' + row[0] + '</td></tr><tr>' +
            items.map(function(i) { return '<td>' + row[1](i) + '</td>'; }).join('') + '</tr>';
    }).join('');
    document.body.insertAdjacentHTML('beforeend', '<div id="compareModal" role="dialog" aria-modal="true" aria-label="Сравнение профессий"><div class="compare-box">' +
        '<button type="button" class="compare-close" aria-label="Закрыть" onclick="closeCompare()">&times;</button><h3>Сравнение профессий</h3>' +
        '<table>' + head + body + '</table><p class="compare-note">Данные ориентировочные. Уточняйте их в приёмной комиссии.</p></div></div>');
};

window.closeCompare = function() {
    var modal = document.getElementById('compareModal');
    if (modal) modal.remove();
};
document.addEventListener('keydown', function(e) { if (e.key === 'Escape') window.closeCompare(); });

/* Значок профессии и сердечко справа */
function cardTools(item) {
    return '<span class="card-tools"><i class="' + item.icon + (item.icon.indexOf('fas ') === 0 ? '' : ' fas') + '" aria-hidden="true"></i>' + favoriteButton(item) + '</span>';
}

/* Полезные предметы и кнопка «Нашёл ошибку?» (из settings.js) */
function extras(item) {
    if (!window.subjectsHtml) return '';
    return window.subjectsHtml(item) + '<button type="button" class="report-link" onclick="event.stopPropagation(); openReport(' + item.id + ')">⚠️ <span>Нашёл ошибку?</span></button>';
}

function createDraftCard(item) {
    return '<div class="feature-card">' +
        '<div class="card-header"><span class="badge draft">' + { vuz: 'ВУЗ', college: 'Колледж', vocational_school: 'Проф. обучение' }[item.type] + ' · проверяется</span>' + cardTools(item) + '</div>' +
        '<div class="card-body"><h3>' + item.name + '</h3>' +
        '<p class="univ-name">' + item.about + '.</p>' + hotLabel(item) + extras(item) +
        '<p class="draft-note">Где учиться, стоимость и балл в этом каталоге пока не проверены.</p>' + shareButton(item) + '</div>' +
    '</div>';
}

function createCard(item) {
    if (item.draft) return createDraftCard(item);
    const specialClass = item.special ? 'special' : '';
    let typeLabel = '';

    if (item.type === 'vuz') {
        typeLabel = 'ВУЗ';
    } else if (item.type === 'college') {
        typeLabel = 'Колледж';
    } else if (item.type === 'vocational_school') {
        typeLabel = 'ПРОФ.ЛИЦЕЙ';
    } else {
        typeLabel = 'Заведение'; 
    }

    const priceText = item.type === 'vocational_school' 
        ? 'Бесплатно / Лицей' 
        : (item.price === 0 
            ? 'Бесплатно (Госзаказ)' 
            : '~ ' + item.price.toLocaleString() + ' сом/год');
    
    return '<div class="feature-card ' + specialClass + '" onclick="openProfessionModal(' + item.id + ')" style="cursor: pointer;">' +
        '<div class="card-header">' +
            '<span class="badge ' + item.type + '">' + typeLabel + '</span>' +
            cardTools(item) +
        '</div>' +
        '<div class="card-body">' +
            '<h3>' + item.name + '</h3>' +
            '<p class="univ-name">' + placesText(item) + '</p>' + hotLabel(item) + scoreStatus(item) + extras(item) +
            '<div class="stats">' +
                '<div class="stat-item"><span>Срок обучения:</span><strong>' + item.time + '</strong></div>' +
                '<div class="stat-item"><span>' + (item.type === 'college' ? 'После 11 кл. (ОРТ):' : 'Мин. балл ОРТ:') + '</span><strong>' + (getMinScore(item) ? (item.type === 'college' ? 'от ' : '') + getMinScore(item) : 'Без ОРТ') + '</strong></div>' +
                (item.type === 'college' ? '<div class="stat-item"><span>После 9 кл.:</span><strong>Без ОРТ</strong></div>' : '') +
            '</div>' +
            '<button class="map-btn" onclick="event.stopPropagation(); openProfessionModal(' + item.id + ')">' +
                '<i class="fas fa-map-marker-alt"></i> Выбрать город и ВУЗ' +
            '</button>' + compareButton(item) + shareButton(item) +
        '</div>' +
        '<div class="card-footer">' +
            '<p class="price">' + priceText + '</p>' +
        '</div>' +
    '</div>';
}