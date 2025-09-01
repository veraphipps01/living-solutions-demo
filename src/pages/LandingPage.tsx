import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Leaf, 
  Building2, 
  MapPin, 
  ArrowRight, 
  CheckCircle, 
  Users, 
  TrendingUp,
  Zap,
  Globe
} from 'lucide-react';
import { useAssessment } from '../contexts/AssessmentContext';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { startAssessment } = useAssessment();

  const handleOrganizationSelect = (type: 'company' | 'municipality') => {
    // Just start the assessment and navigate - let the assessment handle organization type selection
    startAssessment();
    navigate('/assessment');
  };

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Personalized Solutions',
      description: 'Get recommendations tailored to your specific challenges and goals'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Expert Network',
      description: 'Connect with verified solution providers in your area'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Proven Results',
      description: 'Solutions with documented ROI and success stories'
    },
    {
      icon: <Globe className="w-6 h-6" />,
              title: 'Living Impact',
      description: 'Reduce costs while improving environmental performance'
    }
  ];

  const testimonials = [
    {
      quote: "The assessment helped us identify a wood pelletization system that's generating $120K in annual revenue while eliminating disposal costs.",
      author: "Sarah Johnson",
      role: "Operations Manager",
      company: "Timber Products Co."
    },
    {
              quote: "We reduced our energy costs by 45% through the LED retrofit program recommended by Living Solutions Network.",
      author: "Michael Chen",
      role: "Facility Director",
      company: "City of Springfield"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Leaf className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Find the Perfect
                <span className="text-primary-600"> Living Solution</span>
                <br />
                for Your Organization
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                Answer 5 simple questions and get personalized recommendations for living solutions that reduce costs, improve efficiency, and create positive environmental impact.
              </p>
            </motion.div>

            {/* Organization Type Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl mx-auto mb-12"
            >
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                I represent a...
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleOrganizationSelect('company')}
                  className="card hover:shadow-lg transition-all duration-300 text-left group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                      <Building2 className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Company</h3>
                      <p className="text-gray-600">Manufacturing, industrial, or commercial organization</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors ml-auto" />
                  </div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleOrganizationSelect('municipality')}
                  className="card hover:shadow-lg transition-all duration-300 text-left group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                      <MapPin className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Municipality</h3>
                      <p className="text-gray-600">City, town, or government agency</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors ml-auto" />
                  </div>
                </motion.button>
              </div>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center justify-center space-x-8 text-gray-500"
            >
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Used by 500+ organizations</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>5-minute assessment</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Free consultation</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Living Solutions Network?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We connect organizations with proven living solutions that deliver measurable results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              See how organizations are transforming their operations with our solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="card"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="text-gray-700 mb-4 italic">
                      "{testimonial.quote}"
                    </p>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {testimonial.author}
                      </p>
                      <p className="text-sm text-gray-600">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Find Your Living Solution?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join hundreds of organizations that have already discovered living solutions that work.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              startAssessment();
              navigate('/assessment');
            }}
            className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors"
          >
            Start Your Assessment
          </motion.button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
