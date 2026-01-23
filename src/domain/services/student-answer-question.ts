import { Answer } from "../entities/answer.js";
import type { AnswersRepository } from "../repositories/answers-repository.js";

interface StudentAnswerQuestionUseCaseRequest {
  studentId: string;
  questionId: string;
  content: string;
}

export class StudentAnswerQuestionUseCase {
  constructor(private answersRepository: AnswersRepository) {}

  async execute({
    studentId,
    questionId,
    content,
  }: StudentAnswerQuestionUseCaseRequest) {
    const answer = new Answer({
      content,
      authorId: studentId,
      questionId,
      createdBy: "student",
      isApproved: false,
    });

    await this.answersRepository.create(answer);

    return answer;
  }
}
