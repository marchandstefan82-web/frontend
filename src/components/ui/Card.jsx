/**
 * Card Component
 * Container with shadow and rounded corners
 */

const Card = ({ 
  children, 
  className = '',
  padding = true,
  hover = false,
  onClick,
}) => {
  const baseClasses = 'bg-white rounded-lg shadow-sm';
  const paddingClasses = padding ? 'p-6' : '';
  const hoverClasses = hover ? 'hover:shadow-md transition-shadow duration-200 cursor-pointer' : '';
  const clickableClasses = onClick ? 'cursor-pointer' : '';
  
  return (
    <div 
      className={`${baseClasses} ${paddingClasses} ${hoverClasses} ${clickableClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;

