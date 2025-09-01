import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RefreshCw } from 'lucide-react';
import { useAssessment } from '../contexts/AssessmentContext';
import { getQuestionsForOrganization } from '../utils/questions';
import { generateSolutions, findMatchingProviders } from '../utils/solutionMatching';
import ProgressBar from '../components/ProgressBar';
import QuestionCard from '../components/QuestionCard';
import { AssessmentResponse } from '../types';

const AssessmentPage: React.FC = () => {
  const navigate = useNavigate();
  const { state, submitResponse, nextQuestion, previousQuestion, completeAssessment, resetAssessment } = useAssessment();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState(getQuestionsForOrganization(''));
  const [isProcessing, setIsProcessing] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Reset assessment state when component mounts
  useEffect(() => {
    if (!isInitialized) {
      resetAssessment();
      setIsInitialized(true);
    }
  }, [resetAssessment, isInitialized]);

  // Update questions based on organization type only after first question is answered
  useEffect(() => {
    if (isInitialized && state.responses.organizationType && currentQuestionIndex > 0) {
      const orgType = state.responses.organizationType;
      const filteredQuestions = getQuestionsForOrganization(orgType);
      setQuestions(filteredQuestions);
    }
  }, [state.responses.organizationType, currentQuestionIndex, isInitialized]);

  // Handle organization type selection from first question
  const handleOrganizationSelect = (value: string) => {
    console.log('Processing organization selection:', value); // Debug log
    const [type, size] = value.split('_');
    submitResponse('organizationType', type as 'company' | 'municipality');
    submitResponse('organizationSize', size);
    
    // Update questions for the selected organization type
    const filteredQuestions = getQuestionsForOrganization(type);
    setQuestions(filteredQuestions);
    
    nextQuestion();
  };

  // Handle question answer submission
  const handleAnswerSubmit = (value: string) => {
    console.log('Option selected:', value); // Debug log
    const currentQuestion = questions[currentQuestionIndex];
    
    if (currentQuestion.id === 'organization_profile') {
      console.log('Processing organization selection:', value); // Debug log
      handleOrganizationSelect(value);
      return;
    }

    // Map question IDs to response fields
    const fieldMapping: Record<string, keyof AssessmentResponse> = {
      primary_challenge: 'primaryChallenge',
      waste_stream: 'wasteType',
      energy_profile: 'energyProfile',
      implementation_capacity: 'implementationCapacity',
      municipal_focus: 'municipalFocus',
      budget_situation: 'budgetSituation',
      timeline: 'timeline'
    };

    const field = fieldMapping[currentQuestion.id];
    if (field) {
      submitResponse(field, value);
    }

    if (currentQuestionIndex < questions.length - 1) {
      nextQuestion();
    } else {
      handleAssessmentComplete();
    }
  };

  const handleAssessmentComplete = async () => {
    setIsProcessing(true);
    
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate solutions based on responses
    const assessment: AssessmentResponse = {
      organizationType: state.responses.organizationType!,
      organizationSize: state.responses.organizationSize!,
      primaryChallenge: state.responses.primaryChallenge!,
      wasteType: state.responses.wasteType,
      energyProfile: state.responses.energyProfile,
      implementationCapacity: state.responses.implementationCapacity,
      municipalFocus: state.responses.municipalFocus,
      budgetSituation: state.responses.budgetSituation,
      timeline: state.responses.timeline
    };

    const solutions = generateSolutions(assessment);
    const providers = findMatchingProviders(solutions);
    
    // Store results in session storage for results page
    sessionStorage.setItem('assessmentResults', JSON.stringify({
      assessment,
      solutions,
      providers
    }));

    completeAssessment();
    setIsProcessing(false);
    navigate('/results');
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      previousQuestion();
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      nextQuestion();
    } else {
      handleAssessmentComplete();
    }
  };

  const handleExit = () => {
    if (window.confirm('Are you sure you want to exit? Your progress will be lost.')) {
      resetAssessment();
      navigate('/');
    }
  };

  const handleRefresh = () => {
    if (window.confirm('Are you sure you want to restart the assessment? Your progress will be lost.')) {
      resetAssessment();
      setCurrentQuestionIndex(0);
      setQuestions(getQuestionsForOrganization(''));
      setIsInitialized(false);
    }
  };

  const getCurrentAnswer = () => {
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) return undefined;

    // Special handling for organization profile question
    if (currentQuestion.id === 'organization_profile') {
      // For the first question, we need to construct the full value from organizationType and organizationSize
      if (state.responses.organizationType && state.responses.organizationSize) {
        return `${state.responses.organizationType}_${state.responses.organizationSize}`;
      }
      return undefined;
    }

    // For other questions, use the field mapping
    const fieldMapping: Record<string, keyof AssessmentResponse> = {
      primary_challenge: 'primaryChallenge',
      waste_stream: 'wasteType',
      energy_profile: 'energyProfile',
      implementation_capacity: 'implementationCapacity',
      municipal_focus: 'municipalFocus',
      budget_situation: 'budgetSituation',
      timeline: 'timeline'
    };

    const field = fieldMapping[currentQuestion.id];
    return field ? state.responses[field] : undefined;
  };

  if (isProcessing) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Analyzing Your Responses
          </h2>
          <p className="text-gray-600">
            Generating personalized solution recommendations...
          </p>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Loading Assessment...
          </h2>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = getCurrentAnswer();
  const canGoNext = currentAnswer !== undefined;
  const canGoPrevious = currentQuestionIndex > 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleExit}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <X className="w-5 h-5" />
                <span>Exit Assessment</span>
              </button>
              
              <button
                onClick={handleRefresh}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <RefreshCw className="w-5 h-5" />
                <span>Restart Assessment</span>
              </button>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                {state.responses.organizationType === 'company' ? 'Company Assessment' : 'Municipality Assessment'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <ProgressBar
            currentStep={currentQuestionIndex + 1}
            totalSteps={questions.length}
          />
        </div>
      </div>

      {/* Question Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <QuestionCard
              question={currentQuestion}
              selectedValue={currentAnswer}
              onSelect={handleAnswerSubmit}
              onNext={handleNext}
              onPrevious={handlePrevious}
              canGoNext={canGoNext}
              canGoPrevious={canGoPrevious}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AssessmentPage;
