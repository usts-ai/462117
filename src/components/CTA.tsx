import React from 'react';
import { motion } from 'framer-motion';

const CTA: React.FC = () => {
  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background design elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-[#00C9FF] to-transparent opacity-20"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-tr from-[#7B1FA2] to-transparent opacity-20"></div>
      
      {/* Animated circles in background */}
      <motion.div 
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-blue-500 opacity-10"
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, -10, 0],
          y: [0, 10, 0]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      <motion.div 
        className="absolute -bottom-40 -left-20 w-96 h-96 rounded-full bg-purple-500 opacity-10"
        animate={{ 
          scale: [1, 1.1, 1],
          x: [0, 15, 0],
          y: [0, -15, 0]
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />

      <div className="container mx-auto px-6 relative">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] rounded-2xl shadow-xl overflow-hidden">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-2/3 p-8 md:p-12">
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-white mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                Prêt à personnaliser vos notifications ?
              </motion.h2>
              
              <motion.p 
                className="text-blue-100 mb-8 md:text-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                Téléchargez SoundSwitch dès maintenant et donnez une identité sonore unique à chacune de vos applications de réseaux sociaux. Ne manquez plus jamais une notification importante !
              </motion.p>
              
              <motion.div 
                className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <motion.button 
                  className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-blue-50 transition-colors duration-300 flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.9 5c1.2.7 2 2 2.1 3.4v7.2c-.1 1.4-.9 2.7-2.1 3.4l-6.6 3.8c-.8.5-1.8.5-2.6 0L2.1 19c-1.2-.7-2-2-2.1-3.4V8.4C.1 7 .9 5.7 2.1 5L8.7 1.2c.8-.5 1.8-.5 2.6 0L17.9 5zM12 6.5c-.3 0-.5.2-.5.5v10c0 .3.2.5.5.5s.5-.2.5-.5V7c0-.3-.2-.5-.5-.5zm-1.5 0c-.3 0-.5.2-.5.5v10c0 .3.2.5.5.5s.5-.2.5-.5V7c0-.3-.2-.5-.5-.5zm3 0c-.3 0-.5.2-.5.5v10c0 .3.2.5.5.5s.5-.2.5-.5V7c0-.3-.2-.5-.5-.5z"></path>
                  </svg>
                  <span>Google Play</span>
                </motion.button>
                
                <motion.button 
                  className="bg-transparent border-2 border-white text-white font-semibold py-3 px-8 rounded-full hover:bg-white hover:bg-opacity-10 transition-colors duration-300 flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"></path>
                  </svg>
                  <span>Notre site web</span>
                </motion.button>
              </motion.div>
            </div>
            
            <div className="hidden md:block md:w-1/3 relative">
              {/* Decorative image */}
              <motion.div 
                className="absolute inset-0 bg-black bg-opacity-20"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="h-full flex items-center justify-center">
                  <div className="relative w-40 h-80 bg-white rounded-3xl border-8 border-gray-800 shadow-2xl overflow-hidden">
                    {/* Phone screen content - app interface mockup */}
                    <div className="h-full bg-gradient-to-br from-blue-400 to-purple-500 p-3">
                      <div className="h-1 w-10 bg-gray-300 rounded-full mx-auto mb-3"></div>
                      
                      <div className="text-center text-white text-xs mb-4 mt-2">
                        <h4 className="font-bold text-sm">SoundSwitch</h4>
                      </div>
                      
                      <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-2 mb-2">
                        <div className="w-full h-1.5 bg-white bg-opacity-30 rounded-full mb-1.5"></div>
                        <div className="w-2/3 h-1.5 bg-white bg-opacity-30 rounded-full"></div>
                      </div>
                      
                      {/* App items */}
                      {[1, 2, 3, 4].map((item) => (
                        <motion.div 
                          key={item}
                          className="bg-white bg-opacity-20 backdrop-blur-sm rounded-lg p-2 mb-2 flex items-center"
                          whileHover={{ x: 5 }}
                        >
                          <div className="w-6 h-6 rounded-full bg-white mr-2"></div>
                          <div>
                            <div className="w-16 h-1.5 bg-white bg-opacity-70 rounded-full mb-1"></div>
                            <div className="w-10 h-1.5 bg-white bg-opacity-40 rounded-full"></div>
                          </div>
                        </motion.div>
                      ))}
                      
                      {/* Bottom navigation */}
                      <div className="absolute bottom-3 inset-x-3">
                        <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full h-1 mx-auto w-12"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
