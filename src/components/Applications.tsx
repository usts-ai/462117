import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AppCard from './AppCard';

const Applications: React.FC = () => {
  const [selectedApp, setSelectedApp] = useState<number | null>(null);

  const apps = [
    {
      id: 1,
      name: "WhatsApp",
      icon: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
      description: "Messagerie instantanée",
      selectedSongsCount: 3,
    },
    {
      id: 2,
      name: "Messenger",
      icon: "https://images.unsplash.com/photo-1614680376408-16a414517c9e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
      description: "Messagerie de Facebook",
      selectedSongsCount: 2,
    },
    {
      id: 3,
      name: "Instagram",
      icon: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
      description: "Partage de photos et vidéos",
      selectedSongsCount: 4,
    },
    {
      id: 4,
      name: "TikTok",
      icon: "https://images.unsplash.com/photo-1611605698335-8b1569810432?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
      description: "Vidéos courtes",
      selectedSongsCount: 1,
    },
    {
      id: 5,
      name: "Twitter",
      icon: "https://images.unsplash.com/photo-1611605698323-b1e99cfd37ea?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
      description: "Réseau social de micro-blogging",
      selectedSongsCount: 2,
    },
    {
      id: 6,
      name: "Slack",
      icon: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
      description: "Communication d'entreprise",
      selectedSongsCount: 0,
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Applications supportées</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            SoundSwitch est compatible avec toutes vos applications de réseaux sociaux préférées. Personnalisez chacune d'entre elles avec une sonnerie unique.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {apps.map((app, index) => (
            <AppCard 
              key={app.id}
              name={app.name}
              icon={app.icon}
              description={app.description}
              selectedSongsCount={app.selectedSongsCount}
              isActive={selectedApp === app.id}
              index={index}
            />
          ))}
        </div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button 
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir toutes les applications
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Applications;
