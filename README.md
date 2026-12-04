# Twinoid Goals

A simple, straight-forward package containing everything you need to handle Twinoid goals.

![](https://i.imgur.com/gL6Od52.png)

## Installation
```
npm i twinoid-goals
```

## Usage

```ts
import { alphabounce } from 'twinoid-goals';

const unlockedGoals = alphabounce.getUnlocked('planets', 6);
```

## More examples

### Get all goals for a specific game

```ts
import { alphabounce } from 'twinoid-goals';

const { goals } = alphabounce;
```

### Get all unlockable goals for an ID

```ts
import { alphabounce } from 'twinoid-goals';

const planets = alphabounce.get('planets');
```

## Development

Use Node.js 24 and the pnpm version pinned in `package.json`. Run
`corepack enable pnpm` if you use Corepack to manage pnpm.

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm test
```

`pnpm test` starts the browser demo at http://localhost:3000.

## Releases

Release Please opens a release PR on `main`. Merging it creates a GitHub release
and publishes the package to npm. The npm trusted publisher for `twinoid-goals`
must allow `npm publish` from the `release-please.yml` workflow in
`Zenoo/twinoid-goals`. The workflow rebuilds the library and checks that the npm
tarball contains only the JavaScript, declarations, manifest, and README at its root.

To preview the release tarball locally:

```sh
pnpm run stage-package
npm pack ./build/package --dry-run
```
