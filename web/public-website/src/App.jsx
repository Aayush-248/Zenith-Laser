import { useState } from 'react';
import { Button, Input, Modal } from '@zenith/shared-ui';

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-brand-green px-6 py-5 text-white shadow-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-gold">
              Zenith
            </p>
            <h1 className="text-2xl font-bold">Zenith Laser</h1>
          </div>
          <span className="rounded-full border border-brand-gold px-3 py-1 text-sm text-brand-gold">
            Precision Technology
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-2xl">
          <p className="font-semibold uppercase tracking-wide text-brand-gold">
            Engineered for accuracy
          </p>
          <h2 className="mt-3 text-4xl font-bold text-brand-green">
            Laser systems built for exceptional results.
          </h2>
          <p className="mt-5 text-lg text-slate-600">
            A shared React foundation for the public website, user panel, and
            web administration experience.
          </p>
          <div className="mt-8 flex gap-3">
            <Button onClick={() => setOpen(true)}>Explore components</Button>
            <Button variant="secondary">Learn more</Button>
          </div>
        </div>
      </section>

      <Modal open={open} title="Shared UI" onClose={() => setOpen(false)}>
        <p className="text-slate-600">
          Button, Input, and Modal components are shared across Zenith Laser
          web applications.
        </p>
        <div className="mt-5">
          <Input id="demo-email" label="Email" type="email" placeholder="you@example.com" />
        </div>
      </Modal>
    </main>
  );
}

