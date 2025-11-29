import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import { terser } from "rollup-plugin-terser";

export default {
  input: 'src/index.js', 
  output: {
    file: 'dist/tracker.min.js',
    format: 'iife',
    name: 'WebAnalyticsTracker',
    sourcemap: true,
  },
  plugins: [
    resolve(),
    commonjs(),
    terser({
      ecma: 2015,
      compress: {
        pure_getters: true,
        unsafe: true,
        unsafe_comps: true,
        warnings: false,
      },
      mangle: true,
    })
  ]
};
