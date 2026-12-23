import webpack, { type Configuration, type Stats } from 'webpack';

/** Runs webpack without emitting any files */
export const runWebpack = (config: Configuration): Promise<Stats> =>
  new Promise((resolve, reject) => {
    const compiler = webpack({
      ...config,
      plugins: [
        ...(config.plugins ?? []),
        (compiler) => {
          compiler.hooks.shouldEmit.tap('test', () => false);
        },
      ],
    });

    compiler.run((error, stats) => {
      compiler.close((closeError) => {
        if (error || closeError) {
          reject(error ?? closeError);
        } else if (!stats) {
          reject(new Error('Webpack did not return any stats'));
        } else if (stats.hasErrors()) {
          reject(new Error(stats.toString('errors-only')));
        } else {
          resolve(stats);
        }
      });
    });
  });
