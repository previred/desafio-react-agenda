import logo from './logo.svg';
import './App.css';
import { Button } from "antd";
import { Table } from "antd";

function App() {
  return (
    <div className="App">
      <header>
      </header>
      <Button type="primary">Primary Button</Button>
      <Button>Default Button</Button>
      <Button type="dashed">Dashed Button</Button>
      <Button type="text">Text Button</Button>
      <Button type="link">Link Button</Button>
    </div>
  );
}

export default App;
