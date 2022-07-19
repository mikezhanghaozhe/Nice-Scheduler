import { createContext, useContext } from 'react';

const AppContext = createContext();

export function AppWrapper({degreereq_data, catalog_data , evalheader_data, children }) {
  return (
    <AppContext.Provider value={{degreereq_data, catalog_data, evalheader_data}}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}