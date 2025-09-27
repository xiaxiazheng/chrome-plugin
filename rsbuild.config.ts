import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginSass } from '@rsbuild/plugin-sass';

export default defineConfig({
  html: {
    template: './public/index.html'
  },
  output: {
    // 关键：将资源路径设置为相对路径，以适应插件环境（插件不能读绝对路径）
    assetPrefix: './',
    // 如果你希望打包结果更整洁，可以指定输出到插件目录下的 dist 文件夹
    // distPath: {
    //   root: 'dist',
    //   // 也可以根据需要细化 js, css 等目录，但通常保持默认即可
    // }
  },
  plugins: [pluginReact(), pluginSass()],
});
