import frontNormal from '../../../../assets/img/facemoney/купюра5000рперед.png';
import backNormal from '../../../../assets/img/facemoney/купюра5000рзад.png';


import ref1 from '../../../../assets/img/facemoney/признак1.png';
import ref2 from '../../../../assets/img/facemoney/признак2.png';
import ref3 from '../../../../assets/img/facemoney/признак3.png';
import ref4 from '../../../../assets/img/facemoney/признак4.png';
import ref5 from '../../../../assets/img/facemoney/признак5.png';
import ref6 from '../../../../assets/img/facemoney/признак6.png';
import ref7 from '../../../../assets/img/facemoney/признак7.png';
import ref8 from '../../../../assets/img/facemoney/признак8.png';
import ref9 from '../../../../assets/img/facemoney/признак9.png';
import ref10 from '../../../../assets/img/facemoney/признак10.png';
import ref11 from '../../../../assets/img/facemoney/признак11.png';
import ref12 from '../../../../assets/img/facemoney/признак12.png';
import ref13 from '../../../../assets/img/facemoney/признак13.png';
import refUf1 from '../../../../assets/img/facemoney/признакуф1.png';


import fake1 from '../../../../assets/img/facemoney/фейкпризнак1.png';
import fake2 from '../../../../assets/img/facemoney/фейкпризнак2.png';
import fake3 from '../../../../assets/img/facemoney/фейкпризнак3.png';
import fake4 from '../../../../assets/img/facemoney/фейкпризнак4.png';
import fake5 from '../../../../assets/img/facemoney/фейкпризнак5.png';
import fake6 from '../../../../assets/img/facemoney/фейкпризнак6.png';
import fake7 from '../../../../assets/img/facemoney/фейкпризнак7.png';
import fake8 from '../../../../assets/img/facemoney/фейкпризнак8.png';
import fake9 from '../../../../assets/img/facemoney/фейкпризнак9.png';
import fake10 from '../../../../assets/img/facemoney/фейкпризнак10.png';
import fake11 from '../../../../assets/img/facemoney/фейкпризнак11.png';
import fake12 from '../../../../assets/img/facemoney/фейкпризнак12.png';
import fake13 from '../../../../assets/img/facemoney/фейкпризнак13.png';
import fakeUf1 from '../../../../assets/img/facemoney/фейкпризнакуф1.png';

export type Side = 'front' | 'back';
export type LightMode = 'normal' | 'uf';
export type Verdict = 'real' | 'fake' | 'untested';

export interface FeatureMarker {
  id: string;
  side: Side;
  lightMode: LightMode;
  x: number;
  y: number;

  isActuallyFake: boolean;
  gameImageNormal: string;
  gameImageUF?: string;
  fakeImageNormal?: string;
  fakeImageUF?: string;

  title: string;
  description: string;
  referenceImageNormal: string;
  referenceImageUF?: string;
}

export interface BanknoteLevel {
  id: number;
  banknoteImages: {
    front: { normal: string; uf: string; };
    back: { normal: string; uf: string; };
  };
  features: FeatureMarker[];
}

