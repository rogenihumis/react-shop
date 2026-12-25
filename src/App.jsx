import Header from "./components/Header";
import Footer from "./components/Footer";
import Shop from "./components/Shop";
import "./App.css";
import { ContextProvider } from "./components/context";

function App() {
  return (
    <>
      <Header />
      <ContextProvider>
        <Shop />
      </ContextProvider>

      <Footer />
    </>
  );
}

export default App;
