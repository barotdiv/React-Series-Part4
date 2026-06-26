import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './App.css';

function App() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 5000,
    },
    {
      id: 2,
      name: "Phone",
      price: 20000,
    },
    {
      id: 3,
      name: "HeadPhones",
      price: 3000,
    },
  ];
  return (
    <>
      <Navbar />
      <ProductList products={products} />
      <Cart />
    </>
  );
}

export default App;
