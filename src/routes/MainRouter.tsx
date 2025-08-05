import { Route, Routes } from "react-router-dom";
import AddProduct from "../components/product/AddProduct";
import ListProduct from "../components/product/ListProduct";

const MainRoutes = () => {
  const routes = [
    {
      link: "/addproduct",
      element: <AddProduct />,
    },
    {
      link: "/listproduct",
      element: <ListProduct />,
    },
  ];

  return (
    <Routes>
      {routes.map((item, index) => (
        <Route path={item.link} element={item.element} key={index} />
      ))}
    </Routes>
  );
};

export default MainRoutes;
