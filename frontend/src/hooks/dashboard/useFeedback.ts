import { useMutation } from "@tanstack/react-query";
import { postFeedback } from "~/services/dashboard/dashboard.service";

export const FEEDBACK_MUTATION_ID = "feedback";

export const useFeedback = () => {
  return useMutation<void, Error, FeedbackData>({
    mutationKey: [FEEDBACK_MUTATION_ID],
    mutationFn: async (input) => {
      return await postFeedback(input);
    },
  });
};
