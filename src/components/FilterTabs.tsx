import Icon from "@/components/Icon";
import type { IconName } from "@/lib/icon-paths";
import { cn } from "@/lib/utils";

interface FilterTabsProps<T extends string> {
  label: string;
  options: { id: T; label: string; icon: IconName }[];
  value: T;
  onChange: (value: T) => void;
}

function FilterTabs<T extends string>({ label, options, value, onChange }: FilterTabsProps<T>) {
  return (
    <div role="group" aria-label={label} className="panel flex w-fit max-w-full flex-wrap gap-1 p-1">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
          className={cn(
            "flex items-center gap-1 rounded-sm px-3 py-2 text-sm font-semibold leading-5 tracking-[0.1px] transition-colors sm:px-4",
            option.id === value
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-raised hover:text-foreground"
          )}
        >
          <Icon name={option.icon} size={16} />
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default FilterTabs;
