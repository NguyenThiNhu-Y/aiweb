import { ThemeToggle } from '@/components/theme-toggle';
import clsx from 'clsx';


export function SiteHeaderActions (props: {
  className?: string;
}) {
  const { className } = props;
  return (
    <div className={clsx('h-header w-full gap-0.5 items-center', className)}>
      <ThemeToggle />
    </div>
  );
}
