import { Layout } from "@/components/Layout";

export default function Dashboard() {
  return (
    <Layout>
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Bem-vindo!</h1>
        <p className="text-lg text-muted-foreground">Aqui está o resumo da plataforma Pekatê AI.</p>
      </div>
    </Layout>
  );
}
