import Header from "./Header.jsx";
import Sidebar from "./Sidebar.jsx";
import Footer from "./Footer.jsx";

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <div className="content d-flex">
        <Sidebar />
        <main>
          <div className="container">{children}</div>
        </main>
      </div>
      <Footer />
    </>
  );
}
