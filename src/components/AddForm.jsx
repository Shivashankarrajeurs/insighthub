import { useState } from "react";

function AddForm({ addItem }) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addItem({
      id: Date.now(),
      title,
      url,
    });

    setTitle("");
    setUrl("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}

export default AddForm;