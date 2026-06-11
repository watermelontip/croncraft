import { useMemo } from 'react';
import cronParser from 'cron-parser';

interface ExecutionPreviewProps {
  expression: string;
}

export function ExecutionPreview({ expression }: ExecutionPreviewProps) {
  const executions = useMemo(() => {
    try {
      const interval = cronParser.parseExpression(expression);
      const dates: Date[] = [];
      for (let i = 0; i < 10; i++) {
        dates.push(interval.next().toDate());
      }
      return dates;
    } catch {
      return [];
    }
  }, [expression]);

  const description = useMemo(() => {
    try {
      const parts = expression.split(' ');
      if (parts.length !== 5) return '无效的表达式';

      const [min, hour, day, month, weekday] = parts;

      let desc = '';

      // Weekday
      if (weekday === '*') {
        desc += '每天';
      } else if (weekday === '1-5') {
        desc += '工作日';
      } else if (weekday === '0,6') {
        desc += '周末';
      } else if (weekday.includes(',')) {
        const days = weekday.split(',').map(d => ['周日','周一','周二','周三','周四','周五','周六'][parseInt(d)] || d);
        desc += days.join('、');
      } else if (weekday.includes('-')) {
        const [start, end] = weekday.split('-');
        desc += `${['周日','周一','周二','周三','周四','周五','周六'][parseInt(start)] || start}到${['周日','周一','周二','周三','周四','周五','周六'][parseInt(end)] || end}`;
      } else {
        desc += ['周日','周一','周二','周三','周四','周五','周六'][parseInt(weekday)] || weekday;
      }

      // Time
      if (hour === '*' && min === '*') {
        desc += '每分钟';
      } else if (hour === '*') {
        if (min.startsWith('*/')) {
          desc += `每${min.slice(2)}分钟`;
        } else {
          desc += `每小时第${min}分钟`;
        }
      } else if (min === '*') {
        desc += `每分钟`;
      } else {
        if (hour.startsWith('*/')) {
          desc += `每${hour.slice(2)}小时`;
          if (min !== '0') desc += `第${min}分钟`;
        } else {
          desc += `${hour.padStart(2, '0')}:${min.padStart(2, '0')}`;
        }
      }

      // Day/Month
      if (day !== '*') {
        if (day === 'L') {
          desc += '月底';
        } else {
          desc += `每月${day}号`;
        }
      }
      if (month !== '*') {
        if (month.startsWith('*/')) {
          desc += `每${month.slice(2)}个月`;
        } else {
          desc += `${month}月`;
        }
      }

      return desc;
    } catch {
      return '无法解析';
    }
  }, [expression]);

  const isValid = executions.length > 0;

  return (
    <div className="glass-card p-4 sm:p-6 animate-fade-in">
      <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">
        执行预览
      </h2>

      {/* Description */}
      <div className="p-3 rounded-lg bg-primary-50 dark:bg-primary-900/20 border border-primary-200/50 dark:border-primary-700/30 mb-4">
        <p className="text-sm font-medium text-primary-700 dark:text-primary-300">
          {isValid ? description : '⚠️ 无效的 Cron 表达式'}
        </p>
      </div>

      {/* Next executions */}
      {isValid ? (
        <div className="space-y-2">
          <p className="text-xs text-dark-500 dark:text-dark-400 mb-2">
            接下来 10 次执行时间:
          </p>
          {executions.map((date, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-dark-50 dark:bg-dark-900 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
            >
              <span className="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-[10px] font-medium text-primary-600 dark:text-primary-400">
                {index + 1}
              </span>
              <span className="font-mono text-sm text-dark-800 dark:text-dark-200">
                {date.toLocaleString('zh-CN', {
                  year: 'numeric',
                  month: '2-digit',
                  day: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                  weekday: 'short',
                })}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center h-32 text-dark-400 dark:text-dark-600">
          <p className="text-sm">请输入有效的 Cron 表达式</p>
        </div>
      )}
    </div>
  );
}