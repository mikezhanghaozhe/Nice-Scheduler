import { createContext, useContext } from 'react';

const AppContext = createContext();

/**
 * degreereq_data: the degree requirements for each major, minor, certificate degree
 * catalog_data: courses basic info
 * evalheader_data: courses instructor & year evaluation info in order to retrieve from db
 * session: user session info used to retrieve user id in order to retrieve user previous setting from db
 * children: the page react component
 */
export function AppWrapper({degreereq_data, catalog_data , evalheader_data, session, children }) {
  return (
    <AppContext.Provider value={{degreereq_data, catalog_data, evalheader_data, session}}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}