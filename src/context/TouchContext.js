import React, { createContext, useContext, useEffect, useRef } from 'react';

const TouchContext = createContext();

export const TouchProvider = ({ children }) => {
  const subscribers = useRef(new Set());

  const register = (callback) => {
    subscribers.current.add(callback);
    return () => subscribers.current.delete(callback);
  };

  const notifyTouch = () => {
    subscribers.current.forEach((callback) => callback());
  };

  return (
    <TouchContext.Provider value={{ register, notifyTouch }}>
      {children}
    </TouchContext.Provider>
  );
};

export const useTouchOutside = () => useContext(TouchContext);
