// Histories of the islands' buildings and places, as plain data: one file a place, and every source once. How to add one, and what may be said: docs/histories.md.
// src/explore/history.js shows them.
import SOURCES from './sources.json';

const files = import.meta.glob('./places/*.json', { eager: true, import: 'default' });
const chapters = import.meta.glob('./story/*.json', { eager: true, import: 'default' });
// The islands' story from the beginning, in the order it happened: each name starts with its number. Chapters are told like places but stand nowhere.
export const CHAPTERS = Object.values(chapters).sort((a, b) => parseInt(a.name, 10) - parseInt(b.name, 10));
export const PLACES = Object.values(files).sort((a, b) => a.island.localeCompare(b.island) || a.name.localeCompare(b.name));
export { SOURCES };
