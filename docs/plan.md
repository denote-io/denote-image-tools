# Plan for the first version of Image tools

Nothing below is implemented yet. The plan targets plugin API 1, so it uses only
what the [plugin SDK](https://github.com/denote-io/denote-plugin-sdk) offers
today: commands without arguments, a plain-text sidebar view, note events that
carry a path without content, reads and writes of existing notes while a command
runs, HTTPS requests to declared hosts, and declared executables.

"Current note" means the note opened or edited last, tracked as in
[denote-templates](https://github.com/denote-io/denote-templates/blob/main/src/currentNote.ts).
Command titles read `Image tools: <action>`, and results go to the sidebar view.
Whatever turns out to be impossible is dropped and listed in the README with the
host capability it needs. Tests use invented data.

## Specification

img tools ([repository](https://github.com/mbianchidev/img-tools)) is a browser app without a
command line or a way to receive a file, so the plugin works on files with
system tools and opens img tools for manual edits.
Executables: macos `/usr/bin/sips`, `/usr/bin/open`; linux `/usr/bin/magick`,
`/usr/bin/convert`, `/usr/bin/identify`, `/usr/bin/xdg-open`.

Image references: `![alt](path "title")`, `![[file.png]]`, `<img src>`; local
paths only, resolved against the note's folder then the vault root, never
outside the vault; png, jpg, jpeg, gif, webp, heic, tif, tiff, bmp.
Paths for the process are relative to its working directory: re-base as in
import-export, with `project-context`.

Commands: list the images of the current note (sidebar plus dynamic commands
per image, at most 20: reveal <file>, optimize <file>, convert <file> to the
format setting); inspect the images of the current note (dimensions and
format with `sips -g pixelWidth -g pixelHeight -g format`); open img tools
(setting `imgToolsUrl`, default `https://mbianchidev.github.io/img-tools/`,
in the default browser).
Optimize: resize to `maxWidth` when wider and re-encode JPEG at `jpegQuality`;
writes a NEW file `<name>.optimized.<ext>` next to the original and points the
note's reference to it. Convert: `sips -s format <f> <in> --out <out>`, same
rule. The original file is never changed. Check `sips --formats`
for what can be written and document it.
Settings: `maxWidth` (number, default 1600), `jpegQuality` (number 1 to 100,
default 82), `convertFormat` (select jpeg, png, heic, tiff), `imgToolsUrl`.
Permissions: commands, sidebar, note-events, workspace-write, process,
project-context.
Not yet possible: an editor inside Denote for crop and retouch, handing a
file to img tools, pasting images, Windows.
