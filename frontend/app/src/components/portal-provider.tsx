import { createContext, type ReactNode, useContext } from 'react';

const PortalContext = createContext<HTMLElement | undefined>(undefined);


export function usePortalContainer () {
  return useContext(PortalContext);
}
