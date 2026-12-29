
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <main>
        <h2>Welcome to Product Catalog</h2>
        <p>Discover our products in one place.</p>
        <ProductList />
      </main>
      <Footer />
    </>
  );
}

export default App;
