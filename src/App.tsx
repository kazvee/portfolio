import Layout from './layout/Layout';
import Home from './pages/Home';
import { ConsentProvider } from './contexts/ConsentContext';

export default function App() {
  return (
    <ConsentProvider>
      <Layout>
        <Home />
      </Layout>
    </ConsentProvider>
  );
}