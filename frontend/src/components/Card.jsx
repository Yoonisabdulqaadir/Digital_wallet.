import { motion } from 'framer-motion';

const Card = ({
    children,
    className = '',
    hover = true,
    gradient = false,
    ...props
}) => {
    const baseStyles = 'bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all duration-200';
    const hoverStyles = hover ? 'hover:shadow-md hover:-translate-y-0.5' : '';
    const gradientStyles = gradient ? 'gradient-border' : '';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`${baseStyles} ${hoverStyles} ${gradientStyles} ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export const StatsCard = ({
    title,
    value,
    trend,
    icon: Icon,
    iconColor = 'indigo',
    className = ''
}) => {
    const iconColors = {
        indigo: 'bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400',
        green: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400',
        red: 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400',
        yellow: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400',
        blue: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400',
    };

    return (
        <Card className={`p-6 ${className}`}>
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
                    <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
                    {trend && (
                        <p className={`mt-2 text-sm font-medium ${trend.positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                            {trend.value}
                        </p>
                    )}
                </div>
                {Icon && (
                    <div className={`p-3 rounded-lg ${iconColors[iconColor]}`}>
                        <Icon className="w-6 h-6" />
                    </div>
                )}
            </div>
        </Card>
    );
};

export default Card;
