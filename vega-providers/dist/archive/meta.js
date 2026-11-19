// @vega-provider archive
// @vega-version 1.0.0
module.exports = {
  getMeta: async ({link, providerContext}) => {
    const axios = providerContext.axios;
    const res = await axios.get(
      'https://archive.org/metadata/' + encodeURIComponent(link),
      {headers: Object.assign({}, providerContext.commonHeaders || {}, {'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'}), timeout: 20000},
    );
    const data = res.data || {};
    const md = data.metadata || {};
    const EXT_PRIORITY = {
      '.mp4': 0,
      '.mkv': 1,
      '.webm': 2,
      '.ogv': 3,
      '.mpg': 4,
      '.mpeg': 5,
      '.avi': 6,
    };
    const files = (data.files || [])
      .map(f => {
        const n = (f.name || '').toLowerCase();
        const ext = Object.keys(EXT_PRIORITY).find(e => n.endsWith(e));
        if (!ext || f.source === 'metadata') return null;
        return {
          name: f.name,
          ext: ext,
          height: parseInt(f.height || '0', 10) || 0,
          size: parseInt(f.size || '0', 10) || 0,
        };
      })
      .filter(Boolean)
      .sort(
        (a, b) =>
          EXT_PRIORITY[a.ext] - EXT_PRIORITY[b.ext] ||
          b.height - a.height ||
          b.size - a.size,
      )
      .slice(0, 4);
    const directLinks = files.map(f => ({
      title:
        (f.height ? f.height + 'p' : 'Video') +
        ' - ' +
        Math.max(1, Math.round(f.size / 1048576)) +
        ' MB',
      link:
        'https://archive.org/download/' +
        link +
        '/' +
        encodeURIComponent(f.name),
      type: 'movie',
    }));
    const synopsis = String(md.description || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const year = md.date ? String(md.date).slice(0, 4) : '';
    const tags = ['Public Domain', 'Archive.org'];
    if (year) tags.push(year);
    return {
      title: md.title || link,
      image: 'https://archive.org/services/img/' + link,
      poster: 'https://archive.org/services/img/' + link,
      synopsis: synopsis || 'Public domain classic from the Internet Archive.',
      type: 'movie',
      tags: tags,
      cast: md.creator
        ? [Array.isArray(md.creator) ? md.creator.join(', ') : md.creator]
        : [],
      linkList: [{title: 'Archive.org', directLinks: directLinks}],
    };
  },
};
