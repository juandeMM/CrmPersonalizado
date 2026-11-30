import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const FEATURES = [
  {
    title: "Pipeline pensado para proyectos de IA",
    description:
      "Lleva cada oportunidad desde el primer contacto hasta la propuesta firmada, con etapas pensadas para ventas de consultoría e implementación de IA.",
  },
  {
    title: "Clientes y proyectos en un solo lugar",
    description:
      "Organiza a tus clientes por proyectos, y dentro de cada proyecto ve el progreso y la conversación con tu equipo.",
  },
  {
    title: "Pensado para agencias de IA",
    description:
      "Un CRM a medida para cómo trabaja realmente una agencia de IA, no un CRM genérico de ventas adaptado a la fuerza.",
  },
] as const;

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-background px-6 py-16">
      <div className="flex max-w-2xl flex-col items-center gap-6 text-center">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          El CRM para tu agencia de IA
        </h1>
        <p className="text-lg text-muted-foreground">
          Gestiona clientes, proyectos y la conversación con tu equipo en un solo lugar, pensado
          para cómo trabaja una agencia que vende proyectos y servicios de inteligencia artificial.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button size="lg" render={<Link href="/signup" />}>
            Crear cuenta
          </Button>
          <Button size="lg" variant="outline" render={<Link href="/login" />}>
            Iniciar sesión
          </Button>
        </div>
      </div>

      <div className="mt-16 grid w-full max-w-5xl gap-6 sm:grid-cols-3">
        {FEATURES.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <CardTitle className="text-lg">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
