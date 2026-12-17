const instagramHandle = 'panetonestudios';

export const studio = {
  name: 'Panetone Studios',
  heroArt: { src: `${import.meta.env.BASE_URL}illustrations/full-hero.png`, width: 1920, height: 1080 },
  email: import.meta.env.VITE_STUDIO_EMAIL?.trim() || 'panetonestudios@gmail.com',
  instagramHandle: `@${instagramHandle}`,
  instagram: import.meta.env.VITE_STUDIO_INSTAGRAM?.trim() || `https://www.instagram.com/${instagramHandle}/`,
  phonePlaceholder: '+55 (00) 00000-0000',
};

export const founders = [
  {
    id: 'malu',
    name: 'Malu Fernandes',
    portrait: { src: `${import.meta.env.BASE_URL}photos/malu.jpg`, width: 3038, height: 3165 },
  },
  {
    id: 'eduardo',
    name: 'Eduardo Régis',
    portrait: { src: `${import.meta.env.BASE_URL}photos/dudu.jpeg`, width: 1774, height: 1538 },
  },
];

export const hex = {
  name: 'HexaBit',
  media: null,
};

export const projects = [
  { name: hex.name, href: '/#hex' },
  { name: 'ATHID', href: '/#athid' },
  { name: 'Zumbizim', href: '/#zumbizim' },
];

export const developer = {
  name: 'Er9',
  url: 'https://github.com/erneani',
};
