# Muhammad's Vega Provider Source

Apni provider source for the Vega app. Is folder ko Vega app mein
provider source ke tor par add kiya jata hai.

## App mein add karna

Vega app → Settings → Providers → **+** → yeh link paste karein:

```
https://hammad3423944508.github.io/shoping/vega-providers
```

Phir source select karke providers (Archive Classics, Toons & Classic TV)
install kar lein.

## Structure

- `manifest.json` — providers ki list (naam, version, icon)
- `dist/archive/` — Archive Classics provider (Internet Archive ki
  public domain classic movies)
- `dist/toons/` — Toons & Classic TV provider (classic cartoons aur TV)
- Har provider mein 4 files: `catalog.js`, `posts.js`, `meta.js`,
  `stream.js`
- Provider icons abhi archive.org ki image service se aa rahe hain;
  apni pasand ki PNG icons `icons/` folder mein tayyar hain, jab woh
  repo mein upload ho jayein to `manifest.json` mein icon link badal
  diye jayein ge.

## Update karna

Kisi provider ki file badlein, `manifest.json` mein us provider ka
`version` barhayein, aur har file ke pehle do lines mein
`@vega-version` bhi wohi naya version likhein. App khud naya code
utha legi — nayi APK ki zaroorat nahi.
