'use strict';

/**
 * Реестр игр NEON ARCADE.
 *
 * Чтобы добавить новую игру:
 *   1. Создай HTML-файл игры (например snake.html)
 *   2. Добавь объект в массив ниже
 *   3. (Опционально) положи превью в previews/  (jpg, png, gif, mp4, webm)
 *
 * preview.type:  'image' | 'video'
 * preview.src:   путь к файлу относительно корня сайта
 */
window.GAMES = [
    {
    id:          'kant-3d',
    title:       'KANT',
    description: 'Старая, забытая всеми игра.',
    url:         'kant/kant.html',
    icon:        '🟦',
    color:       '#00f0ff',
    accent:      '#26d9f2',
    tags:        ['логическая'],
    preview:     { type: 'video', src: 'previews/kant.mp4' },
  },
  {
    id:          'tetris',
    title:       'NEON TETRIS',
    description: 'Классический тетрис с SRS-вращением, T-spin, комбо и неоновой эстетикой.',
    url:         'tetris.html',
    icon:        '🟦',
    color:       '#00f0ff',
    accent:      '#26d9f2',
    tags:        ['аркада', 'классика'],
    preview:     { type: 'video', src: 'previews/tetris.mp4' },
  },
  {
    id:          '2048',
    title:       'NEON 2048',
    description: 'Соединяй числа, достигни 2048 и построй свой неоновый рекорд.',
    url:         '2048.html',
    icon:        '🟪',
    color:       '#a855ff',
    accent:      '#b45cff',
    tags:        ['головоломка'],
    preview:     { type: 'video', src: 'previews/2048.mp4' },
  },
  {
	  id:          'neon-orbit',
	  title:       'NEON ORBIT',
	  description: 'Вращай пять неоновых колец, совмещай шарики по радиусу и дуге, сжигай тройки на время — с бонусом за скорость и штрафом за промах.',
	  url:         'neon-orbit.html',
	  icon:        '🌀',
	  color:       '#00f0ff',
	  tags:        ['три-в-ряд', 'головоломка', 'неон', 'кольца', 'на-время'],
	  preview:     { type: 'video', src: 'previews/neon-orbit.mp4' }
  },
  {
	  id:          'pheenix',
	  title:       'NEON PHEENIX',
	  description: 'Классический фиксированный шутер: уничтожьте пять волн космических птиц и материнский корабль.',
	  url:         'pheenix.html',
	  icon:        '🔥',
	  color:       '#00f0ff',
	  tags:        ['shooter', 'arcade', 'retro', 'fixed'],
	  preview:     { type: 'video', src: 'previews/pheenix.mp4' }
  },
  {
	  id:          'flying-shark',
	  title:       'NEON FLYING SHARK',
	  description: 'Вертикальный неоновый шутер-биплан: 4 уровня, боссы, бонусы и умные бомбы.',
	  url:         'FlyingShark.html',
	  icon:        '💥',
	  color:       '#00f0ff',
	  tags:        ['shooter', 'arcade', 'vertical', 'retro'],
	  preview:     { type: 'video', src: 'previews/FlyingShark.mp4' }
  },
  {
	  id:          'batty',
	  title:       'BATTY',
	  description: 'Классический арканоид с 15 уровнями, врагами, бонусами и неоновой графикой.',
	  url:         'batty.html',
	  icon:        '🦇',
	  color:       '#00f0ff',
	  tags:        ['арканоид', 'ретро', 'аркада'],
	  preview:     { type: 'video', src: 'previews/batty.mp4' }
  },
  {
    id:          'neon-match3',
	title:       'NEON MATCH-3',
	description: 'Классическая головоломка «три в ряд» с неоновыми шариками, каскадными комбо и киберпанк-эстетикой.',
	url:         'neon-match3.html',
	icon:        '🔮',
	color:       '#00f0ff',
	tags:        ['головоломка', 'три-в-ряд'],
	preview:     { type: 'video', src: 'previews/neon-match3.mp4' }
  },
  {
    id:          'bubble_strike',
    title:       'NEON BUBBLE STRIKE',
    description: 'Классический шутер шариков: сбивай группы из 3+ одинаковых неоновых пузырей, чтобы очистить поле.',
    url:         'bubble_strike.html',
    icon:        '🫧',
    color:       '#00f0ff',
    tags:        ['аркада', 'классика'],
    preview:     { type: 'video', src: 'previews/bubble_strike.mp4' }
  },
  {
	id:          'neon-shooter',
	title:       'NEON SHOOTER',
	description: 'Неоновый тир — сбивайте светящиеся шары, собирайте серии и устанавливайте мировые рекорды!',
	url:         'neon-shooter.html',
	icon:        '🎯',
	color:       '#00f0ff',
	tags:        ['шутер', 'аркада'],
	preview:     { type: 'video', src: 'previews/neon-shooter.mp4' }
  },
  {
	id:          'ether-blocks',
	title:       'NEON ETHER BLOCKS',
	description: 'Тетрис нового поколения с фазой перекладывания, комбо-системой и неоновой эстетикой',
	url:         'ether-blocks.html',
	icon:        '🧊',	
	color:       '#00f0ff',
	tags:        ['puzzle', 'arcade', 'tetris'],
	preview:     { type: 'video', src: 'previews/ether-blocks.mp4' }
  },
  {
    id:          'neon-lines',
	title:       'NEON LINES',
	description: 'Классическая головоломка «пять в ряд» с неоновыми шариками.',
	url:         'neon-lines.html',
	icon:        '🔮',
	color:       '#00f0ff',
	tags:        ['головоломка', 'пять-в-ряд'],
	preview:     { type: 'video', src: 'previews/neon-lines.mp4' }
  },
  {
	id:          'gravity-breaker',
	title:       'ГРАВИТОН',
	description: 'Собери сумму очков до окончания выстрелов, не дай слоям кирпичей пересечь красную линию — гравитация в помощь.',
	url:         'gravity-breaker.html',
	icon:        '💥',
	color:       '#00f0ff',
	tags:        ['аркада', 'физика', 'головоломка'],
	preview:     { type: 'video', src: 'previews/gravity-breaker.mp4' }
  },
  {
	  id:          'neon-shift',
	  title:       'NEON SHIFT',
	  description: 'Сдвигай целые линии неоновых квадратов, собирай тройки и укладывайся в таймер.',
	  url:         'neon-shift.html',
	  icon:        '🔮',
	  color:       '#00f0ff',
	  tags:        ['три-в-ряд', 'головоломка', 'таймер'],
	  preview:     { type: 'video', src: 'previews/neon-shift.mp4' }
  },
  {
      id:          'neon-sokoban',
      title:       'NEON SOKOBAN',
      description: 'Классическая головоломка с неоновыми ящиками в киберпанк-стиле — 50 сложных уровней!',
      url:         'neon-sokoban.html',
      icon:        '📦',
      color:       '#00f0ff',
      tags:        ['головоломка', 'логика', 'классика'],
      preview:     { type: 'image', src: 'previews/neon-sokoban.png' }
  },
  {
	  id:          'neon-go',
	  title:       'NEON GO',
	  description: 'Древняя игра го в неоновой обёртке: окружи больше территории, чем ИИ-противник.',
	  url:         'neon-go.html',
	  icon:        '⚫',
	  color:       '#00f0ff',
	  tags:        ['логика', 'стратегия', 'настольная', 'ии', 'го'],
	  preview:     { type: 'image', src: 'previews/neon-go.jpg' }
  },
  {
	  id:          'renju',
	  title:       'NEON РЭНДЗЮ',
	  description: 'Классическое рэндзю в неоне: пять в ряд, строгие запреты для чёрных и тактический ИИ.',
	  url:         'renju.html',
	  icon:        '⚫⚪',
	  color:       '#00f0ff',
	  tags:        ['логика', 'стратегия', 'настольная', 'пять-в-ряд', 'рэндзю', 'ии'],
	  preview:     { type: 'image', src: 'previews/renju.jpg' }
  },
  {
	  id:          'neon-aqua-tetris',
	  title:       'NEON AQUA TETRIS',
	  description: 'Неоновый кибер-тетрис с прозрачными водными фигурами, живыми рыбками, пузырьками и гидро-залпами.',
	  url:         'neon-aqua-tetris.html',
	  icon:        '🐠',
	  color:       '#00f0ff',
	  tags:        ['головоломка', 'аркада', 'тетрис'],
	  preview:     { type: 'video', src: 'previews/neon-aqua-tetris.mp4' }
  },
  {
	  id:          'blockout',
	  title:       'NEON BLOCKOUT',
	  description: 'Легендарный трёхмерный тетрис: вращай объёмные поликубы в 3 осях и взрывай ярусы глубокой неоновой шахты!',
	  url:         'blockout.html',
	  icon:        '🧊',
	  color:       '#00f0ff',
	  tags:        ['3D Тетрис', 'Головоломка', 'Классика'],
	  preview:     { type: 'video', src: 'previews/blockout.mp4' }
  },
  {
	  id:          'clock',
	  title:       'NEON CLOCK',
	  description: 'Настольные неоновые часы с семисегментным LED, выбором шрифтов и цветов.',
	  url:         'clock.html',
	  icon:        '⏰',
	  color:       '#00f0ff',
	  tags:        ['часы', 'утилита'],
	  preview:     { type: 'video', src: 'previews/clock.mp4' }
  },
];
