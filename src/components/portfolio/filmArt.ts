import taxi from '@/assets/films/taxi-film-art.jpg.asset.json';
import glacier from '@/assets/films/glacier-film-art.jpg.asset.json';
import toronto from '@/assets/films/toronto-film-art.jpg.asset.json';
import bibi from '@/assets/films/bibi-film-art.jpg.asset.json';
import akello from '@/assets/films/akello-film-art.jpg.asset.json';
import zona from '@/assets/films/zona-film-art.jpg.asset.json';
import disco from '@/assets/films/disco-film-art.jpg.asset.json';

/** Illustrative stand-in artwork per film tone, until official posters arrive. */
export const filmArt: Record<string, string> = {
  taxi: taxi.url, glacier: glacier.url, toronto: toronto.url, bibi: bibi.url,
  akello: akello.url, zona: zona.url, disco: disco.url,
};