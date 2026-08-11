import { defineGkdSubscription } from '@gkd-kit/define';
import { batchImportApps } from '@gkd-kit/tools';
import categories from './categories';
import globalGroups from './globalGroups';

export default defineGkdSubscription({
  id: 233,
  name: 'ewt_rule',
  version: 0,
  author: 'zhangsanYYNB',
  checkUpdateUrl: './gkd.version.json5',
  supportUri: 'https://github.com/zhangsanYYNB/ewt_rule',
  categories,
  globalGroups,
  apps: await batchImportApps(`${import.meta.dirname}/apps`),
});
