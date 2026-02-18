import { motion } from 'framer-motion';
import { Construction } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const ComingSoon = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-full mb-6"
            >
                <Construction className="w-16 h-16 text-indigo-600 dark:text-indigo-400" />
            </motion.div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Coming Soon</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-md mb-8">
                We are working hard to bring you this feature. Stay tuned for updates!
            </p>
            <Button onClick={() => navigate(-1)} variant="secondary">
                Go Back
            </Button>
        </div>
    );
};

export default ComingSoon;
