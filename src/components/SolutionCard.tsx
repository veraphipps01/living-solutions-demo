import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, DollarSign, Clock, TrendingUp } from 'lucide-react';
import { Solution } from '../types';

interface SolutionCardProps {
  solution: Solution;
  rank: number;
}

const SolutionCard: React.FC<SolutionCardProps> = ({ solution, rank }) => {
  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'low':
        return 'text-green-600 bg-green-100';
      case 'medium':
        return 'text-yellow-600 bg-yellow-100';
      case 'high':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: rank * 0.1 }}
      className="card hover:shadow-lg transition-shadow duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
            rank === 1 ? 'bg-yellow-500' : rank === 2 ? 'bg-gray-400' : 'bg-orange-500'
          }`}>
            {rank}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{solution.name}</h3>
            <p className="text-sm text-gray-500">{solution.category}</p>
          </div>
        </div>
        
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${getComplexityColor(solution.implementationComplexity)}`}>
          {solution.implementationComplexity} complexity
        </div>
      </div>

      <p className="text-gray-700 mb-4">{solution.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="flex items-center space-x-2">
          <DollarSign className="w-4 h-4 text-gray-400" />
          <div>
            <p className="text-sm text-gray-500">Cost Range</p>
            <p className="font-medium text-gray-900">{solution.costRange}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <div>
            <p className="text-sm text-gray-500">ROI Timeline</p>
            <p className="font-medium text-gray-900">{solution.roiMonths} months</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 text-gray-400" />
          <div>
            <p className="text-sm text-gray-500">Match Score</p>
            <p className="font-medium text-gray-900">{solution.matchScore}%</p>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <h4 className="font-medium text-gray-900 mb-2">Key Benefits</h4>
        <ul className="space-y-1">
          {solution.benefits.map((benefit, index) => (
            <li key={index} className="flex items-start space-x-2">
              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-700">{benefit}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <p className="text-sm text-gray-500 mb-2">Available through:</p>
        <div className="flex flex-wrap gap-2">
          {solution.providers.map((provider, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
            >
              {provider}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default SolutionCard;
