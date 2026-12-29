import { useEffect } from "react";
import { Home } from "lucide-react";

const NotFound = () => {
  useEffect(() => {
    document.title = "Page not found · Stack Panic";
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-4 py-10">
      <div className="neo-card max-w-md w-full p-6 sm:p-8 text-center">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
          Error 404
        </p>
        <h1 className="font-heading font-black text-6xl sm:text-7xl leading-[0.9] mb-4">
          STACK
          <br />
          <span className="text-primary">CRASHED</span>
        </h1>
        <p className="font-body text-sm text-muted-foreground mb-8 leading-relaxed">
          This page never shipped. The rest of the product is still running.
        </p>
        <a
          href="/"
          className="neo-button inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground min-h-[44px] px-6 py-3 text-sm"
        >
          <Home className="w-4 h-4" /> BACK TO THE GAME
        </a>
      </div>
    </main>
  );
};

export default NotFound;
