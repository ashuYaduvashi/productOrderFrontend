import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductList from "./component/productList";
import OrderForm from "./component/OrderForm";
import PaymentPage from "./component/PaymentPage";
import PaymentSuccess from "./component/PaymentSuccess";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/order" element={<OrderForm />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;