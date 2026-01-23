import { expect, test } from "vitest";
import { Slug } from "./slug.js";

test("should create a valid slug", () => {
  //mensagem de teste para criar um slug valido (onde vai converter o texto para minusculo, remover caracteres especiais e substituir espaços por hifens)
  const text = "Hello World! This is a Test-";
  //logo aqui eu vou criar o slug a partir do texto acima e verificar se o valor do slug é igual ao esperado
  const slug = Slug.create(text);
  expect(slug.value).toBe("hello-world-this-is-a-test");
});

test ('it should be able to create a new slug from text', () => {
    const slug = Slug.create('New Slug Example!');
    expect(slug.value).toBe('new-slug-example');
})