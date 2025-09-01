import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Share2, ArrowLeft, CheckCircle, Users, TrendingUp } from 'lucide-react';
import { useAssessment } from '../contexts/AssessmentContext';
import SolutionCard from '../components/SolutionCard';
import ContactForm from '../components/ContactForm';
import { Solution, SolutionProvider, ContactInfo } from '../types';

interface AssessmentResults {
  assessment: any;
  solutions: Solution[];
  providers: SolutionProvider[];
}

const ResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const { resetAssessment } = useAssessment();
  const [results, setResults] = useState<AssessmentResults | null>(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const [isContactSubmitted, setIsContactSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const storedResults = sessionStorage.getItem('assessmentResults');
    if (storedResults) {
      setResults(JSON.parse(storedResults));
    } else {
      // Redirect to home if no results
      navigate('/');
    }
  }, [navigate]);

  const handleContactSubmit = async (contactInfo: ContactInfo) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Store contact info with assessment results
    const fullResults = {
      ...results,
      contactInfo,
      submittedAt: new Date().toISOString()
    };
    
    sessionStorage.setItem('assessmentResults', JSON.stringify(fullResults));
    setIsContactSubmitted(true);
    setIsSubmitting(false);
  };

  const handleStartNewAssessment = () => {
    resetAssessment();
    sessionStorage.removeItem('assessmentResults');
    navigate('/');
  };

  const handleDownloadResults = () => {
    if (!results) return;
    
    const dataStr = JSON.stringify(results, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'green-solutions-assessment-results.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleShareResults = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Living Solutions Assessment Results',
                  text: 'Check out the living solutions recommended for my organization!',
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Results link copied to clipboard!');
    }
  };

  if (!results) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Loading Results...
          </h2>
        </div>
      </div>
    );
  }

  const { solutions, providers } = results;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handleStartNewAssessment}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Start New Assessment</span>
            </button>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={handleDownloadResults}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download</span>
              </button>
              <button
                onClick={handleShareResults}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Results Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Your Personalized Living Solutions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Based on your responses, we've identified the top living solutions for your organization. 
            These recommendations are tailored to your specific challenges and goals.
          </p>
        </motion.div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {solutions.map((solution, index) => (
            <SolutionCard
              key={solution.id}
              solution={solution}
              rank={index + 1}
            />
          ))}
        </div>

        {/* Provider Network */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card mb-12"
        >
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Connect with Solution Providers
            </h2>
            <p className="text-gray-600">
              Our network of verified providers can help you implement these solutions and achieve your sustainability goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {providers.map((provider) => (
              <div key={provider.id} className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">{provider.companyName}</h3>
                <p className="text-sm text-gray-600 mb-3">{provider.description}</p>
                <div className="space-y-1">
                  <p className="text-xs text-gray-500">
                    <strong>Specialties:</strong> {provider.specialties.join(', ')}
                  </p>
                  <p className="text-xs text-gray-500">
                    <strong>Service Areas:</strong> {provider.serviceAreas.join(', ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact Form Section */}
        {!showContactForm && !isContactSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <div className="card max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-primary-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to Take Action?
              </h2>
              <p className="text-gray-600 mb-6">
                Share your contact information to receive detailed proposals from our solution providers 
                and get started on implementing your living solutions.
              </p>
              <button
                onClick={() => setShowContactForm(true)}
                className="btn-primary"
              >
                Get Connected with Providers
              </button>
            </div>
          </motion.div>
        )}

        {/* Contact Form */}
        {showContactForm && !isContactSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto"
          >
            <ContactForm
              onSubmit={handleContactSubmit}
              isLoading={isSubmitting}
            />
          </motion.div>
        )}

        {/* Success Message */}
        {isContactSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto"
          >
            <ContactForm
              onSubmit={() => {}}
              isSuccess={true}
            />
          </motion.div>
        )}

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">
              What Happens Next?
            </h3>
            <ul className="text-sm text-blue-800 space-y-1 text-left">
              <li>• Our team will review your assessment and contact you within 24-48 hours</li>
              <li>• We'll connect you with the most suitable solution providers for your needs</li>
              <li>• You'll receive detailed proposals and implementation timelines</li>
              <li>• Our experts will guide you through the entire process</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ResultsPage;
