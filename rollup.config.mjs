import typescript from '@rollup/plugin-typescript';
import json from '@rollup/plugin-json';

export default {
  input: 'src/TwinoidGoals.ts',
  output: {
    format: 'cjs',
    exports: 'named',
    file: 'dist/TwinoidGoals.js',
  },
  plugins: [json(), typescript({
    exclude: ['**/exportXmlAsJson.ts', '**/parseJson.ts'],
    rootDir: 'src',
    declaration: true,
    declarationDir: 'dist/types',
  })]
};
