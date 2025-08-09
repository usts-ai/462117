import React from 'react';
import { motion } from 'framer-motion';

interface RingtoneCardProps {
  id: string;
  name: string;
  duration: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
  index: number;
}

const RingtoneCard: React.FC<RingtoneCardProps> = ({ id, name, duration, isSelected, onSelect, index }) => {
  return (
    <motion.div 
      className={`p-4 rounded-xl shadow-md mb-3 ${isSelected ? 'bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-white' : 'bg-white'}`}
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(id)}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <motion.button 
            className="mr-3 w-8 h-8 rounded-full bg-opacity-30 flex items-center justify-center"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3"></polygon>
            </svg>
          </motion.button>
          <div>
            <h4 className={`font-semibold ${!isSelected && 'text-gray-800'}`}>{name}</h4>
            <p className={`text-xs ${isSelected ? 'text-blue-100' : 'text-gray-500'}`}>{duration}</p>
          </div>
        </div>
        <div className="flex items-center">
          <motion.div 
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              isSelected ? 'border-white bg-white' : 'border-gray-300'
            }`}
            whileTap={{ scale: 0.8 }}
          >
            {isSelected && (
              <motion.div 
                className="w-3 h-3 rounded-full bg-blue-500"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              />
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default RingtoneCard;
