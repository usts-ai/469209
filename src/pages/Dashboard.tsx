import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler
);

const Dashboard: React.FC = () => {
  const [activeCard, setActiveCard] = useState(0);
  const [balance, setBalance] = useState(12450.75);

  const cards = [
    { type: 'Physique', number: '**** **** **** 3421', color: 'from-[#002D62] to-[#00AEEF]' },
    { type: 'Virtuelle', number: '**** **** **** 8756', color: 'from-[#2E7D32] to-[#66BB6A]' }
  ];

  const transactions = [
    { id: 1, type: 'Re?u', name: 'Marie Dubois', amount: '+450.00', date: 'Aujourd\'hui', icon: '?', color: 'text-[#2E7D32]' },
    { id: 2, type: 'Envoy?', name: 'Jean Martin', amount: '-125.50', date: 'Hier', icon: '?', color: 'text-red-500' },
    { id: 3, type: 'Re?u', name: 'Sophie Bernard', amount: '+320.00', date: '2 nov', icon: '?', color: 'text-[#2E7D32]' },
    { id: 4, type: 'Envoy?', name: 'Pierre Lefebvre', amount: '-89.99', date: '1 nov', icon: '?', color: 'text-red-500' },
    { id: 5, type: 'Re?u', name: 'Emma Rousseau', amount: '+670.25', date: '31 oct', icon: '?', color: 'text-[#2E7D32]' }
  ];

  const stats = [
    { label: 'Solde Total', value: `${balance.toFixed(2)} ?`, icon: '??', color: 'from-[#00AEEF] to-[#0088cc]' },
    { label: 'Transactions ce mois', value: '47', icon: '??', color: 'from-[#2E7D32] to-[#66BB6A]' },
    { label: 'B?n?ficiaires', value: '23', icon: '??', color: 'from-[#002D62] to-[#003d8f]' },
    { label: '?conomies', value: '3,245 ?', icon: '??', color: 'from-[#FF6600] to-[#ff8833]' }
  ];

  const lineData = {
    labels: ['Jan', 'F?v', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Ao?t', 'Sep', 'Oct', 'Nov'],
    datasets: [
      {
        label: 'Revenus',
        data: [4200, 3800, 5100, 4700, 6200, 5800, 7100, 6500, 7800, 8200, 9100],
        borderColor: '#00AEEF',
        backgroundColor: 'rgba(0, 174, 239, 0.1)',
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointRadius: 0,
        pointHoverRadius: 6
      },
      {
        label: 'D?penses',
        data: [3100, 2900, 3400, 3200, 4100, 3800, 4500, 4200, 5100, 4900, 5400],
        borderColor: '#2E7D32',
        backgroundColor: 'rgba(46, 125, 50, 0.1)',
        fill: true,
        tension: 0.4,
        borderWidth: 3,
        pointRadius: 0,
        pointHoverRadius: 6
      }
    ]
  };

  const doughnutData = {
    labels: ['Alimentation', 'Transport', 'Loisirs', 'Logement', 'Autres'],
    datasets: [
      {
        data: [30, 20, 15, 25, 10],
        backgroundColor: ['#00AEEF', '#2E7D32', '#FF6600', '#002D62', '#66BB6A'],
        borderWidth: 0,
        hoverOffset: 10
      }
    ]
  };

  const barData = {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    datasets: [
      {
        label: 'Activit? quotidienne',
        data: [450, 680, 520, 890, 720, 340, 280],
        backgroundColor: 'rgba(0, 174, 239, 0.8)',
        borderRadius: 8,
        barThickness: 30
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
        labels: { color: '#ffffff', font: { size: 12 } }
      }
    },
    scales: {
      x: { grid: { display: false, color: 'rgba(255, 255, 255, 0.1)' }, ticks: { color: '#ffffff' } },
      y: { grid: { color: 'rgba(255, 255, 255, 0.1)' }, ticks: { color: '#ffffff' } }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'bottom' as const,
        labels: { color: '#ffffff', padding: 15, font: { size: 11 } }
      }
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setBalance(prev => prev + (Math.random() - 0.5) * 10);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#001a3a] via-[#002D62] to-[#003d8f] pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Bienvenue, Alex</h1>
          <p className="text-gray-300">Voici un aper?u de votre activit? financi?re</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 shadow-xl`}
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <p className="text-white/80 text-sm mb-1">{stat.label}</p>
              <p className="text-white text-2xl font-bold">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl"
          >
            <h2 className="text-xl font-bold text-white mb-6">?volution financi?re</h2>
            <div className="h-64 md:h-80">
              <Line data={lineData} options={chartOptions} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl"
          >
            <h2 className="text-xl font-bold text-white mb-4">Mes Cartes</h2>
            <div className="space-y-4">
              {cards.map((card, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.03 }}
                  onClick={() => setActiveCard(index)}
                  className={`bg-gradient-to-br ${card.color} rounded-xl p-4 cursor-pointer transition-all ${
                    activeCard === index ? 'ring-4 ring-[#00AEEF]' : ''
                  }`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <p className="text-white/80 text-xs mb-1">Carte {card.type}</p>
                      <p className="text-white font-bold text-sm">{card.number}</p>
                    </div>
                    <div className="w-10 h-8 bg-white/20 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">??</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-white/60 text-xs">Expire</p>
                      <p className="text-white text-sm font-semibold">12/27</p>
                    </div>
                    <div className="text-white text-xl">?</div>
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full mt-4 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl font-semibold transition-all"
            >
              + Ajouter une carte
            </motion.button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">Transactions r?centes</h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="text-[#00AEEF] text-sm font-semibold"
              >
                Voir tout ?
              </motion.button>
            </div>
            <div className="space-y-3">
              {transactions.map((transaction, index) => (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full ${
                      transaction.type === 'Re?u' ? 'bg-[#2E7D32]/20' : 'bg-red-500/20'
                    } flex items-center justify-center text-xl`}>
                      {transaction.icon}
                    </div>
                    <div>
                      <p className="text-white font-semibold">{transaction.name}</p>
                      <p className="text-gray-400 text-sm">{transaction.date}</p>
                    </div>
                  </div>
                  <p className={`${transaction.color} font-bold text-lg`}>{transaction.amount} ?</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl"
            >
              <h2 className="text-xl font-bold text-white mb-4">D?penses par cat?gorie</h2>
              <div className="h-64">
                <Doughnut data={doughnutData} options={doughnutOptions} />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl"
            >
              <h2 className="text-xl font-bold text-white mb-4">Activit? hebdomadaire</h2>
              <div className="h-48">
                <Bar data={barData} options={{ ...chartOptions, plugins: { legend: { display: false } } }} />
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.03, boxShadow: '0 10px 30px rgba(0, 174, 239, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-r from-[#00AEEF] to-[#0088cc] text-white p-6 rounded-2xl font-bold text-lg shadow-xl"
          >
            ?? Envoyer de l&apos;argent
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03, boxShadow: '0 10px 30px rgba(46, 125, 50, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-r from-[#2E7D32] to-[#66BB6A] text-white p-6 rounded-2xl font-bold text-lg shadow-xl"
          >
            ?? Demander un paiement
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03, boxShadow: '0 10px 30px rgba(0, 45, 98, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-r from-[#002D62] to-[#003d8f] text-white p-6 rounded-2xl font-bold text-lg shadow-xl"
          >
            ?? Transfert international
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
