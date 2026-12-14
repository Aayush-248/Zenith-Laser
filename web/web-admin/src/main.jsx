import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Button } from '@zenith/shared-ui';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Zenith Laser Web Admin</h1>
      <Button>Open dashboard</Button>
    </main>
  </StrictMode>,
);
