export const regions = [
  {
    id: 'liyue', name: 'Liyue', element: 'Geo', place: 'Liyue Harbor', title: 'Harbor in Bloom',
    epithet: 'The nation of contracts', number: '01', tint: '#dfba77',
    sky: '#132e32', mist: '#345557', wrap: ['#2f646b', '#17434c', '#0b2c35'],
    flowers: ['Glaze Lily', 'Silk Flower'], types: ['lily', 'silk'],
    hearts: ['#dcefb0', '#f6c46e'], ritual: 'the lantern rite', craft: 'A moon screen, a golden Geo seal, drifting sky lanterns, and a jade charm on the ribbon.',
    colors: [['#efffff', '#a4d5ee', '#6fa6cf', '#51678c'], ['#ffdfcb', '#efa99c', '#cc7781', '#89485d']],
    text: 'Moonlit Glaze Lilies and soft Silk Flowers, gathered by the harbor and tied with a golden thread.',
    notes: ['Pale petals unfold after dusk on Yujing Terrace. The cool blue edges catch even the faintest moonlight.', 'These crimson blossoms grow in pairs around Liyue Harbor. Their soft petals are prized for the fine silk they yield.'],
    letter: 'I thought of you when the lanterns came on in Liyue Harbor. The lilies were just beginning to open, so I stayed a little longer and picked these for you.',
  },
  {
    id: 'mondstadt', name: 'Mondstadt', element: 'Anemo', place: 'Windrise', title: 'A Windrise Waltz',
    epithet: 'The nation of freedom', number: '02', tint: '#93caba',
    sky: '#173832', mist: '#44665c', wrap: ['#446e5d', '#204d46', '#103831'],
    flowers: ['Windwheel Aster', 'Cecilia'], types: ['aster', 'trumpet'],
    hearts: ['#e8ad3f', '#bcd98f'], ritual: 'the windswept spiral', craft: 'A spiral of Anemo wind, dandelion seeds, a loose silk tie, and a dandelion-green backing.',
    colors: [['#fff0ce', '#ffb380', '#e57e63', '#b04a4c'], ['#fffff2', '#f3eed7', '#c9dcca', '#809d9b']],
    text: 'Windwheel Asters and ivory Cecilias, carried down from the cliffs on a warm breeze.',
    notes: ['Its scarlet blades turn in the breeze beneath the old oak at Windrise. Even a still stem seems caught in motion.', 'These white flowers favor the high winds on Starsnatch Cliff. Each narrow petal folds back from a pale green heart.'],
    letter: 'The wind at Starsnatch Cliff nearly stole this ribbon before I could tie it. I hope these flowers bring a little of that open sky to wherever you are today.',
  },
  {
    id: 'inazuma', name: 'Inazuma', element: 'Electro', place: 'Narukami Island', title: 'Under the Sakura',
    epithet: 'The nation of eternity', number: '03', tint: '#d7accc',
    sky: '#292e43', mist: '#56546a', wrap: ['#5d5774', '#383952', '#252b41'],
    flowers: ['Sakura Bloom', 'Dendrobium'], types: ['sakura', 'orchid'],
    hearts: ['#c04b78', '#f2cf72'], ritual: 'the thunder strike', craft: 'A lightning strike, loose sakura, a blossoming branch behind the flowers, and a shrine charm on a braided cord.',
    colors: [['#fff3f4', '#f5c7dd', '#d893b5', '#aa668f'], ['#ffe0ce', '#ea9a9b', '#ce637e', '#8d4168']],
    text: 'Blushing sakura and deep crimson Dendrobiums, a keepsake from the steps of Narukami.',
    notes: ['Loose pink petals gather around the Sacred Sakura. Here, a few small flowering branches hold the shape of that drifting cloud.', 'Called the lycoris by poets, this red bloom grows in places touched by conflict. Its curled petals frame long, delicate stamens.'],
    letter: 'A shower of sakura petals followed me down the shrine steps. This little bunch is my way of sharing the walk with you, even from far away.',
  },
  {
    id: 'snezhnaya', name: 'Snezhnaya', element: 'Cryo', place: 'Zapolyarny Palace', title: 'Frost Over Zapolyarny',
    epithet: 'The nation of love', number: '04', tint: '#a9d8f5',
    sky: '#15233f', mist: '#46648f', wrap: ['#9dbfe0', '#506f9c', '#27395f'],
    flowers: ['Frost Rose', 'Hoarfrost Aster'], types: ['silk', 'aster'],
    hearts: ['#e6f5ff', '#bfe3ff'], ritual: 'the winter sigil', craft: 'A glowing Cryo snowflake sigil, drifting snow, snow-dusted fir boughs, ice shards, and a silver ribbon with a frost charm.',
    colors: [['#f6fcff', '#d2e8fa', '#9fc3e8', '#5a79b2'], ['#ffffff', '#e6f3fc', '#b9d7f0', '#7092c2']],
    text: 'Frost Roses and Hoarfrost Asters, wrapped against the cold and tied with a silver ribbon.',
    notes: ['Each layered bloom is dusted with a rim of ice. It keeps its shape through the longest nights near Zapolyarny Palace.', 'Fine petals crowd around a pale heart, edged in white frost that never melts. Travelers say it blooms brightest in the deepest cold.'],
    letter: 'It was snowing when I gathered these in Snezhnaya, and every petal was edged in frost. Cold as it was out there, I could not stop thinking of you, so I hurried to bring these home.',
  },
];

export function readGift(search) {
  const params = new URLSearchParams(search);
  const name = (key, fallback) => params.get(key)?.trim().slice(0, 24) || fallback;
  const legacy = { teyvat: 'liyue', stargazer: 'liyue', 'golden hour': 'liyue', romance: 'inazuma', 'pastel dream': 'mondstadt' };
  const requested = (params.get('region') || params.get('theme') || '').trim().toLowerCase();
  return {
    to: name('name', 'Sam'),
    from: name('from', 'Nabil'),
    initialRegion: regions.find(region => region.id === (legacy[requested] || requested)) || regions[0],
  };
}
