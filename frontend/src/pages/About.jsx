import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => (
  <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-lg border-b border-slate-200">
    <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-indigo-500 flex items-center justify-center shadow-soft">
          <Icon name="CheckSquare" className="w-5 h-5 text-white" />
        </div>
        <h1 className="text-xl md:text-2xl font-bold text-slate-900">TaskFlow</h1>
      </Link>
      <div className="flex items-center gap-2">
        <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium">
          <Icon name="ListChecks" className="inline w-4 h-4 mr-1" />
          <span id="task-counter">0</span> tasks
        </span>
      </div>
    </div>
  </header>
);

const FeatureCard = ({ icon, title, text }) => (
  <div className="bg-white rounded-xl shadow-soft border border-slate-100 p-6 text-center hover:-translate-y-1 transition duration-300">
    <div className="w-14 h-14 rounded-xl bg-indigo-50 flex items-center justify-center mx-auto mb-4">
      <Icon name={icon} className="w-7 h-7 text-indigo-500" />
    </div>
    <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-600">{text}</p>
  </div>
);

const Step = ({ num, title, desc }) => (
  <div className="flex items-start gap-4">
    <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold shadow-soft">{num}</div>
    <div>
      <h4 className="font-semibold text-slate-900">{title}</h4>
      <p className="text-slate-600 mt-1">{desc}</p>
    </div>
  </div>
);

export default function About() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <section className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Simplify your workflow</h2>
              <p className="text-slate-600 mb-6">
                TaskFlow is built to help individuals and teams stay organized without the clutter. Our lightweight approach keeps you focused on what matters—getting things done.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-500 text-white font-semibold shadow-soft hover:bg-indigo-600 active:scale-95 transition"
              >
                Get started
                <Icon name="ArrowRight" className="w-4 h-4" />
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&auto=format"
                alt="Team collaborating"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Team';
                }}
              />
            </div>
          </div>
        </section>

        <section className="max-w-6xl mx-auto mt-24">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-4xl font-bold text-slate-900">Key capabilities</h3>
            <p className="mt-3 text-slate-600 max-w-2xl mx-auto">Everything you need to manage tasks efficiently—nothing you don't.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard icon="PlusCircle" title="Easy Task Creation" text="Add new tasks in seconds with a clean, distraction-free interface." />
            <FeatureCard icon="Filter" title="Smart Filtering" text="Focus on what's next by toggling between all, active, or completed tasks." />
            <FeatureCard icon="Database" title="Persistent Storage" text="Your tasks are saved locally and synced when you're back online." />
          </div>
        </section>

        <section className="max-w-4xl mx-auto mt-24">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-4xl font-bold text-slate-900">How it works</h3>
            <p className="mt-3 text-slate-600">Three simple steps to organized productivity.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Step num="1" title="Add your task" desc="Type a title, optionally add a note, and press Add." />
            <Step num="2" title="Mark as complete" desc="Click the checkbox when you're done—task styling updates instantly." />
            <Step num="3" title="Stay organized" desc="Use filters to see only what's relevant right now." />
          </div>
        </section>

        <section className="max-w-3xl mx-auto mt-24 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 text-center shadow-soft">
          <h3 className="text-2xl font-bold text-slate-900 mb-3">Questions or feedback?</h3>
          <p className="text-slate-600 mb-6">We'd love to hear from you. Reach out anytime.</p>
          <a
            href="mailto:hello@taskflow.app"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-indigo-600 font-semibold shadow-soft hover:bg-slate-50 active:scale-95 transition"
          >
            <Icon name="Mail" className="w-4 h-4" />
            hello@taskflow.app
          </a>
        </section>
      </main>

      <footer className="container mx-auto px-4 md:px-6 py-8 text-center text-slate-500 text-sm">
        <Link to="/" className="hover:text-indigo-500 transition">← Back to Dashboard</Link>
        <div className="mt-2">TaskFlow © {new Date().getFullYear()}</div>
      </footer>
    </>
  );
}