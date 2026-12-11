import { execSync, spawn } from "node:child_process";

const URL_STATUS = "http://localhost:3000/api/v1/status";

async function aguardar(descricao, verificar, tentativas = 120) {
  for (let tentativa = 0; tentativa < tentativas; tentativa++) {
    try {
      if (await verificar()) return;
    } catch {
      // ainda não está pronto
    }
    await new Promise((resolver) => setTimeout(resolver, 500));
  }
  throw new Error(`Tempo esgotado aguardando ${descricao}.`);
}

async function servidorRespondendo() {
  const resposta = await fetch(URL_STATUS);
  return resposta.status === 200;
}

function aguardarBancoDeDados() {
  return aguardar("o banco de dados", () => {
    execSync("docker exec postgres-dev pg_isready --host localhost --quiet", {
      stdio: "ignore",
    });
    return true;
  });
}

export async function setup() {
  execSync("npm run services:up", { stdio: "ignore" });
  await aguardarBancoDeDados();

  if (await servidorRespondendo().catch(() => false)) return;

  // O Vitest define NODE_ENV=test; o servidor precisa carregar o .env.development.
  const servidor = spawn("npx", ["next", "dev"], {
    detached: true,
    env: { ...process.env, NODE_ENV: "development" },
  });
  let logDoServidor = "";
  servidor.stdout.on("data", (dados) => (logDoServidor += dados));
  servidor.stderr.on("data", (dados) => (logDoServidor += dados));

  const encerrarServidor = () => process.kill(-servidor.pid);

  try {
    await aguardar("o servidor web", servidorRespondendo);
  } catch (erro) {
    encerrarServidor();
    erro.message += `\n\nLog do servidor:\n${logDoServidor}`;
    throw erro;
  }

  return encerrarServidor;
}
