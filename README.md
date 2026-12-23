# Maestro Ad Frames

Create three editable LinkedIn ads in Figma Design. The local plugin adds a landscape frame (1200 × 628), a square frame (1200 × 1200), and a portrait frame (720 × 900). Each has editable brand, headline, and call-to-action text, plus a separate illustration. A fourth frame contains the instructions.

[View all three layouts and the setup guide](https://timkeeeeeen.github.io/maestro-ad-frames/)

![Example of the campaign report ad](docs/landscape.svg)

## Try the development build

You need the [Figma desktop app](https://developers.figma.com/docs/plugins/plugin-quickstart-guide/) and permission to run development plugins. The TypeScript build and simulated import tests pass. Native Figma testing is pending. Use a blank file for your first run.

1. Download or clone this repository. In Figma Design, create a **new** local plugin for this example. Choose a plugin that runs once without a UI. Save the starter in its own folder and back it up. Keep the plugin ID assigned by Figma.
2. Confirm that the starter’s manifest has `"main": "code.js"`, includes `"figma"` in `editorType`, and uses `"documentAccess": "dynamic-page"`. Set `"networkAccess": {"allowedDomains": ["none"]}`. Copy [docs/code.js](docs/code.js) into the starter folder beside its manifest. Stop any build watcher in the starter before copying.
3. Open a blank design page. Run the plugin from **Plugins → Development**. Select the three ad frames and review their copy. Inter Bold must be available.
4. Edit the text and line breaks. Check the arrow and spacing at full size. Export the three ads as separate PNGs at 1×. Leave the instructions out of the export.
5. Use [Maestro’s LinkedIn ad mockup](https://maestrogtm.com/linkedin-ad-mockup/) to check the exported PNG with your headline and intro. Review portrait on mobile.

### Optional manifest helper

With Node 22 or later, run this in the downloaded repository. Supply the path to the new starter’s manifest and an output folder that does not exist.

```sh
node manifest.cjs /path/to/starter/manifest.json prepared
```

The helper reads the editor type and ID and prepares a minimal manifest with network access disabled. It leaves the starter untouched. **Copy both files from prepared back into the registered starter folder** after backing it up. Figma still uses the registered path. You can now continue at step 3.

### Troubleshooting

- If the old starter runs, check the registered folder and stop its TypeScript watcher.
- If you switch pages while the font loads, run the plugin again on the intended page.
- If a previous import remains at the top level, use a new page. The plugin skips a second import on that page.
- If you prefer to work in a browser, [edit the designs here](https://timkeeeeeen.github.io/maestro-ad-copy-check/). SVG import can turn text into outlines.

[Ask a setup question or share an export issue](https://github.com/timkeeeeeen/maestro-ad-frames/discussions). Use fictional examples and keep client files private.

## Build and test

```sh
npm ci --ignore-scripts
npm run build
npm test
```

The build compiles code.ts against the Figma plugin API. Tests cover dimensions, nine editable text layers, guide links, duplicate detection, rollback on errors, and manifest handling. A desktop test should also verify line wrapping, the illustration, both guide links, and the three exported PNG dimensions.

The plugin runs locally and requests no network access. The two links in the instruction frame open external pages when clicked. [MIT license](LICENSE).
