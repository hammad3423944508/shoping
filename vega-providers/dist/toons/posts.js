// @vega-provider toons
// @vega-version 1.0.0
const FILTERS = {
  cartoons: {
    q: 'collection:animationandcartoons AND mediatype:movies AND format:"h.264"',
    sort: 'downloads desc',
  },
  classictv: {
    q: 'collection:classic_tv AND mediatype:movies AND format:"h.264"',
    sort: 'downloads desc',
  },
  newtoons: {
    q: 'collection:animationandcartoons AND mediatype:movies AND format:"h.264"',
    sort: 'publicdate desc',
  },
};

const SEARCH_SCOPE =
  'collection:(animationandcartoons OR classic_tv)';

async function fetchPosts(providerContext, query, sort, page) {
  const axios = providerContext.axios;
  const url =
    'https://archive.org/advancedsearch.php?q=' +
    encodeURIComponent(query) +
    '&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=year' +
    '&rows=24&page=' +
    (page || 1) +
    '&sort%5B%5D=' +
    encodeURIComponent(sort) +
    '&output=json';
  const res = await axios.get(url, {
    headers: Object.assign({}, providerContext.commonHeaders || {}, {
      'User-Agent':
        'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
    }),
    timeout: 20000,
  });
  const docs =
    (res.data && res.data.response && res.data.response.docs) || [];
  return docs
    .filter(d => d && d.identifier)
    .map(d => ({
      title: d.title || d.identifier,
      link: d.identifier,
      image: 'https://archive.org/services/img/' + d.identifier,
    }));
}

module.exports = {
  getPosts: async ({filter, page, providerContext}) => {
    const f = FILTERS[filter] || FILTERS.cartoons;
    return fetchPosts(providerContext, f.q, f.sort, page);
  },
  getSearchPosts: async ({searchQuery, page, providerContext}) => {
    const clean = String(searchQuery || '').replace(/[()"]/g, ' ').trim();
    if (!clean) return [];
    const q =
      'title:(' + clean + ') AND mediatype:movies AND format:"h.264" AND ' +
      SEARCH_SCOPE;
    return fetchPosts(providerContext, q, 'downloads desc', page);
  },
};
