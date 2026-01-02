import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      {/* Hero */}
      <section className="max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Share your ideas with the world
        </h1>

        <p className="mt-4 text-muted-foreground text-lg">
          A modern blogging platform built with Next.js, Convex, and Better Auth.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/blog" className={buttonVariants({ size: "lg" })}>
            Read Blogs
          </Link>

          <Link
            href="/create"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Create a Post
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="mt-24 grid gap-6 sm:grid-cols-3 max-w-4xl text-left">
        <div className="p-4 rounded-lg border">
          <h3 className="font-semibold text-lg">⚡ Fast</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time data powered by Convex.
          </p>
        </div>

        <div className="p-4 rounded-lg border">
          <h3 className="font-semibold text-lg">🔒 Secure</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Authentication handled with Better Auth.
          </p>
        </div>

        <div className="p-4 rounded-lg border">
          <h3 className="font-semibold text-lg">📝 Simple</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Focus on writing, not configuration.
          </p>
        </div>
      </section>
    </main>
  );
}
