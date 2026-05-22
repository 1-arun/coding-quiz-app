import { useContext } from "react";
import { QuizContext } from "./QuizContextValue";

export default function useQuiz() {
  return useContext(QuizContext);
}
