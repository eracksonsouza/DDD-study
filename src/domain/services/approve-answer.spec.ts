import { expect, test } from "vitest";
import type { Answer } from "../entities/answer.js";
import type { AnswersRepository } from "../repositories/answers-repository.js";
import { ApproveAnswerUseCase } from "./approve-answer.js";
import { StudentAnswerQuestionUseCase } from "./student-answer-question.js";

test("instructor approves a student answer", async () => {
  const createdAnswers: Answer[] = [];
  const fakeAnswersRepository: AnswersRepository = {
    create: async (answer: Answer) => {
      createdAnswers.push(answer);
    },
    findById: async (id) => {
      return createdAnswers.find((answer) => answer.id === id) ?? null;
    },
    save: async () => {
      return;
    },
  };

  const studentAnswerQuestion = new StudentAnswerQuestionUseCase(
    fakeAnswersRepository,
  );
  const approveAnswer = new ApproveAnswerUseCase(fakeAnswersRepository);

  const answer = await studentAnswerQuestion.execute({
    questionId: "1",
    studentId: "1",
    content: "Resposta do aluno",
  });

  expect(answer.isApproved).toEqual(false);

  const approved = await approveAnswer.execute({
    answerId: answer.id,
    instructorId: "10",
  });

  expect(approved?.isApproved).toEqual(true);
});
