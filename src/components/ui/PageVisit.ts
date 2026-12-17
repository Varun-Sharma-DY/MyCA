import { createContext, useContext } from 'react';

/** True when the current section was already seen this session, so entrance effects are skipped. */
export const PageVisitContext = createContext<{ revisit: boolean }>({ revisit: false });

export const usePageVisit = () => useContext(PageVisitContext);
