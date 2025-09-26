import "./App.css";
import Counter from "./components/Counter";
import TimerCounter from "./components/TimerCounter";
import WindowWidth from "./components/WindowWidth";
import ProductDetails from "./components/ProductDetails";
import PreferencesForm from "./components/PreferencesForm";
import FilterableList from "./components/FilterableList";

function App() {
  return (
    <>
      <Counter />
      <br />
      <TimerCounter />
      <br />
      <WindowWidth />
      <br />
      <ProductDetails />
      <br />
      <PreferencesForm />
      <br />
      <FilterableList />
    </>
  );
}

export default App;
