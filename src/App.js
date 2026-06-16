import "./App.css";
import RetailApp from "./Retail/RetailApp";
import ErrorBoundary from "./Retail/ErrorBoundary/ErrorBoundary";

function App() {
  return (
    <div className="App">
      <ErrorBoundary>
        <RetailApp />
      </ErrorBoundary>
    </div>
  );
}

export default App;
