import { useContext } from 'react';
import { RoutineContext } from './RoutineContextInstance';
import type { RoutineContextValue } from '../types/routine';

export function useRoutine(): RoutineContextValue {
  const context = useContext(RoutineContext);
  if (!context) {
    throw new Error('useRoutine must be used within a RoutineProvider');
  }
  return context;
}
