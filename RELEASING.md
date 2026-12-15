# Releasing

This project uses [Semantic Versioning](https://semver.org/): `MAJOR.MINOR.PATCH`.
The `version` in `package.json` has no `v` prefix; Git tags use one.

## Version rules

- **MAJOR**: incompatible changes to the plugin contract or supported DSH UI.
- **MINOR**: backwards-compatible features or newly verified DSH versions.
- **PATCH**: backwards-compatible fixes, documentation changes, and metadata updates.

## Release steps

1. Move entries under `[Unreleased]` in `CHANGELOG.md` into a new dated version section.
2. Update `version` in `package.json`. Update the READMEs if behavior or compatibility changed.
3. Check the bundle:

   ```sh
   node --check index.js
   node --check client.js
   ```

4. Commit as `chore(release): vX.Y.Z` and tag that commit:

   ```sh
   git add -A
   git commit -m "chore(release): vX.Y.Z"
   git tag -a "vX.Y.Z" -m "vX.Y.Z"
   ```

5. Push the commit and tag.
6. Optionally, publish the package to npm from that clean, tagged commit:

   ```sh
   pnpm publish --access public
   ```

7. Create a GitHub Release from the tag.

The initial release is `1.0.0` (tag `v1.0.0`).
