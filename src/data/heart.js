// Сердце всегда состоит из 15 ячеек. Порядок объектов ниже — это порядок ячеек:
//
//         (1)       (2)
//     (3) (4)     (5) (6)
// (7) (8) (9) (10) (11)
//     (12) (13) (14)
//          (15)
//
// type:
//   "photo" — крупное фото
//   "video" — видеоплеер, нужен путь video
//   "text"  — карточка с текстом, нужны kicker, title, text
//
// Свои кадры кладите в public/photos/heart/ и меняйте image.
// Например: image: "/photos/heart/01.webp"
// Необязательное поле caption появится подписью в окне фото или видео.
// Координаты ниже держат силуэт сердца. Их лучше не менять.

export const heartLayout = [
  { row: 1, col: 2 },
  { row: 1, col: 4 },
  { row: 2, col: 1 },
  { row: 2, col: 2 },
  { row: 2, col: 4 },
  { row: 2, col: 5 },
  { row: 3, col: 1 },
  { row: 3, col: 2 },
  { row: 3, col: 3 },
  { row: 3, col: 4 },
  { row: 3, col: 5 },
  { row: 4, col: 2 },
  { row: 4, col: 3 },
  { row: 4, col: 4 },
  { row: 5, col: 3 },
]

export const heartMemories = [
  {
    id: 'heart-01',
    type: 'photo',
    image: '/photos/heart/01.svg',
    alt: 'Заглушка 1',
    caption: 'Здесь может быть короткое пояснение.',
  },
  {
    id: 'heart-02',
    type: 'photo',
    image: '/photos/heart/02.svg',
    alt: 'Заглушка 2',
  },
  {
    id: 'heart-03',
    type: 'photo',
    image: '/photos/heart/03.svg',
    alt: 'Заглушка 3',
  },
  {
    id: 'heart-04',
    type: 'photo',
    image: '/photos/heart/04.svg',
    alt: 'Заглушка 4',
  },
  {
    id: 'heart-05',
    type: 'text',
    image: '/photos/heart/05.svg',
    alt: 'Заглушка 5',
    kicker: 'заметка',
    title: 'Заголовок',
    text: 'Здесь будет ваш текст.',
  },
  {
    id: 'heart-06',
    type: 'photo',
    image: '/photos/heart/06.svg',
    alt: 'Заглушка 6',
  },
  {
    id: 'heart-07',
    type: 'photo',
    image: '/photos/heart/07.svg',
    alt: 'Заглушка 7',
  },
  {
    id: 'heart-08',
    type: 'video',
    image: '/photos/heart/08.svg',
    alt: 'Заглушка 8',
    video: '/videos/placeholder.mp4',
  },
  {
    id: 'heart-09',
    type: 'photo',
    image: '/photos/heart/09.svg',
    alt: 'Заглушка 9',
  },
  {
    id: 'heart-10',
    type: 'photo',
    image: '/photos/heart/10.svg',
    alt: 'Заглушка 10',
  },
  {
    id: 'heart-11',
    type: 'photo',
    image: '/photos/heart/11.svg',
    alt: 'Заглушка 11',
  },
  {
    id: 'heart-12',
    type: 'photo',
    image: '/photos/heart/12.svg',
    alt: 'Заглушка 12',
  },
  {
    id: 'heart-13',
    type: 'text',
    image: '/photos/heart/13.svg',
    alt: 'Заглушка 13',
    kicker: 'заметка',
    title: 'Ещё несколько слов',
    text: 'Здесь будет второе сообщение.',
  },
  {
    id: 'heart-14',
    type: 'photo',
    image: '/photos/heart/14.svg',
    alt: 'Заглушка 14',
  },
  {
    id: 'heart-15',
    type: 'photo',
    image: '/photos/heart/15.svg',
    alt: 'Заглушка 15',
  },
]
