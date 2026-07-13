'use client';

import { motion } from 'framer-motion';
import { Award, BookOpen, GraduationCap, LineChart } from 'lucide-react';

const BENEFITS = [
  {
    icon: BookOpen,
    label: 'Expert-built, structured curriculum',
  },
  {
    icon: LineChart,
    label: 'Track your progress in real time',
  },
  {
    icon: Award,
    label: 'Earn certificates you can share',
  },
] as const;

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <section
        aria-label="LXP Platform introduction"
        className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:flex"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'radial-gradient(circle, currentColor 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary-foreground/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary-foreground/10 blur-3xl"
        />

        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative flex items-center gap-2 font-semibold tracking-tight"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-foreground/10">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </div>
          <span>LXP Platform</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="relative max-w-md space-y-5"
        >
          <h1 className="text-4xl font-semibold leading-tight tracking-tight">
            Learn new skills, at your own pace, with proof to show for it.
          </h1>
          <p className="text-primary-foreground/80">
            A structured learning platform with real courses, real progress
            tracking, and certificates you actually earn.
          </p>

          <ul className="space-y-3 pt-2 text-sm text-primary-foreground/80">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <li key={benefit.label} className="flex items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {benefit.label}
                </li>
              );
            })}
          </ul>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative text-xs text-primary-foreground/60"
        >
          &copy; {new Date().getFullYear()} LXP Platform. All rights reserved.
        </motion.p>
      </section>

      <section
        aria-label="Authentication"
        className="flex min-h-screen items-center justify-center bg-background px-4 py-12 sm:px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full max-w-sm"
        >
          {children}
        </motion.div>
      </section>
    </div>
  );
}
