'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';

import { LoginForm } from '@/features/auth/components/login-form';

export default function LoginPage() {
  return (
    <main className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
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
            Structured courses, real progress tracking, and certificates you
            actually earn — all in one place.
          </p>

          <ul className="space-y-3 pt-2 text-sm text-primary-foreground/80">
            <li className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              Expert-built, structured curriculum
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              Verifiable certificates on completion
            </li>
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
        aria-label="Sign in"
        className="flex items-center justify-center bg-background px-4 py-12 sm:px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="w-full max-w-sm space-y-8"
        >
          <div className="flex flex-col items-center gap-3 text-center lg:items-start lg:text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground lg:hidden">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Welcome back
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Sign in to continue to your courses and progress.
              </p>
            </div>
          </div>

          <LoginForm />

          <div className="space-y-3 text-center text-sm lg:text-left">
            <Link
              href="/forgot-password"
              className="inline-block text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Forgot your password?
            </Link>
            <p className="text-muted-foreground">
              Don&apos;t have an account?{' '}
              <Link
                href="/register"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                Create one
              </Link>
            </p>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
