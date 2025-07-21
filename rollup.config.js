import resolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pkg = require("./package.json");

const banner = `/*!
 * ${pkg.name} v${pkg.version}
 * ${pkg.description}
 * ${pkg.homepage}
 *
 * Copyright (c) ${new Date().getFullYear()} ${pkg.author}
 * Licensed under ${pkg.license}
 */`;

export default [
  // ES Module build
  {
    input: "src/index.js",
    output: {
      file: "dist/index.esm.js",
      format: "es",
      banner
    },
    plugins: [resolve()]
  },

  // CommonJS build
  {
    input: "src/index.js",
    output: {
      file: "dist/index.js",
      format: "cjs",
      banner,
      exports: "auto"
    },
    plugins: [resolve()]
  },

  // UMD build (for browsers)
  {
    input: "src/index.js",
    output: {
      file: "dist/hover-img-slicer.umd.js",
      format: "umd",
      name: "ImageSlicer",
      banner
    },
    plugins: [resolve()]
  },

  // UMD minified build
  {
    input: "src/index.js",
    output: {
      file: "dist/hover-img-slicer.umd.min.js",
      format: "umd",
      name: "ImageSlicer",
      banner
    },
    plugins: [
      resolve(),
      terser({
        output: {
          comments: function(node, comment) {
            return (
              comment.type === "comment2" &&
              /@preserve|@license|@cc_on/i.test(comment.value)
            );
          }
        }
      })
    ]
  }
];
