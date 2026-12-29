import { expect, test, vi } from "vitest";

test("variável não usada", () => {
  const naoUsada = 1;
  expect(true).toBe(true);
});

test("mock", () => {
  const falso = vi.fn();
  falso();
  expect(falso).toHaveBeenCalled();
});

test("expect que nunca é executado", () => {
  [].forEach((item) => {
    expect(item).toBe(1);
  });
});
