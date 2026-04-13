const tailwindcss = require('tailwindcss');
const autoprefixer = require('autoprefixer');

module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      // Find all oneOf rules and inject tailwind into every postcss-loader
      const traverseRules = (rules) => {
        rules.forEach((rule) => {
          if (rule.oneOf) traverseRules(rule.oneOf);
          if (Array.isArray(rule.use)) {
            rule.use.forEach((loader) => {
              if (
                loader &&
                typeof loader === 'object' &&
                loader.loader &&
                loader.loader.includes('postcss-loader')
              ) {
                const opts = loader.options?.postcssOptions;
                if (opts) {
                  opts.plugins = [tailwindcss, autoprefixer];
                }
              }
            });
          }
        });
      };

      if (webpackConfig.module?.rules) {
        traverseRules(webpackConfig.module.rules);
      }

      return webpackConfig;
    },
  },
};
