import { createContext } from 'react';
import type { RoutineContextValue } from '../types/routine';

export const RoutineContext = createContext<RoutineContextValue | null>(null);
