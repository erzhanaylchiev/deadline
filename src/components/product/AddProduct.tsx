import { useState } from "react";
import { useCreateQuery } from "../../api/crud/crudProduct";

const AddProduct = () => {
  const { mutateAsync: postQueryProduct, isPending } = useCreateQuery();
  const [inputMessage, setInputMessage] = useState("");
  const [inputAuthor, setInputAuthor] = useState("");

  const handlerCreateProduct = async () => {
    if (!inputMessage.trim() || !inputAuthor.trim()) return;

    try {
      await postQueryProduct({
        message: inputMessage,
        author: inputAuthor,
      });

      setInputMessage("");
      setInputAuthor("");
    } catch (error) {
      console.error("Ошибка при создании:", error);
    }
  };

  return (
    <div>
      <input
        value={inputMessage}
        onChange={(e) => setInputMessage(e.target.value)}
        type="text"
        placeholder="message"
      />
      <input
        value={inputAuthor}
        onChange={(e) => setInputAuthor(e.target.value)}
        type="text"
        placeholder="author"
      />
      <button onClick={handlerCreateProduct} disabled={isPending}>
        {isPending ? "Создание..." : "Create"}
      </button>
    </div>
  );
};

export default AddProduct;
