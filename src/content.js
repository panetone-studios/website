const instagramHandle = 'panetonestudios';

export const studio = {
  name: 'Panetone Studios',
  email: import.meta.env.VITE_STUDIO_EMAIL?.trim() || 'panetonestudios@gmail.com',
  instagramHandle: `@${instagramHandle}`,
  instagram: import.meta.env.VITE_STUDIO_INSTAGRAM?.trim() || `https://www.instagram.com/${instagramHandle}/`,
  phonePlaceholder: '+55 (00) 00000-0000',
};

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
