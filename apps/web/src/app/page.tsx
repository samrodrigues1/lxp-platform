'use client';

import Link from 'next/link';
import {
  Award,
  BookOpen,
  ChevronRight,
  GraduationCap,
  LineChart,
  Sparkles,
  Users,
} from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCourses } from '@/features/courses/hooks/use-courses';

const VALUE_PROPS = [
  {
    icon: BookOpen,
    title: 'Structured, expert-built courses',
    description:
      'Every course is organized into clear modules and lessons so you always know what to learn next.',
  },
  {
    icon: LineChart,
    title: 'Track real progress',
    description:
      'See exactly how far you\u2019ve come in every course you\u2019re enrolled in, at a glance.',
  },
  {
    icon: Award,
    title: 'Earn certificates',
    description:
      'Complete a course and add a verifiable certificate to your profile.',
  },
  {
    icon: Sparkles,
    title: 'Test your knowledge',
    description:
      'Built-in quizzes reinforce what you\u2019ve learned before you move on.',
  },
] as const;

const STEPS = [
  { number: '01', title: 'Browse the catalog', description: 'Explore courses across every level, from beginner to advanced.' },
  { number: '02', title: 'Enroll instantly', description: 'Start a course the moment you find one that fits your goals.' },
  { number: '03', title: 'Learn at your pace', description: 'Work through modules and lessons on your own schedule.' },
  { number: '04', title: 'Get certified', description: 'Finish the course and earn a certificate to show for it.' },
] as const;

export default function LandingPage() {
  const { data: courses } = useCourses();
  const courseCount = courses?.length ?? 0;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <GraduationCap className="h-4 w-4" />
            </div>
            LXP Platform
          </Link>

          <nav className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Get started</Link>
            </Button>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden border-b">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              'radial-gradient(circle, currentColor 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-20 md:grid-cols-2 md:px-6 md:py-28">
          <div className="space-y-6">
            {courseCount > 0 && (
              <Badge variant="secondary" className="w-fit">
                {courseCount} courses available now
              </Badge>
            )}

            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Learn new skills, at your own pace, with proof to show for it.
            </h1>

            <p className="max-w-md text-lg text-muted-foreground">
              A structured learning platform with real courses, real progress
              tracking, and certificates you actually earn.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button size="lg" asChild>
                <Link href="/register">
                  Start learning free
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/courses">Browse courses</Link>
              </Button>
            </div>
          </div>

          <div className="relative hidden md:block">
            <Card className="border-2">
              <CardContent className="space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">
                    Your progress
                  </span>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'Module 1', value: 100 },
                    { label: 'Module 2', value: 65 },
                    { label: 'Module 3', value: 20 },
                  ].map((item) => (
                    <div key={item.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-muted-foreground">
                          {item.label}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Illustrative preview — not live data
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight">
            Everything you need to actually finish what you start
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPS.map((prop) => {
            const Icon = prop.icon;
            return (
              <Card key={prop.title}>
                <CardContent className="space-y-3 pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">{prop.title}</h3>
                  <p className="text-sm text-muted-foreground">{prop.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="border-y bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight">How it works</h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => (
              <div key={step.number} className="space-y-2">
                <span className="text-sm font-semibold text-primary">
                  {step.number}
                </span>
                <h3 className="font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 text-center md:px-6">
        <h2 className="text-3xl font-semibold tracking-tight">
          Ready to start learning?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          Create a free account and enroll in your first course today.
        </p>
        <Button size="lg" className="mt-6" asChild>
          <Link href="/register">
            Get started
            <ChevronRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground md:flex-row md:px-6">
          <span>&copy; {new Date().getFullYear()} LXP Platform. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hover:text-foreground">
              Sign in
            </Link>
            <Link href="/register" className="hover:text-foreground">
              Get started
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}