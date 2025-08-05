import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api_crud } from "..";
import type { Product } from "../../types";

const useGetQuery = () => {
  return useQuery<Product.GetProductRes, Error>({
    queryKey: ["messages"],
    queryFn: async () => {
      const response = await api_crud.get("/messages");
      return response.data;
    },
  });
};

const useCreateQuery = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newMessage: { author: string; message: string }) => {
      const params = new URLSearchParams();
      params.append("author", newMessage.author);
      params.append("message", newMessage.message);

      const response = await api_crud.post("/messages", params, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/messages"] });
    },
  });
};

export { useGetQuery, useCreateQuery };
