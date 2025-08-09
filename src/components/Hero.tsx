import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden pt-24 pb-12 md:pt-32 md:pb-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] opacity-90 z-0"></div>
      
      {/* Animated circles in background */}
      <motion.div 
        className="absolute top-20 right-10 w-64 h-64 rounded-full bg-white opacity-10"
        animate={{ 
          scale: [1, 1.2, 1],
          x: [0, 20, 0],
          y: [0, -20, 0]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      <motion.div 
        className="absolute bottom-10 left-20 w-80 h-80 rounded-full bg-white opacity-10"
        animate={{ 
          scale: [1, 1.1, 1],
          x: [0, -30, 0],
          y: [0, 30, 0]
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 text-center md:text-left">
            <motion.h1 
              className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Personnalisez vos <span className="text-yellow-300">notifications</span> comme jamais auparavant
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-blue-100 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Attribuez des sonneries uniques à chacune de vos applications de réseaux sociaux et ne manquez plus jamais une notification importante.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.button 
                className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-blue-50 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Télécharger
              </motion.button>
              <motion.button 
                className="bg-transparent border-2 border-white text-white font-semibold py-3 px-8 rounded-full hover:bg-white hover:bg-opacity-10 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                En savoir plus
              </motion.button>
            </motion.div>
          </div>
          
          <div className="md:w-1/2 mt-12 md:mt-0">
            <motion.div 
              className="relative mx-auto"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {/* Phone mockup */}
              <div className="relative mx-auto w-64 h-[500px] md:w-72 md:h-[560px] bg-gray-900 rounded-[3rem] shadow-xl border-[10px] border-gray-900 overflow-hidden">
                {/* Screen content */}
                <div className="absolute inset-0 bg-white rounded-[2rem] overflow-hidden">
                  {/* App interface mockup */}
                  <div className="h-full bg-gray-50">
                    {/* Status bar */}
                    <div className="h-8 bg-blue-500 flex justify-between items-center px-4">
                      <span className="text-xs text-white">14:25</span>
                      <div className="flex space-x-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 10a6 6 0 00-6-6"></path>
                          <path d="M18 6v4h-4"></path>
                          <path d="M6 14a6 6 0 006 6"></path>
                          <path d="M6 18v-4h4"></path>
                        </svg>
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 8.5c0-.28.22-.5.5-.5h4a.5.5 0 01.5.5v15a.5.5 0 01-.5.5h-4a.5.5 0 01-.5-.5v-15z"></path>
                          <path d="M11 18.5c0-.28.22-.5.5-.5h4a.5.5 0 01.5.5v5a.5.5 0 01-.5.5h-4a.5.5 0 01-.5-.5v-5z"></path>
                          <path d="M16 13.5c0-.28.22-.5.5-.5h4a.5.5 0 01.5.5v10a.5.5 0 01-.5.5h-4a.5.5 0 01-.5-.5v-10z"></path>
                          <path d="M2 4v.5"></path>
                          <path d="M2 1v.5"></path>
                          <path d="M6 4v.5"></path>
                          <path d="M6 1v.5"></path>
                          <path d="M10 4v.5"></path>
                          <path d="M10 1v.5"></path>
                        </svg>
                      </div>
                    </div>
                    
                    {/* App header */}
                    <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                      <h3 className="text-lg font-semibold mb-1">SoundSwitch</h3>
                      <p className="text-xs">Personnalisez vos notifications</p>
                    </div>
                    
                    {/* App content */}
                    <div className="p-3">
                      <div className="rounded-lg bg-white shadow-md p-3 mb-3 flex items-center">
                        <div className="w-10 h-10 rounded-full bg-green-500 mr-3 flex-shrink-0 flex items-center justify-center text-white">
                          W
                        </div>
                        <div>
                          <h4 className="text-sm font-medium">WhatsApp</h4>
                          <div className="h-2 w-28 bg-blue-100 rounded-full mt-1">
                            <div className="h-2 w-3/4 bg-blue-500 rounded-full"></div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="rounded-lg bg-white shadow-md p-3 mb-3 flex items-center">
                        <div className="w-10 h-10 rounded-full bg-blue-500 mr-3 flex-shrink-0 flex items-center justify-center text-white">
                          M
                        </div>
                        <div>
                          <h4 className="text-sm font-medium">Messenger</h4>
                          <div className="h-2 w-28 bg-blue-100 rounded-full mt-1">
                            <div className="h-2 w-1/2 bg-blue-500 rounded-full"></div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="rounded-lg bg-white shadow-md p-3 flex items-center">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 mr-3 flex-shrink-0 flex items-center justify-center text-white">
                          I
                        </div>
                        <div>
                          <h4 className="text-sm font-medium">Instagram</h4>
                          <div className="h-2 w-28 bg-blue-100 rounded-full mt-1">
                            <div className="h-2 w-1/4 bg-blue-500 rounded-full"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Floating action button */}
                    <div className="absolute bottom-4 right-4">
                      <motion.div 
                        className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg flex items-center justify-center"
                        animate={{ 
                          scale: [1, 1.1, 1],
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          repeatType: "reverse"
                        }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="12" y1="5" x2="12" y2="19"></line>
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                      </motion.div>
                    </div>
                    
                    {/* Navigation bar */}
                    <div className="absolute bottom-0 inset-x-0 h-12 bg-white border-t border-gray-200 flex justify-around items-center">
                      <div className="w-12 h-12 flex items-center justify-center text-blue-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                          <polyline points="9 22 9 12 15 12 15 22"></polyline>
                        </svg>
                      </div>
                      <div className="w-12 h-12 flex items-center justify-center text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                          <line x1="8" y1="21" x2="16" y2="21"></line>
                          <line x1="12" y1="17" x2="12" y2="21"></line>
                        </svg>
                      </div>
                      <div className="w-12 h-12 flex items-center justify-center text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                          <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Phone notch */}
                <div className="absolute top-0 inset-x-0 h-6 bg-gray-900 rounded-b-3xl"></div>
              </div>
              
              {/* Notification animations */}
              <motion.div 
                className="absolute -left-5 md:-left-10 top-40 bg-white rounded-lg shadow-lg p-3 w-48"
                initial={{ opacity: 0, x: -50 }}
                animate={{ 
                  opacity: [0, 1, 1, 0],
                  x: [-50, 0, 0, -50]
                }}
                transition={{ 
                  duration: 4,
                  times: [0, 0.1, 0.9, 1],
                  repeat: Infinity,
                  repeatDelay: 3
                }}
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-green-500 flex-shrink-0 flex items-center justify-center text-white text-sm mr-2">
                    W
                  </div>
                  <div>
                    <h5 className="font-medium text-xs">WhatsApp</h5>
                    <p className="text-xs text-gray-500">Nouveau message</p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute -right-5 md:-right-10 top-60 bg-white rounded-lg shadow-lg p-3 w-48"
                initial={{ opacity: 0, x: 50 }}
                animate={{ 
                  opacity: [0, 1, 1, 0],
                  x: [50, 0, 0, 50]
                }}
                transition={{ 
                  duration: 4,
                  times: [0, 0.1, 0.9, 1],
                  repeat: Infinity,
                  repeatDelay: 5,
                  delay: 2
                }}
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex-shrink-0 flex items-center justify-center text-white text-sm mr-2">
                    I
                  </div>
                  <div>
                    <h5 className="font-medium text-xs">Instagram</h5>
                    <p className="text-xs text-gray-500">Nouveau j'aime</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
