// 直接测试 opennext middleware 编译步骤
import { onPostBuild } from '/Users/vincentlli/Documents/demo/netlify/opennext/dist/index.js';

const cwd = process.cwd();

const options = {
  cwd,
  constants: {
    PACKAGE_PATH: '',
  },
};

try {
  console.log('=== Testing compileMiddleware (onPostBuild) ===');
  await onPostBuild(options);
  console.log('\n✅ Middleware compilation completed successfully!');
} catch (err) {
  console.error('\n❌ Error:', err.message);
  console.error(err.stack);
  process.exit(1);
}
