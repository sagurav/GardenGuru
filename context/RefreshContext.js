import React, { createContext, useState } from 'react';

const RefreshContext = createContext();

export const RefreshProvider = ({ children }) => {
  const [refreshing, setRefreshing] = useState(false);

  const triggerRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000); // Simulate a refresh delay
  };

  return (
    <RefreshContext.Provider value={{ refreshing, triggerRefresh }}>
      {children}
    </RefreshContext.Provider>
  );
};

export default RefreshContext;
