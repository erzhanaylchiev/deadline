import { useGetQuery } from "../../api/crud/crudProduct";

const ListProduct = () => {
  const { data, isLoading, isError, error } = useGetQuery();

  if (isLoading) return <p>Загрузка...</p>;
  if (isError) return <p>Ошибка: {error.message}</p>;

  return (
    <div>
      {data?.map((item) => (
        <div key={item._id}>
          <p>{item.message}</p>
          <h1>{item.author}</h1>
          <p>{item.datetime}</p>
        </div>
      ))}
    </div>
  );
};

export default ListProduct;
