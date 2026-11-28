// Горизонтальная история. Один объект — один кадр.
// Чтобы добавить фотографию, скопируйте объект и положите файл в public/photos/story/.
//
// myAge  — ваш возраст на этом кадре
// momAge — возраст мамы
// date   — строка с датой или пустая строка, если дата неизвестна
// caption — короткая подпись
//
// Фраза «Мне 5 лет, тебе 29» собирается сама. Её шаблон лежит в src/utils/years.js.

export const storyMemories = [
  {
    id: 'story-01',
    image: '/photos/story/01.svg',
    alt: 'Заглушка истории 1',
    myAge: 1,
    momAge: 25,
    date: '',
    caption: 'Здесь будет короткое воспоминание.',
  },
  {
    id: 'story-02',
    image: '/photos/story/02.svg',
    alt: 'Заглушка истории 2',
    myAge: 3,
    momAge: 27,
    date: '01.01.2000',
    caption: 'Здесь будет короткое воспоминание.',
  },
  {
    id: 'story-03',
    image: '/photos/story/03.svg',
    alt: 'Заглушка истории 3',
    myAge: 5,
    momAge: 29,
    date: '',
    caption: 'Здесь будет короткое воспоминание. Замените эту строку своей.',
  },
  {
    id: 'story-04',
    image: '/photos/story/04.svg',
    alt: 'Заглушка истории 4',
    myAge: 11,
    momAge: 35,
    date: '',
    caption: 'Здесь будет короткое воспоминание.',
  },
  {
    id: 'story-05',
    image: '/photos/story/05.svg',
    alt: 'Заглушка истории 5',
    myAge: 22,
    momAge: 46,
    date: '',
    caption: 'Здесь будет короткое воспоминание.',
  },
]
