import React from 'react';
import { motion } from 'framer-motion';

interface AppCardProps {
  name: string;
  icon: string;
  description: string;
  selectedSongsCount: number;
  isActive: boolean;
  index: number;
}

const AppCard: React.FC<AppCardProps> = ({ name, icon, description, selectedSongsCount, isActive, index }) => {
  return (
    <motion.div 
      className={`p-4 rounded-xl shadow-lg ${isActive ? 'bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] text-white' : 'bg-white'}`}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center space-x-4">
        <motion.img 
          src={icon} 
          alt={name} 
          className="w-16 h-16 rounded-lg shadow-md object-cover"
          whileHover={{ rotate: 5 }}
        />
        <div>
          <h3 className={`font-bold text-lg ${!isActive && 'text-gray-800'}`}>{name}</h3>
          <p className={`text-sm ${isActive ? 'text-blue-100' : 'text-gray-600'}`}>{description}</p>
        </div>
      </div>
      
      <div className={`mt-4 flex justify-between items-center ${isActive ? 'text-blue-100' : 'text-gray-600'}`}>
        <span className="text-sm">{selectedSongsCount} sonneries assignées</span>
        <motion.button 
          className={`px-3 py-1 rounded-full text-sm ${isActive ? 'bg-white text-blue-500' : 'bg-blue-500 text-white'} shadow-md`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isActive ? 'Configurer' : 'Activer'}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default AppCard;
