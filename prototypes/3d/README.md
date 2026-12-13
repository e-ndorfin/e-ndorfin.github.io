# 3D homepage prototypes

Fourteen standalone three.js sketches explored for the homepage. They are not part of the Astro build and are not deployed.

- `index.html` is a gallery linking to every prototype; `thumbs/` holds its screenshots.
- 01–07 are interaction ideas in the site palette; 08–14 are style studies (brutalist, neo-brutalism, Y2K chrome, Swiss/Bauhaus, space-age, Memphis, dark glass).
- three.js 0.187.0 and cannon-es 0.20.0 load from cdn.jsdelivr.net, so an internet connection is needed.

To view, serve this folder over HTTP (ES modules don't load from `file://` in every browser):

```sh
python3 -m http.server -d prototypes/3d 8000
# then open http://localhost:8000/
```

Each page also accepts URL parameters that freeze a deterministic state for screenshots; they are documented in a comment at the top of each file.
