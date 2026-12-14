import { Navbar } from "@/components/Navbar";

export function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>
      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
        Campus Workspace · CSE-2340 Software Development I · Institutional `.ac.bd` Access Only
      </footer>
    </div>
  );
}
