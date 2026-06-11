import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { CronEditor } from './components/CronEditor';
import { ExecutionPreview } from './components/ExecutionPreview';
import { PresetPanel } from './components/PresetPanel';

function App() {
  const [expression, setExpression] = useState('0 9 * * 1-5');

  const handlePresetSelect = useCallback((expr: string) => {
    setExpression(expr);
  }, []);

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Hero section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">
            可视化 Cron 编辑器
          </h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">
            通过可视化界面创建 cron 表达式，实时预览执行计划，告别语法烦恼
          </p>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Left: Editor */}
          <div>
            <CronEditor expression={expression} onChange={setExpression} />
          </div>

          {/* Right: Preview */}
          <div>
            <ExecutionPreview expression={expression} />
          </div>
        </div>

        {/* Presets */}
        <div className="mb-8">
          <PresetPanel onSelect={handlePresetSelect} />
        </div>

        {/* Quick reference */}
        <div className="glass-card p-4 sm:p-6 mb-8 animate-fade-in">
          <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">
            快速参考
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <p className="text-xs font-medium text-dark-500 dark:text-dark-400 mb-1">分钟</p>
              <p className="font-mono text-xs text-dark-700 dark:text-dark-300">0-59</p>
            </div>
            <div>
              <p className="text-xs font-medium text-dark-500 dark:text-dark-400 mb-1">小时</p>
              <p className="font-mono text-xs text-dark-700 dark:text-dark-300">0-23</p>
            </div>
            <div>
              <p className="text-xs font-medium text-dark-500 dark:text-dark-400 mb-1">日期</p>
              <p className="font-mono text-xs text-dark-700 dark:text-dark-300">1-31</p>
            </div>
            <div>
              <p className="text-xs font-medium text-dark-500 dark:text-dark-400 mb-1">月份</p>
              <p className="font-mono text-xs text-dark-700 dark:text-dark-300">1-12</p>
            </div>
            <div>
              <p className="text-xs font-medium text-dark-500 dark:text-dark-400 mb-1">星期</p>
              <p className="font-mono text-xs text-dark-700 dark:text-dark-300">0-6 (0=周日)</p>
            </div>
            <div>
              <p className="text-xs font-medium text-dark-500 dark:text-dark-400 mb-1">通配符</p>
              <p className="font-mono text-xs text-dark-700 dark:text-dark-300">* 任意值</p>
            </div>
            <div>
              <p className="text-xs font-medium text-dark-500 dark:text-dark-400 mb-1">范围</p>
              <p className="font-mono text-xs text-dark-700 dark:text-dark-300">1-5</p>
            </div>
            <div>
              <p className="text-xs font-medium text-dark-500 dark:text-dark-400 mb-1">间隔</p>
              <p className="font-mono text-xs text-dark-700 dark:text-dark-300">*/5</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            CronCraft — 可视化 Cron 编辑器 · 数据在浏览器本地处理 ·{' '}
            <a href="https://github.com/watermelontip/croncraft" target="_blank" rel="noopener noreferrer"
              className="text-primary-500 hover:text-primary-400 transition-colors">
              GitHub
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;