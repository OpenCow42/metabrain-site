# metaBrain website

Static homepage for [metaBrain](https://metabrain.eu/) and the
[MetaBrainExplorer Mac app](https://apps.apple.com/app/id6773046596).

## Preview locally

Open `index.html` in a browser. To test captions and video seeking over HTTP,
serve this directory on loopback with a static server that supports byte ranges
and the `text/vtt` MIME type.

On macOS, WEBrick is one option:

```sh
ruby -rwebrick -e '
  mime_types = WEBrick::HTTPUtils::DefaultMimeTypes.merge("vtt" => "text/vtt")
  server = WEBrick::HTTPServer.new(BindAddress: "127.0.0.1", Port: 5173,
    DocumentRoot: Dir.pwd, MimeTypes: mime_types, FancyIndexing: false)
  trap("INT") { server.shutdown }
  server.start
'
```

Open `http://127.0.0.1:5173/`. The demo uses Explorer’s UI fixture screenshots
and the corresponding terminal example. Its chapter captions are in
`assets/explorer-demo.vtt`.

## Publishing

GitHub Pages serves the root of `main`. The canonical site at
`https://metabrain.eu/` is hosted separately. Publish the same static files
to both destinations, then verify the homepage, linked assets, and playback
from each URL. Keep the canonical URL, social preview, robots file, and
sitemap pointed at `https://metabrain.eu/`.
