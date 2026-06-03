import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import { ROUTES } from '../constants/appConstants';

const features = [
  {
    title: 'Production Structure',
    description: 'Organized folders for routes, services, hooks, context, and reusable components.',
    icon: ShieldCheck,
  },
  {
    title: 'Modern Tooling',
    description: 'React 19, Vite, Tailwind CSS, Framer Motion, and focused developer ergonomics.',
    icon: Zap,
  },
  {
    title: 'Scalable Patterns',
    description: 'Protected routes, API client interceptors, auth context, and shared UI primitives.',
    icon: Sparkles,
  },
];

const Home = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-8"
        >
          <div className="space-y-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-700">
              React Frontend Starter
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
              A clean, scalable frontend foundation ready for real product work.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              Start with routing, forms, API services, authentication structure, loading states,
              and reusable components already wired together.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to={ROUTES.REGISTER}>
              <Button className="w-full sm:w-auto">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to={ROUTES.LOGIN}>
              <Button variant="secondary" className="w-full sm:w-auto">
                Sign In
              </Button>
            </Link>
          </div>
        </motion.div>

        <div className="rounded-md border border-slate-200 bg-white p-6 shadow-soft">
          <div className="space-y-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="flex gap-4 rounded-md border border-slate-100 p-4">
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-md bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-slate-950">{feature.title}</h2>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
