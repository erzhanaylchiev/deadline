import MainRoutes from "../../routes/MainRouter";
import Header from "./header/Header";

const Layout = () => {
  return (
    <div>
      <Header />
      <MainRoutes />
    </div>
  );
};

export default Layout;
