export const getAvailableGenreSeeds = async (): Promise<string[]> => {
  // 1383 official Spotify genres from https://gist.github.com/andytlr/4104c667a62d8145aa3a
  const genres = await import('../data/genres.json').then((m) => m.default);
  return genres;
};

export const openGenreRadio = (genre: string) => {
  // Open Spotify search for genre
  const url = `spotify:search:genre:"${encodeURIComponent(genre)}"`;
  window.location.href = url;
};
