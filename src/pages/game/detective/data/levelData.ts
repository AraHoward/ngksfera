import suspect1 from '../../../../assets/img/detective/подозреваемый1.png';
import suspect2 from '../../../../assets/img/detective/подозреваемый2.png';
import suspect3 from '../../../../assets/img/detective/подозреваемый3.png';
import suspect4 from '../../../../assets/img/detective/подозреваемый4.png';

import clue1 from '../../../../assets/img/detective/улика1.png';
import clue2 from '../../../../assets/img/detective/улика2.png';
import clue3 from '../../../../assets/img/detective/улика3.png';
import clue4 from '../../../../assets/img/detective/улика4.png';
import clue5 from '../../../../assets/img/detective/улика5.png';
import clue6 from '../../../../assets/img/detective/улика6.png';

import detailedClue1 from '../../../../assets/img/detective/фотоописаниеулики1.png';
import detailedClue2 from '../../../../assets/img/detective/фотоописаниеулики2.png';
import detailedClue3 from '../../../../assets/img/detective/фотоописаниеулики3.png';
import detailedClue4 from '../../../../assets/img/detective/фотоописаниеулики4.png';
import detailedClue5 from '../../../../assets/img/detective/фотоописаниеулики5.png';
import detailedClue6 from '../../../../assets/img/detective/фотоописаниеулики6.png';


import suspect5 from '../../../../assets/img/detective/подозреваемый5.png';
import suspect6 from '../../../../assets/img/detective/подозреваемый6.png';
import suspect7 from '../../../../assets/img/detective/подозреваемый7.png';
import suspect8 from '../../../../assets/img/detective/подозреваемый8.png';
import missingItem1 from '../../../../assets/img/detective/пропавшаявещь1.png';
import missingItem2 from '../../../../assets/img/detective/пропавшаявещь2.png';

import clue7 from '../../../../assets/img/detective/улика7.png';
import clue8 from '../../../../assets/img/detective/улика8.png';
import clue9 from '../../../../assets/img/detective/улика9.png';
import clue10 from '../../../../assets/img/detective/улика10.png';
import clue11 from '../../../../assets/img/detective/улика11.png';
import clue12 from '../../../../assets/img/detective/улика12.png';

import detailedClue7 from '../../../../assets/img/detective/фотоописаниеулики7.png';
import detailedClue8 from '../../../../assets/img/detective/фотоописаниеулики8.png';
import detailedClue9 from '../../../../assets/img/detective/фотоописаниеулики9.png';
import detailedClue10 from '../../../../assets/img/detective/фотоописаниеулики10.png';
import detailedClue11 from '../../../../assets/img/detective/фотоописаниеулики11.png';
import detailedClue12 from '../../../../assets/img/detective/фотоописаниеулики12.png';


import suspectPlaceholder from '../../../../assets/img/detective/подозреваемыйзаглушка.png';
import cluePlaceholder from '../../../../assets/img/detective/уликазаглушка.png';
import detailedCluePlaceholder from '../../../../assets/img/detective/фотоописаниеуликизаглушка.png';

export interface Suspect {
  id: string;
  name: string;
  role: string;
  image: string;
  x: number;
  y: number;
}

export interface Clue {
  id: string;
  label: string;
  image: string;
  detailedImage: string;
  detailedDescription: string;
  x: number;
  y: number;
}

export interface LevelData {
  id: number;
  title: string;
  description: string;
  expandedDescription: string;
  victoryText: string;
  missingItemImage: string;
  suspects: Suspect[];
  clues: Clue[];
  correctConnections: {
    from: string;
    to: string;
    color: 'red' | 'blue' | 'green';
  }[];
}

