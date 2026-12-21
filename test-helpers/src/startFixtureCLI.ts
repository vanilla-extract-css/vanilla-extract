import { parseArgs } from 'node:util';
import { startFixture, type TestServer } from './startFixture';

const fixtureTypes = {
  browser: true,
  'mini-css-extract': true,
  'style-loader': true,
  esbuild: true,
  'esbuild-runtime': true,
  'esbuild-next': true,
  'esbuild-next-runtime': true,
  vite: true,
  parcel: true,
  'next-16-app-pages-router': true,
} satisfies Record<TestServer['type'], true>;

const isFixtureType = (type: string): type is TestServer['type'] =>
  Object.hasOwn(fixtureTypes, type);

const {
  positionals: [fixtureName, ...extraPositionals],
  values: { type, hot, mode },
} = parseArgs({
  allowPositionals: true,
  allowNegative: true,
  options: {
    type: { type: 'string', default: 'mini-css-extract' },
    mode: { type: 'string' },
    hot: { type: 'boolean' },
  },
});

if (!fixtureName || extraPositionals.length > 0) {
  throw new Error('Expected exactly one fixture name');
}
if (!isFixtureType(type)) {
  throw new Error(`Unknown fixture type: ${type}`);
}
if (mode !== undefined && mode !== 'development' && mode !== 'production') {
  throw new Error(`Unknown fixture mode: ${mode}`);
}

startFixture(fixtureName, { type, hot, mode }).then((server) => {
  // eslint-disable-next-line no-console
  console.log('Fixture running on', server.url);
});
