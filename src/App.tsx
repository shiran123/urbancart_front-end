import React, { FC } from 'react';
import ErrorBoundary from './ErrorBoundary';
import { useRoutes } from 'react-router-dom';
import { routes } from './routes';

export const App: FC = () => {
  const element = useRoutes(routes);
  return (
    <ErrorBoundary>
      <div>{element}</div>
    </ErrorBoundary>
  );
};

export default App;
