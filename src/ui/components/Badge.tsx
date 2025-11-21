import './Badge.css';

interface BadgeProps {
  children: React.ReactNode;
  color?: 'red' | 'gold' | 'green' | 'blue' | 'purple' | 'gray' | 'cyan';
  border?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({ children, color = 'blue', border = true }) => {
  return (
    <span className={`badge badge-${color} ${border ? 'badge-border' : ''}`}>
      {children}
    </span>
  );
};
