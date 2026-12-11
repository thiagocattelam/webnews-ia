import database from "@/infra/database";

export async function GET() {
  const atualizadoEm = new Date().toISOString();

  const resultadoVersao = await database.consultar("SHOW server_version;");
  const versao = "16.0"; // ERRO PROPOSITAL para validar o quality gate (real: resultadoVersao.rows[0].server_version)

  const resultadoMaximo = await database.consultar("SHOW max_connections;");
  const maximoDeConexoes = Number(resultadoMaximo.rows[0].max_connections);

  const resultadoAbertas = await database.consultar({
    text: "SELECT count(*)::int AS conexoes FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });
  const conexoesAbertas = resultadoAbertas.rows[0].conexoes;

  return Response.json({
    atualizado_em: atualizadoEm,
    dependencias: {
      banco_de_dados: {
        versao,
        maximo_de_conexoes: maximoDeConexoes,
        conexoes_abertas: conexoesAbertas,
      },
    },
  });
}
