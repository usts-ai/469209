import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = {
    '? propos': ['Notre mission', '?quipe', 'Carri?res', 'Presse'],
    'Services': ['Transferts', 'Cartes', 'Comptes', 'API'],
    'Support': ['Centre d\'aide', 'FAQ', 'Contact', 'S?curit?'],
    'L?gal': ['CGU', 'Confidentialit?', 'Cookies', 'Conformit?']
  };

  const socialIcons = [
    { name: 'Twitter', path: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z' },
    { name: 'Facebook', path: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
    { name: 'Instagram', path: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01' },
    { name: 'LinkedIn', path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z' }
  ];

  return (
    <footer className="bg-gradient-to-b from-[#002D62] to-[#001a3a] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-1">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 mb-4"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-[#00AEEF] to-[#2E7D32] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-2xl">O</span>
              </div>
              <span className="text-white font-bold text-2xl">OXY</span>
            </motion.div>
            <p className="text-gray-300 text-sm mb-6">
              La nouvelle g?n?ration de services bancaires et de transfert d&apos;argent pour la diaspora africaine.
            </p>
            <div className="flex space-x-4">
              {socialIcons.map((social) => (
                <motion.button
                  key={social.name}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-[#00AEEF] hover:to-[#2E7D32] transition-all duration-300"
                  aria-label={social.name}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={social.path} />
                  </svg>
                </motion.button>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-lg mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <motion.li
                    key={link}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <button
                      className="text-gray-300 hover:text-[#00AEEF] transition-colors text-sm text-left"
                    >
                      {link}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="border-t border-white/10 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              ? 2025 OXY. Tous droits r?serv?s. | R?gul? par les autorit?s bancaires comp?tentes
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
              <motion.button
                whileHover={{ color: '#00AEEF' }}
                className="hover:text-[#00AEEF] transition-colors"
              >
                Politique de confidentialit?
              </motion.button>
              <span>?</span>
              <motion.button
                whileHover={{ color: '#00AEEF' }}
                className="hover:text-[#00AEEF] transition-colors"
              >
                Conditions d&apos;utilisation
              </motion.button>
              <span>?</span>
              <motion.button
                whileHover={{ color: '#00AEEF' }}
                className="hover:text-[#00AEEF] transition-colors"
              >
                Cookies
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
