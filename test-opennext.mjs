// 测试 opennext 构建 nextjs16 项目的 middleware
import { onPreBuild, onBuild, onPostBuild } from '/Users/vincentlli/Documents/demo/netlify/opennext/dist/index.js';

const cwd = process.cwd();

const options = {
  cwd,
  constants: {
    PACKAGE_PATH: '',
  },
};

try {
  console.log('=== Step 1: onPreBuild ===');
  await onPreBuild(options);
  console.log('onPreBuild done\n');

  console.log('=== Step 2: onBuild ===');
  await onBuild(options);
  console.log('onBuild done\n');

  console.log('=== Step 3: onPostBuild (compileMiddleware) ===');
  await onPostBuild(options);
  console.log('onPostBuild done\n');

  console.log('✅ All steps completed successfully!');
} catch (err) {
  console.error('❌ Error:', err.message);
  console.error(err.stack);
  process.exit(1);
}
