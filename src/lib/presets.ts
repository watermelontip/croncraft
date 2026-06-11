export interface Preset {
  name: string;
  expression: string;
  description: string;
  category: string;
}

export const presets: Preset[] = [
  { name: '每分钟', expression: '* * * * *', description: '每分钟执行一次', category: '频率' },
  { name: '每5分钟', expression: '*/5 * * * *', description: '每5分钟执行一次', category: '频率' },
  { name: '每15分钟', expression: '*/15 * * * *', description: '每15分钟执行一次', category: '频率' },
  { name: '每30分钟', expression: '*/30 * * * *', description: '每30分钟执行一次', category: '频率' },
  { name: '每小时', expression: '0 * * * *', description: '每小时整点执行', category: '频率' },
  { name: '每天午夜', expression: '0 0 * * *', description: '每天凌晨0点执行', category: '每日' },
  { name: '每天早上8点', expression: '0 8 * * *', description: '每天早上8点执行', category: '每日' },
  { name: '每天晚上10点', expression: '0 22 * * *', description: '每天晚上10点执行', category: '每日' },
  { name: '工作日9点', expression: '0 9 * * 1-5', description: '周一到周五早上9点', category: '工作日' },
  { name: '工作日18点', expression: '0 18 * * 1-5', description: '周一到周五下午6点', category: '工作日' },
  { name: '每周一', expression: '0 9 * * 1', description: '每周一早上9点', category: '每周' },
  { name: '每周五', expression: '0 17 * * 5', description: '每周五下午5点', category: '每周' },
  { name: '每周日', expression: '0 10 * * 0', description: '每周日上午10点', category: '每周' },
  { name: '每月1号', expression: '0 0 1 * *', description: '每月1号凌晨0点', category: '每月' },
  { name: '每月15号', expression: '0 0 15 * *', description: '每月15号凌晨0点', category: '每月' },
  { name: '每季度', expression: '0 0 1 */3 *', description: '每季度第一天凌晨0点', category: '特殊' },
  { name: '每年1月1号', expression: '0 0 1 1 *', description: '每年1月1号凌晨0点', category: '特殊' },
  { name: '每2小时', expression: '0 */2 * * *', description: '每2小时执行一次', category: '频率' },
  { name: '每6小时', expression: '0 */6 * * *', description: '每6小时执行一次', category: '频率' },
  { name: '每12小时', expression: '0 */12 * * *', description: '每12小时执行一次', category: '频率' },
];