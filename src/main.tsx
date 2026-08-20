import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n';
import { ThemeModeProvider } from './theme/ThemeModeContext';
import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from './reactQuery/queryClient/queryClient.ts';
import { RouterProvider } from 'react-router-dom';
import router from './router/index.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeModeProvider>
        <RouterProvider router={router} />
      </ThemeModeProvider>
    </QueryClientProvider>
  </StrictMode>,
)
