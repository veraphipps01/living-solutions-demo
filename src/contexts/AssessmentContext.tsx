import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AssessmentState, AssessmentResponse } from '../types';

type AssessmentAction =
  | { type: 'START_ASSESSMENT'; payload: { sessionId: string } }
  | { type: 'SET_RESPONSE'; payload: { field: keyof AssessmentResponse; value: any } }
  | { type: 'NEXT_QUESTION' }
  | { type: 'PREVIOUS_QUESTION' }
  | { type: 'COMPLETE_ASSESSMENT' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'RESET_ASSESSMENT' };

const initialState: AssessmentState = {
  currentQuestion: 0,
  responses: {},
  sessionId: undefined,
  isComplete: false,
  isLoading: false,
  error: undefined,
};

function assessmentReducer(state: AssessmentState, action: AssessmentAction): AssessmentState {
  switch (action.type) {
    case 'START_ASSESSMENT':
      return {
        ...state,
        sessionId: action.payload.sessionId,
        currentQuestion: 0,
        responses: {},
        isComplete: false,
        error: undefined,
      };
    
    case 'SET_RESPONSE':
      return {
        ...state,
        responses: {
          ...state.responses,
          [action.payload.field]: action.payload.value,
        },
      };
    
    case 'NEXT_QUESTION':
      return {
        ...state,
        currentQuestion: state.currentQuestion + 1,
      };
    
    case 'PREVIOUS_QUESTION':
      return {
        ...state,
        currentQuestion: Math.max(0, state.currentQuestion - 1),
      };
    
    case 'COMPLETE_ASSESSMENT':
      return {
        ...state,
        isComplete: true,
      };
    
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };
    
    case 'RESET_ASSESSMENT':
      return initialState;
    
    default:
      return state;
  }
}

interface AssessmentContextType {
  state: AssessmentState;
  dispatch: React.Dispatch<AssessmentAction>;
  startAssessment: () => void;
  submitResponse: (field: keyof AssessmentResponse, value: any) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  completeAssessment: () => void;
  resetAssessment: () => void;
}

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(assessmentReducer, initialState);

  const startAssessment = () => {
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    dispatch({ type: 'START_ASSESSMENT', payload: { sessionId } });
  };

  const submitResponse = (field: keyof AssessmentResponse, value: any) => {
    dispatch({ type: 'SET_RESPONSE', payload: { field, value } });
  };

  const nextQuestion = () => {
    dispatch({ type: 'NEXT_QUESTION' });
  };

  const previousQuestion = () => {
    dispatch({ type: 'PREVIOUS_QUESTION' });
  };

  const completeAssessment = () => {
    dispatch({ type: 'COMPLETE_ASSESSMENT' });
  };

  const resetAssessment = () => {
    dispatch({ type: 'RESET_ASSESSMENT' });
  };

  const value: AssessmentContextType = {
    state,
    dispatch,
    startAssessment,
    submitResponse,
    nextQuestion,
    previousQuestion,
    completeAssessment,
    resetAssessment,
  };

  return (
    <AssessmentContext.Provider value={value}>
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (context === undefined) {
    throw new Error('useAssessment must be used within an AssessmentProvider');
  }
  return context;
}
