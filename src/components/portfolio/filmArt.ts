import taxi from '@/assets/films/last-taxi-festival.jpg.asset.json';
import glacier from '@/assets/films/glacier-film-art.jpg.asset.json';
import toronto from '@/assets/films/masaka-to-toronto-poster.jpg.asset.json';
import bibi from '@/assets/films/bibi-mtoto-poster.webp.asset.json';
import akello from '@/assets/films/akello-film-art.jpg.asset.json';
import zona from '@/assets/films/zona-film-art.jpg.asset.json';
import disco from '@/assets/films/disco-film-art.jpg.asset.json';

/** Shared film artwork; uploaded posters replace the earlier stand-ins where available. */
export const filmArt: Record<string, string> = {
  taxi: taxi.url, glacier: glacier.url, toronto: toronto.url, bibi: bibi.url,
  akello: akello.url, zona: zona.url, disco: disco.url,
};