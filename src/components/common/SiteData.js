'use client';
import { createContext, useContext } from 'react';

// Data fetched on the server and shared with client components
const Context = createContext({});
export const useSiteData = () => useContext(Context);

export default function SiteDataProvider({ value, children }) {
  const parent = useSiteData();
  return <Context.Provider value={{ ...parent, ...value }}>{children}</Context.Provider>;
}
