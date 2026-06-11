import { useCallback } from 'react';

interface CronEditorProps {
  expression: string;
  onChange: (expression: string) => void;
}

const FIELDS = [
  { name: 'minute', label: '分钟', placeholder: '0-59', range: [0, 59] },
  { name: 'hour', label: '小时', placeholder: '0-23', range: [0, 23] },
  { name: 'day', label: '日期', placeholder: '1-31', range: [1, 31] },
  { name: 'month', label: '月份', placeholder: '1-12', range: [1, 12] },
  { name: 'weekday', label: '星期', placeholder: '0-6 (0=周日)', range: [0, 6] },
];

const QUICK_OPTIONS: Record<string, { label: string; value: string }[]> = {
  minute: [
    { label: '每分钟', value: '*' },
    { label: '每5分钟', value: '*/5' },
    { label: '每10分钟', value: '*/10' },
    { label: '每15分钟', value: '*/15' },
    { label: '每30分钟', value: '*/30' },
    { label: '整点', value: '0' },
  ],
  hour: [
    { label: '每小时', value: '*' },
    { label: '每2小时', value: '*/2' },
    { label: '每6小时', value: '*/6' },
    { label: '每12小时', value: '*/12' },
    { label: '午夜', value: '0' },
    { label: '早上8点', value: '8' },
    { label: '中午12点', value: '12' },
    { label: '下午6点', value: '18' },
  ],
  day: [
    { label: '每天', value: '*' },
    { label: '每月1号', value: '1' },
    { label: '每月15号', value: '15' },
    { label: '月底', value: 'L' },
  ],
  month: [
    { label: '每月', value: '*' },
    { label: '每季度', value: '*/3' },
    { label: '每半年', value: '*/6' },
    { label: '1月', value: '1' },
    { label: '6月', value: '6' },
    { label: '12月', value: '12' },
  ],
  weekday: [
    { label: '每天', value: '*' },
    { label: '工作日', value: '1-5' },
    { label: '周末', value: '0,6' },
    { label: '周一', value: '1' },
    { label: '周五', value: '5' },
    { label: '周日', value: '0' },
  ],
};

export function CronEditor({ expression, onChange }: CronEditorProps) {
  const parts = expression.split(' ');
  const updateField = useCallback((index: number, value: string) => {
    const newParts = [...parts];
    while (newParts.length < 5) newParts.push('*');
    newParts[index] = value;
    onChange(newParts.join(' '));
  }, [parts, onChange]);

  return (
    <div className="glass-card p-4 sm:p-6 animate-fade-in">
      <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">
        可视化编辑
      </h2>

      <div className="space-y-4">
        {FIELDS.map((field, index) => (
          <div key={field.name} className="flex items-center gap-3">
            <div className="w-16 text-xs font-medium text-dark-500 dark:text-dark-400 text-right">
              {field.label}
            </div>
            <input
              type="text"
              value={parts[index] || '*'}
              onChange={(e) => updateField(index, e.target.value)}
              placeholder={field.placeholder}
              className="flex-1 px-3 py-2 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:border-primary-500 dark:focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 outline-none font-mono text-sm text-dark-800 dark:text-dark-200 transition-all"
            />
            <div className="flex flex-wrap gap-1 flex-1">
              {(QUICK_OPTIONS[field.name] || []).slice(0, 4).map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => updateField(index, opt.value)}
                  className={`px-2 py-1 text-[10px] rounded-full transition-all ${
                    parts[index] === opt.value
                      ? 'bg-primary-500 text-white'
                      : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-primary-100 dark:hover:bg-primary-900/30'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-dark-200/50 dark:border-dark-700/50">
        <div className="flex items-center gap-2">
          <span className="text-xs text-dark-500 dark:text-dark-400">表达式:</span>
          <code className="px-3 py-1.5 rounded-lg bg-dark-100 dark:bg-dark-800 font-mono text-sm text-primary-600 dark:text-primary-400">
            {expression}
          </code>
        </div>
      </div>
    </div>
  );
}