'use client';

interface SectionHeaderProps {
  title?: string;
  subtitle?: string;
  actionButton?: {
    label: string;
    onClick: () => void;
    icon?: React.ReactNode;
  };
}

export function SectionHeader({
  title,
  subtitle,
  actionButton,
}: SectionHeaderProps) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        {title && <h1 className="text-[24px] font-bold text-black">{title}</h1>}
        {subtitle && <p className="text-[16px] text-gray-600 mt-1">{subtitle}</p>}
      </div>
      {actionButton && (
        <button
          onClick={actionButton.onClick}
          className="flex items-center gap-2 h-[50px] px-4 py-2.5 bg-[#F5F7F9] border border-dashed border-[#0000003D] rounded-[12px] hover:bg-gray-100 transition-colors"
        >
          {actionButton.icon}
          <span className="text-sm font-medium text-black">
            {actionButton.label}
          </span>
        </button>
      )}
    </div>
  );
}
