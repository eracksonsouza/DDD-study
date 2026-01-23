import { expect, test } from "vitest";
import type { Answer } from "../entities/answer.js";
import type { AnswersRepository } from "../repositories/answers-repository.js";
import { StudentAnswerQuestionUseCase } from "./student-answer-question.js";

test("student creates an answer pending approval", async () => {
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

  const answer = await studentAnswerQuestion.execute({
    questionId: "1",
    studentId: "1",
    content: "Resposta do aluno",
  });

  expect(answer.createdBy).toEqual("student");
  expect(answer.isApproved).toEqual(false);
  expect(createdAnswers).toHaveLength(1);
});
