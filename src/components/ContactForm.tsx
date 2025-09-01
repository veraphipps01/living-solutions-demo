import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Building, CheckCircle } from 'lucide-react';
import { ContactInfo } from '../types';

interface ContactFormProps {
  onSubmit: (data: ContactInfo) => void;
  isLoading?: boolean;
  isSuccess?: boolean;
}

const ContactForm: React.FC<ContactFormProps> = ({ onSubmit, isLoading = false, isSuccess = false }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ContactInfo>();

  // const followUpRequested = watch('followUpRequested');

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card text-center"
      >
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Thank You!</h3>
        <p className="text-gray-600 mb-4">
          Your information has been submitted successfully. We'll be in touch within 24-48 hours.
        </p>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <strong>Next Steps:</strong> Our team will review your assessment and connect you with the most suitable solution providers for your needs.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card max-w-md mx-auto"
    >
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Get Connected with Solution Providers
        </h3>
        <p className="text-gray-600">
          Share your contact information to receive personalized recommendations and connect with our network of living solution providers.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Full Name *
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              {...register('name', { required: 'Name is required' })}
              type="text"
              id="name"
              className="input-field pl-10"
              placeholder="Enter your full name"
            />
          </div>
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email Address *
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              type="email"
              id="email"
              className="input-field pl-10"
              placeholder="Enter your email address"
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              {...register('phone')}
              type="tel"
              id="phone"
              className="input-field pl-10"
              placeholder="Enter your phone number"
            />
          </div>
        </div>

        <div>
          <label htmlFor="organization" className="block text-sm font-medium text-gray-700 mb-1">
            Organization Name *
          </label>
          <div className="relative">
            <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              {...register('organization', { required: 'Organization name is required' })}
              type="text"
              id="organization"
              className="input-field pl-10"
              placeholder="Enter your organization name"
            />
          </div>
          {errors.organization && (
            <p className="mt-1 text-sm text-red-600">{errors.organization.message}</p>
          )}
        </div>

        <div className="pt-4">
          <label className="flex items-start space-x-3 cursor-pointer">
            <input
              {...register('followUpRequested')}
              type="checkbox"
              className="mt-1 w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <div className="text-sm text-gray-700">
              <span className="font-medium">Request immediate follow-up</span>
              <p className="text-gray-500 mt-1">
                Check this box if you'd like us to contact you within the next 24 hours to discuss your specific needs and timeline.
              </p>
            </div>
          </label>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
            isLoading
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'btn-primary'
          }`}
        >
          {isLoading ? 'Submitting...' : 'Submit & Get Connected'}
        </button>

        <p className="text-xs text-gray-500 text-center">
          By submitting this form, you agree to receive communications from Living Solutions Network and our partner providers.
        </p>
      </form>
    </motion.div>
  );
};

export default ContactForm;
