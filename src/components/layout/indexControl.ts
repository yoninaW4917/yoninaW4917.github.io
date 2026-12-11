import { createContext, useContext } from 'react';

/** Lets any page open the site index (the map of chapters and exhibitions). */
export const IndexControl = createContext<{ open: () => void }>({ open: () => {} });
export const useIndexControl = () => useContext(IndexControl);
