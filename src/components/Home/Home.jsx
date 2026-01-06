import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";
import Headar from "../Headar/Headar";

const Home = () => {
  return (
    <div>
      <Headar></Headar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default Home;
