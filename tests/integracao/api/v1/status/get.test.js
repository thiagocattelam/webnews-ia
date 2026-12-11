import { describe, expect, test } from "vitest";

describe("GET /api/v1/status", () => {
  test("retorna o status atual da aplicação e do banco de dados", async () => {
    const resposta = await fetch("http://localhost:3000/api/v1/status");
    expect(resposta.status).toBe(200);

    const corpo = await resposta.json();

    const atualizadoEm = new Date(corpo.atualizado_em).toISOString();
    expect(corpo.atualizado_em).toBe(atualizadoEm);

    const bancoDeDados = corpo.dependencias.banco_de_dados;
    expect(bancoDeDados.versao).toBe("19.0");
    expect(bancoDeDados.maximo_de_conexoes).toBe(100);
    expect(bancoDeDados.conexoes_abertas).toBe(1);
  });
});

describe("GET /api/v1/status (teste sem expect)", () => {
  test("chama a rota sem verificar nada", async () => {
    await fetch("http://localhost:3000/api/v1/status");
  });
});
