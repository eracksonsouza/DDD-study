import { expect, test } from "vitest";
import type { Answer } from "../entities/answer.js";
import type { AnswersRepository } from "../repositories/answers-repository.js";
import { AnswerQuestionUseCase } from "./answer-question.js";

test("create an answer", async () => {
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
  const answerQuestion = new AnswerQuestionUseCase(fakeAnswersRepository);

  const answer = await answerQuestion.execute({
    questionId: "1",
    instructorId: "1",
    content: "Nova resposta",
  });

  expect(answer.content).toEqual("Nova resposta");
  expect(createdAnswers).toHaveLength(1);
  expect(createdAnswers[0]).toEqual(answer);
  expect(answer.createdBy).toEqual("instructor");
  expect(answer.isApproved).toEqual(true);
});
