import postcss from 'postcss';
import prettier from 'prettier';
import litePreset from 'cssnano-preset-lite';

export const stylesheetName = 'main.css';

export async function getStylesheet(
  url: string,
  stylesheetName = 'main.css',
): Promise<string> {
  const response = await fetch(new URL(stylesheetName, url));
  // Just remove comments and normalize whitespace
  // https://cssnano.co/docs/what-are-optimisations/#what-optimisations-do-you-support%3F
  const plugins = litePreset().plugins.map(([createPlugin, options]) =>
    createPlugin(options),
  );
  const { css } = await postcss(plugins).process(await response.text(), {
    from: undefined,
  });

  return prettier.format(css, { parser: 'css' });
}