export const level1Data: LevelData = {
  id: 1,
  title: "1",
  description: "Вчера курьер оставил коробку с умной колонкой на столике консьержа на первом этаже. В период с 19:00 до 19:15 посылка исчезла. По результатам первичного расследования под подозрение попали четыре человека.",
  expandedDescription: "Суть дела: Вчера курьер оставил коробку с умной колонкой на столике консьержа на первом этаже. В период с 19:00 до 19:15 посылка исчезла. По результатам первичного расследования под подозрение попали четыре человека.\nПодозреваемые:\n• Виктор — бизнесмен, проживает на 5 м этаже. Всегда одет с иголочки: носит дорогой костюм и кожаные туфли.\n• Денис — студент. Предпочитает спортивный стиль одежды (костюм и кроссовки), регулярно жует фруктовую жвачку и надувает из нее пузыри.\n• Олег — сантехник из ЖЭКа. Выглядит сурово, всегда носит тяжелые рабочие ботинки.\n• Максим — менеджер. Одевается в джинсы и кроссовки. Месяц назад бросил курить, из за чего стал заметно более нервным.",
  victoryText: "Блестящая работа, детективы! Вы смогли разобраться с уликами и найти вора!",
  missingItemImage: missingItem1,

  suspects: [
    { id: 's1', name: 'Виктор', role: 'Бизнесмен', image: suspect1, x: 10, y: 10 },
    { id: 's2', name: 'Денис', role: 'Студент', image: suspect2, x: 35, y: 10 },
    { id: 's3', name: 'Олег', role: 'Сантехник', image: suspect3, x: 60, y: 10 },
    { id: 's4', name: 'Максим', role: 'Менеджер', image: suspect4, x: 85, y: 10 }
  ],

  clues: [
    {
      id: 'c1',
      label: 'УЛИКА 1',
      image: clue1,
      detailedImage: detailedClue1,
      detailedDescription: 'Фотография с места преступления\nНа свежевымытом полу возле столика консьержа найден грязный отпечаток подошвы. Экспертиза подтвердила: это след от легкого спортивного кроссовка.',
      x: 25,
      y: 42
    },
    {
      id: 'c2',
      label: 'УЛИКА 2',
      image: clue2,
      detailedImage: detailedClue2,
      detailedDescription: 'Выписка из системы безопасности\nВ промежутке с 18:55 до 19:20 дверь в подъезд открывалась один раз - магнитным ключом, который принадлежит бизнесмену Виктору.',
      x: 10,
      y: 65
    },
    {
      id: 'c3',
      label: 'УЛИКА 3',
      image: clue3,
      detailedImage: detailedClue3,
      detailedDescription: 'Заключение лаборатории\nЛабораторный анализ липкого следа, обнаруженного на пустой полке (где ранее находилась посылка), показал, что это никотиновая жвачка.',
      x: 40,
      y: 70
    },
    {
      id: 'c4',
      label: 'УЛИКА 4',
      image: clue4,
      detailedImage: detailedClue4,
      detailedDescription: 'Запись с уличной камеры (18:55)\nНа записи видно, как Виктор случайно проливает кофе на пиджак. В спешке он оставляет ключи от домофона на лавочке у подъезда и уходит в химчистку через дорогу, не заходя домой.',
      x: 55,
      y: 45
    },
    {
      id: 'c5',
      label: 'УЛИКА 5',
      image: clue5,
      detailedImage: detailedClue5,
      detailedDescription: 'Сообщения из домового чата\nДанные геолокации из домового чата подтверждают, что сообщения от Олега и Дениса были отправлены из другого района города.',
      x: 70,
      y: 75
    },
    {
      id: 'c6',
      label: 'УЛИКА 6',
      image: clue6,
      detailedImage: detailedClue6,
      detailedDescription: 'Протокол осмотра урны\nПри осмотре урны на первом этаже был обнаружен пустой блистер от аптечной никотиновой жвачки «Никоретте». Это средство используется для борьбы с тягой к курению. По словам консьержа, мусор убирают дважды в день: в 8:00 и в 19:00.',
      x: 85,
      y: 50
    },
  ],

  correctConnections: [
    { from: 's2', to: 'c5', color: 'green' },
    { from: 's3', to: 'c5', color: 'green' },
    { from: 's1', to: 'c4', color: 'green' },
    { from: 'c4', to: 'c2', color: 'blue' },
    { from: 'c3', to: 'c6', color: 'blue' },
    { from: 's4', to: 'c1', color: 'red' },
    { from: 's4', to: 'c6', color: 'red' },
    { from: 's4', to: 'c3', color: 'red' }
  ]
};

