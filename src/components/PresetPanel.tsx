import { presets } from '../lib/presets';

interface PresetPanelProps {
  onSelect: (expression: string) => void;
}

export function PresetPanel({ onSelect }: PresetPanelProps) {
  const categories = Array.from(new Set(presets.map(p => p.category)));

  return (
    <div className="glass-card p-4 sm:p-6 animate-fade-in">
      <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">
        常用模板
      </h2>

      <div className="space-y-4">
        {categories.map((category) => (
          <div key={category}>
            <p className="text-xs font-medium text-dark-500 dark:text-dark-400 mb-2">
              {category}
            </p>
            <div className="flex flex-wrap gap-2">
              {presets
                .filter((p) => p.category === category)
                .map((preset) => (
                  <button
                    key={preset.expression}
                    onClick={() => onSelect(preset.expression)}
                    className="px-3 py-1.5 text-xs rounded-full bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-all group"
                    title={preset.description}
                  >
                    <span className="group-hover:hidden">{preset.name}</span>
                    <span className="hidden group-hover:inline font-mono text-[10px]">{preset.expression}</span>
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}