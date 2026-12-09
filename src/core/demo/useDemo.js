import { useContext } from 'react';
import { DemoContext } from './demoContextValue';

export const useDemo = () => {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error('useDemo must be used within a DemoProvider');
  }
  return ctx;
};
