// @vega-provider archive
// @vega-version 1.0.0
module.exports = {
  getStream: async ({link}) => {
    if (!link) return [];
    const m = /\.([a-z0-9]+)(?:\?|$)/i.exec(link);
    const type = m ? m[1].toLowerCase() : 'mp4';
    return [{server: 'Archive.org', link: link, type: type}];
  },
};
