import { createContext, useContext, useState } from 'react';
import { SignContextType } from '../type/auth/SignContextType';

const SignContext = createContext<SignContextType | null>(null);

export function SignProvider({children}: any) {
  const [signButtonState, setSignButtonState] = useState(false);

  return (
    <SignContext.Provider value={{signButtonState, setSignButtonState}}>
      {children}
    </SignContext.Provider>
  );
}

export function useSign() {
  const ctx = useContext(SignContext);
  if (!ctx) {throw new Error('useSign must be used inside SignProvider');}
  return ctx;
}
