import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/todos/");
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4 text-center">Title</h1>
      <div className="space-y-2">
        {data?.map((i) => (
          <p className="text-red-700 font-medium" key={i.id}>
            {i.title}
          </p>
        ))}
      </div>
    </div>
  );
}

export default App;
