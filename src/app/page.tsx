import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background p-8 text-center text-foreground">
      <h1 className="text-3xl font-semibold tracking-tight">
        Proyecto listo para empezar
      </h1>
      <p className="max-w-md text-muted-foreground">
        Next.js + Tailwind + shadcn/ui configurados. La skill{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
          ui-ux-pro-max
        </code>{" "}
        y el conector 21st.dev están listos para diseñar y traer componentes.
      </p>
      <Button>Empezar a construir</Button>
    </div>
  );
}
