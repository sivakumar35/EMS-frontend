import React from 'react';
import { AppProvider } from './context/AppContext.jsx';
import AppNavigator from './navigators/AppNavigator.jsx';
import './App.css';

export default function App() {
  return (
    <AppProvider>
      <AppNavigator />
    </AppProvider>
  );
}
