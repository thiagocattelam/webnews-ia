import Confete from "./confete";

// A página é gerada estaticamente e regenerada em segundo plano (ISR)
// no máximo a cada 60 segundos, em vez de consultar a API a cada acesso.
export const revalidate = 60;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new",
      { next: { revalidate }, signal: AbortSignal.timeout(3000) },
    );
    if (!resposta.ok) return null;
    const cabecalho = resposta.headers.get("x-pagination-total-rows");
    if (cabecalho === null) return null;
    const total = Number(cabecalho);
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Page() {
  const total = await buscarTotalDeConteudos();

  return (
    <main>
      <Confete />
      <p className="selo">Em construção</p>
      <h1>TabNews</h1>
      <p className="descricao">
        Estamos nesse exato momento reconstruindo o TabNews pelo{" "}
        <a href="https://curso.dev">curso.dev/IA</a>. Um lugar na internet para
        quem trabalha com tecnologia e precisa consumir conteúdos com valor
        concreto
      </p>
      {total !== null && (
        <p className="total">
          <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados
          no TabNews
        </p>
      )}
      <a className="botao" href="https://www.tabnews.com.br">
        Acessar o TabNews oficial
      </a>
    </main>
  );
}