export const level2Data: LevelData = {
  id: 2,
  title: "2",
  description: "Утром жилец дома обнаружил свой припаркованный белый седан в плачевном состоянии, кто-то повредил бампер и оставил глубокие царапины на крыле. Виновник ДТП неизвестен.",
  expandedDescription: "Суть дела: Утром жилец дома обнаружил свой припаркованный белый седан в плачевном состоянии: передний бампер сорван, фара разбита, а на крыле осталась глубокая царапина и следы синего цвета. Виновник ДТП неизвестен.\nПодозреваемые:\n• Влад (Сосед) — Владелец большого синего пикапа. Недавно получил права и плохо паркуется.\n• Водитель мусоровоза — Заезжает во двор каждое утро на огромном синем КАМАЗе.\n• Курьер интернет-магазина — Развозит заказы на ярко-синем грузовом фургоне.\n• Денис (Строитель) — Делает ремонт на первом этаже, ездит на белой грузовой «Газели» с открытым кузовом.",
  victoryText: "Отличная работа! Вы доказали, что настоящим виновником дтп стал строитель Денис. Пытаясь сдать задом прямо к подъезду для разгрузки, он не учел габариты своей «Газели». Длинные пластиковые трубы, торчащие из кузова, протаранили белый седан.",
  missingItemImage: missingItem2,

  suspects: [
    { id: 's9', name: 'Влад', role: 'Сосед', image: suspect5, x: 10, y: 10 },
    { id: 's10', name: 'Водитель', role: 'Мусоровоза', image: suspect6, x: 35, y: 10 },
    { id: 's11', name: 'Курьер', role: 'Интернет-магазина', image: suspect7, x: 60, y: 10 },
    { id: 's12', name: 'Денис', role: 'Строитель', image: suspect8, x: 85, y: 10 }
  ],

  clues: [
    {
      id: 'c14',
      label: 'УЛИКА 1',
      image: clue7,
      detailedImage: detailedClue7,
      detailedDescription: 'История срабатывания сигнализации\nВыписка из умного приложения хозяина пострадавшей машины: сигнализация сработала в 08:15 утра.',
      x: 15,
      y: 42
    },
    {
      id: 'c15',
      label: 'УЛИКА 2',
      image: clue8,
      detailedImage: detailedClue8,
      detailedDescription: 'Выписка из журнала шлагбаума за утро\n06:00 — Въезд: Синий мусоровоз;\n06:15 — Выезд: Синий мусоровоз;\n08:10 — Въезд: Синий фургон интернет-магазина;\n08:12 — Въезд: Белая «Газель»;',
      x: 40,
      y: 52
    },
    {
      id: 'c16',
      label: 'УЛИКА 3',
      image: clue9,
      detailedImage: detailedClue9,
      detailedDescription: 'Фотография с места происшествия\nНа одной из фотографий - синий пикап Влада. Машина сильно битая, с кучей вмятин.',
      x: 25,
      y: 72
    },
    {
      id: 'c17',
      label: 'УЛИКА 4',
      image: clue10,
      detailedImage: detailedClue10,
      detailedDescription: 'Осколок с места ДТП\nСреди битого стекла фары найдены куски толстого синего пластика.',
      x: 57,
      y: 65
    },
    {
      id: 'c18',
      label: 'УЛИКА 5',
      image: clue11,
      detailedImage: detailedClue11,
      detailedDescription: 'Запись с камеры подъезда\nКамера домофона удачно захватывает место ДТП и часть парковки. Запись показывает, что в 08:15 синий пикап Влада находится на своем парковочном месте, синий фургон курьера стоит на разгрузке в другом конце двора. Белая «Газель» строителя в это же время паркуется рядом с пострадавшим седаном.',
      x: 75,
      y: 72
    },
    {
      id: 'c19',
      label: 'УЛИКА 6',
      image: clue12,
      detailedImage: detailedClue12,
      detailedDescription: 'Фотография с места происшествия\nНа одной из фотографий – белая «Газель». Из открытого кузова торчат длинные пластиковые трубы синего цвета.',
      x: 85,
      y: 45
    }
  ],

  correctConnections: [
    { from: 's10', to: 'c15', color: 'green' },
    { from: 's9', to: 'c18', color: 'green' },
    { from: 's11', to: 'c18', color: 'green' },
    { from: 'c14', to: 'c18', color: 'blue' },
    { from: 'c17', to: 'c19', color: 'blue' },
    { from: 'c16', to: 'c18', color: 'blue' },
    { from: 's12', to: 'c17', color: 'red' },
    { from: 's12', to: 'c18', color: 'red' },
    { from: 's12', to: 'c19', color: 'red' }
  ]
};
