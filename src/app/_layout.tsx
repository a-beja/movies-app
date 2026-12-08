import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Slot } from 'expo-router';
import './global.css';


const queryClient = new QueryClient();


const RootLayout = () => {
  
  <QueryClientProvider client={queryClient}>
    return <Slot />;
  </QueryClientProvider>
};

export default RootLayout