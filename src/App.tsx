import { useState } from "react";

function App() {
  const [orders, setOrders] = useState<string[]>([]);
  const [food, setFood] = useState("");
  const [editIndex, setEditIndex] = useState<number | null>(null);

  // Create และ Update
  const saveOrder = () => {
    if (food.trim() === "") return;

    if (editIndex !== null) {
      const newOrders = [...orders];
      newOrders[editIndex] = food;
      setOrders(newOrders);
      setEditIndex(null);
    } else {
      setOrders([...orders, food]);
    }

    setFood("");
  };

  // Delete
  const deleteOrder = (index: number) => {
    setOrders(orders.filter((_, i) => i !== index));
  };

  // Edit
  const editOrder = (index: number) => {
    setFood(orders[index]);
    setEditIndex(index);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🍔 App สั่งอาหาร</h1>

      <input
        type="text"
        placeholder="กรอกชื่ออาหาร"
        value={food}
        onChange={(e) => setFood(e.target.value)}
      />

      <button onClick={saveOrder}>
        {editIndex !== null ? "อัปเดต" : "สั่งอาหาร"}
      </button>

      <hr />

      <h2>รายการอาหาร</h2>

      <ul>
        {orders.map((order, index) => (
          <li key={index}>
            {order}
            <button onClick={() => editOrder(index)}>แก้ไข</button>
            <button onClick={() => deleteOrder(index)}>ลบ</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;