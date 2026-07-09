import { motion } from 'framer-motion';
import { Mail, PenTool } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground relative selection:bg-primary/20 selection:text-foreground">
      {/* Decorative vertical line */}
      <div className="absolute left-6 md:left-12 lg:left-24 top-0 bottom-0 w-[1px] bg-border opacity-50 hidden sm:block" />

      <main className="relative flex min-h-[100dvh] flex-col px-6 sm:px-16 md:px-24 lg:px-48 py-16 md:py-24 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col flex-1"
        >
          {/* Header */}
          <header className="flex justify-between items-center mb-24 md:mb-32">
            <div className="flex items-center gap-2">
              <span className="font-serif italic text-lg opacity-80">F.G.</span>
            </div>
            <div className="text-xs uppercase tracking-[0.2em] font-medium text-muted-foreground">
              Est. 2024
            </div>
          </header>

          {/* Main Content */}
          <div className="flex-grow flex flex-col justify-center max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <div className="h-[1px] w-8 bg-primary"></div>
              <span className="text-xs uppercase tracking-widest text-primary font-medium">
                Chapter One
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-semibold leading-[1.1] tracking-tight mb-8 text-foreground">
              Freya <br />
              <span className="italic font-medium text-foreground/70">Gaunt.</span>
            </h1>

            <div className="space-y-6 text-base sm:text-lg text-foreground/80 font-sans leading-relaxed max-w-xl">
              <p>
                Every story has to start somewhere. Right now, this space is like the first page of a new notebook—clean, quiet, and waiting for the right words.
              </p>
            </div>

            {/* Action / Future */}
            <div className="mt-12 md:mt-16 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <a 
                href="mailto:hello@freyagaunt.com" 
                className="group flex items-center gap-3 text-sm font-medium hover:text-primary transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-primary transition-colors duration-300">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="tracking-wide">Say hello</span>
              </a>

              <div className="hidden sm:block w-[1px] h-10 bg-border" />

              <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                  <PenTool className="w-4 h-4 opacity-70" />
                </div>
                <span className="tracking-wide">More to come</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-24 pt-8 border-t border-border/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Freya Gaunt. All rights reserved.</p>
            <p className="font-serif italic text-sm">"The beginning is the most important part of the work."</p>
          </footer>

        </motion.div>
      </main>
    </div>
  );
}
