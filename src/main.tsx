import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from "@mui/material/styles";
import './index.css'
import { theme } from './theme.ts';
import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from './reactQuery/queryClient/queryClient.ts';
import { RouterProvider } from 'react-router-dom';
import router from './router/index.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <RouterProvider router={router} />
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
)
