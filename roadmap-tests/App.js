import React, { useState, useEffect } from 'react';
import Navigation from './Navigation';
import { ThemeProvider } from './ThemeContext';
import {loadData} from './DataLoader';

export default function App() {
  useEffect(() => {
    loadData();
  }, []);
  return (
    <ThemeProvider>
      <Navigation />
    </ThemeProvider>
  );
}