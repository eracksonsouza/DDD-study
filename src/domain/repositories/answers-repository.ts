// os repositories devem refletir as mudanças feitas nas entidades , que no caso
// eh uma maneira de garantir as camadas do dominio e infraestrutura estejam alinhadas
//camada de persistencia

import type { Answer } from "../entities/answer.js";

export interface AnswersRepository {
  create(answer: Answer): Promise<void>;
  findById(id: string): Promise<Answer | null>;
  save(answer: Answer): Promise<void>;
}
