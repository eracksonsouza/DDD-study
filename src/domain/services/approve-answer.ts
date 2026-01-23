import type { AnswersRepository } from "../repositories/answers-repository.js";

interface ApproveAnswerUseCaseRequest {
  answerId: string;
  instructorId: string;
}

export class ApproveAnswerUseCase {
  constructor(private answersRepository: AnswersRepository) {}

  async execute({ answerId }: ApproveAnswerUseCaseRequest) {
    const answer = await this.answersRepository.findById(answerId);

    if (!answer) {
      return null;
    }

    answer.approve();
    await this.answersRepository.save(answer);

    return answer;
  }
}
