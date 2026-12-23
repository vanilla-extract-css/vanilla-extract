import webpack, { type Configuration, type Stats } from 'webpack';

interface RunWebpackOptions {
  /** Resolve with the stats of a failed build, rather than rejecting */
  allowErrors?: boolean;
}

/** Runs webpack without emitting any files */
export const runWebpack = (
  config: Configuration,
  { allowErrors = false }: RunWebpackOptions = {},
): Promise<Stats> =>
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
        } else if (stats.hasErrors() && !allowErrors) {
          reject(new Error(stats.toString('errors-only')));
        } else {
          resolve(stats);
        }
      });
    });
  });
