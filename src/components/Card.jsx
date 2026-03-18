function Card({ item, deleteItem }) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h3>{item.title}</h3>
      <a href={item.url} target="_blank">Visit</a>
      <br />
      <button onClick={() => deleteItem(item.id)}>Delete</button>
    </div>
  );
}

export default Card;