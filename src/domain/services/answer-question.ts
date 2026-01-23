import { Answer } from "../entities/answer.js";
import type { AnswersRepository } from "../repositories/answers-repository.js";

//entao aqui vai ter a interface para o request do caso de uso de responder a pergunta
interface AnswerQuestionUseCaseRequest {
  instructorId: string;
  questionId: string;
  content: string;
}

export class AnswerQuestionUseCase {
  constructor(private answersRepository: AnswersRepository) {}
  //metodo execute que recebe o request e retorna uma promise de answer
  //mandando o instructorId, questionId e content para criar a resposta da pergunta
  async execute({
    instructorId,
    questionId,
    content,
  }: AnswerQuestionUseCaseRequest) {
    const answer = new Answer({
      content,
      authorId: instructorId,
      questionId,
      createdBy: "instructor",
      isApproved: true,
    });
    //salvando a resposta no repositorio de respostas 
    await this.answersRepository.create(answer);

    return answer;
  }
}
