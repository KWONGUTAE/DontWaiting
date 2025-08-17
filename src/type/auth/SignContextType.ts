import { SetStateAction } from 'react';

export type SignContextType = {
  signButtonState: boolean;
  setSignButtonState: React.Dispatch<SetStateAction<boolean>>;
};