export const level1Data: BanknoteLevel = {
  id: 1,
  banknoteImages: {
    front: { normal: frontNormal, uf: frontNormal },
    back: { normal: backNormal, uf: backNormal },
  },
  features: [

    {
      id: 'f_1',
      side: 'front',
      lightMode: 'normal',
      x: 11, y: 92,
      isActuallyFake: false,
      gameImageNormal: ref1,
      fakeImageNormal: fake1,
      title: 'Изображения, образованные мелкими графическими элементами',
      description: 'Фоновое изображение лицевой стороны сформировано мелкими графическими элементами, среди которых фрагменты зданий Екатеринбурга, трамвай, друза минералов, число «5000» и др.',
      referenceImageNormal: ref1,
    },
    {
      id: 'f_2',
      side: 'front',
      lightMode: 'normal',
      x: 23, y: 6,
      isActuallyFake: false,
      gameImageNormal: ref2,
      fakeImageNormal: fake2,
      title: 'Микротекст',
      description: 'В верхней (2) и нижней (3) частях банкноты расположены две наклонные полосы в виде повторяющегося текста «БАНКРОССИИ» в негативном исполнении и текста «5000РУБЛЕЙ» в позитивном исполнении.',
      referenceImageNormal: ref2,
    },
    {
      id: 'f_3',
      side: 'front',
      lightMode: 'normal',
      x: 22, y: 95,
      isActuallyFake: false,
      gameImageNormal: ref3,
      fakeImageNormal: fake3,
      title: 'Микротекст',
      description: 'В верхней (2) и нижней (3) частях банкноты расположены две наклонные полосы в виде повторяющегося текста «БАНКРОССИИ» в негативном исполнении и текста «5000РУБЛЕЙ» в позитивном исполнении.',
      referenceImageNormal: ref3,
    },
    {
      id: 'f_4',
      side: 'front',
      lightMode: 'normal',
      x: 97, y: 76,
      isActuallyFake: false,
      gameImageNormal: ref4,
      fakeImageNormal: fake4,
      title: 'Микротекст',
      description: 'В нижней части изображения Дома Севастьянова расположена горизонтальная полоса в виде повторяющегося слова «ЕКАТЕРИНБУРГ» в позитивном исполнении.',
      referenceImageNormal: ref4,
    },
    {
      id: 'f_5',
      side: 'front',
      lightMode: 'normal',
      x: 26.3, y: 73,
      isActuallyFake: false,
      gameImageNormal: ref5,
      fakeImageNormal: fake5,
      title: 'Микротекст',
      description: 'Позитивный (5) и негативный (6) микротекст, состоящий из повторяющегося слова «ЕКАТЕРИНБУРГ», расположен соответственно вдоль верхнего и нижнего края бордюра, содержащего цифровое обозначение номинала.',
      referenceImageNormal: ref5,
    },
    {
      id: 'f_6',
      side: 'front',
      lightMode: 'normal',
      x: 30, y: 88,
      isActuallyFake: false,
      gameImageNormal: ref6,
      fakeImageNormal: fake6,
      title: 'Микротекст',
      description: 'Позитивный (5) и негативный (6) микротекст, состоящий из повторяющегося слова «ЕКАТЕРИНБУРГ», расположен соответственно вдоль верхнего и нижнего края бордюра, содержащего цифровое обозначение номинала.',
      referenceImageNormal: ref6,
    },
    {
      id: 'f_7',
      side: 'front',
      lightMode: 'normal',
      x: 51, y: 90,
      isActuallyFake: false,
      gameImageNormal: ref7,
      fakeImageNormal: fake7,
      title: 'Микротекст',
      description: 'Горизонтальная полоса выполнена в виде повторяющегося позитивного текста «5000РУБЛЕЙ».',
      referenceImageNormal: ref7,
    },
    {
      id: 'f_8',
      side: 'front',
      lightMode: 'normal',
      x: 91, y: 6,
      isActuallyFake: false,
      gameImageNormal: ref8,
      fakeImageNormal: fake8,
      title: 'Микротекст',
      description: 'В верхней (8) и нижней (9) частях банкноты расположены вертикальные полосы в виде повторяющегося текста «5000РУБЛЕЙ» в позитивном исполнении.',
      referenceImageNormal: ref8,
    },
    {
      id: 'f_9',
      side: 'front',
      lightMode: 'normal',
      x: 90, y: 94,
      isActuallyFake: false,
      gameImageNormal: ref9,
      fakeImageNormal: fake9,
      title: 'Микротекст',
      description: 'В верхней (8) и нижней (9) частях банкноты расположены вертикальные полосы в виде повторяющегося текста «5000РУБЛЕЙ» в позитивном исполнении.',
      referenceImageNormal: ref9,
    },

    {
      id: 'b_10',
      side: 'back',
      lightMode: 'normal',
      x: 87, y: 32,
      isActuallyFake: false,
      gameImageNormal: ref10,
      fakeImageNormal: fake10,
      title: 'Изображения, образованные мелкими графическими элементами',
      description: 'Стилизованное изображение карты сформировано мелкими графическими элементами, среди которых металлургический ковш, вагонетка, защитная маска, термоварежки, число «5000» и др.',
      referenceImageNormal: ref10,
    },
        {
      id: 'b_11',
      side: 'back',
      lightMode: 'normal',
      x: 39, y: 78,
      isActuallyFake: false,
      gameImageNormal: ref11,
      fakeImageNormal: fake11,
      title: 'Микротекст',
      description: 'Горизонтальная полоса, расположенная в нижней части под художественной гравюрой, состоит из повторяющегося негативного текста «УРАЛЬСКИЙФЕДЕРАЛЬНЫЙОКРУГ».',
      referenceImageNormal: ref11,
    },
            {
      id: 'b_12',
      side: 'back',
      lightMode: 'normal',
      x: 28, y: 6,
      isActuallyFake: false,
      gameImageNormal: ref12,
      fakeImageNormal: fake12,
      title: 'Микротекст',
      description: 'В верхней (12) и нижней (13) частях банкноты расположены вертикальные полосы в виде повторяющихся линий из негативного и позитивного текста «5000РУБЛЕЙ».',
      referenceImageNormal: ref12,
    },
            {
      id: 'b_13',
      side: 'back',
      lightMode: 'normal',
      x: 27, y: 95,
      isActuallyFake: false,
      gameImageNormal: ref13,
      fakeImageNormal: fake13,
      title: 'Микротекст',
      description: 'В верхней (12) и нижней (13) частях банкноты расположены вертикальные полосы в виде повторяющихся линий из негативного и позитивного текста «5000РУБЛЕЙ».',
      referenceImageNormal: ref13,
    },

    {
      id: 'f_1uf',
      side: 'front',
      lightMode: 'uf',
      x: 9, y: 45,
      isActuallyFake: false,
      gameImageNormal: refUf1,
      fakeImageNormal: fakeUf1,
      title: 'Скрытые цветопеременные цифры',
      description: 'Скрытые цветопеременные цифры под воздействием ультрафиолетового излучения.',
      referenceImageNormal: refUf1,
    }
  ]
};
