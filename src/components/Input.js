import React, { useState } from "react";

const App = () => {
  const [users, setUsers] = useState([{ name: "", age: "" }]);

  
  const addField = () => {
    setUsers([...users, { name: "", age: "" }]);
  };

  
  const removeField = (index) => {
    const updatedUsers = users.filter((user, i) => i !== index);
    setUsers(updatedUsers);
  };


  const handleChange = (index, event) => {
    const { name, value } = event.target;

    const updatedUsers = [...users];

    updatedUsers[index][name] = value;

    setUsers(updatedUsers);
  };

 
  const handleSubmit = (event) => {
    event.preventDefault();

    console.log(users);
  };

  return (
    <div>

      <form onSubmit={handleSubmit}>
        {users.map((user, index) => (
          <div key={index}>

            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={user.name}
              onChange={(event) => handleChange(index, event)}
              required
            />

            <input
              type="number"
              name="age"
              placeholder="Enter Age"
              value={user.age}
              onChange={(event) => handleChange(index, event)}
              required
            />

            <button
              type="button"
              onClick={() => removeField(index)}
              disabled={users.length === 1}
            >
              Remove
            </button>

            <br />
            <br />
          </div>
        ))}

        <button type="button" onClick={addField}>
          Add More Fields
        </button>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default App;
