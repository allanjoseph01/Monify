import * as Icons from 'lucide-react';
import { LucideProps } from 'lucide-react';

interface DynamicIconProps extends LucideProps {
  name: string | undefined;
  fallback?: Icons.LucideIcon;
}

export default function DynamicIcon({ name, fallback: Fallback = Icons.Tag, ...props }: DynamicIconProps) {
  if (!name) return <Fallback {...props} />;

  // Convert kebab-case (shopping-cart) to PascalCase (ShoppingCart)
  const pascalName = name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

  const IconComponent = (Icons as any)[pascalName] || Fallback;

  return <IconComponent {...props} />;
}
