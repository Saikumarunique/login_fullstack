import React, { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div>
      {/* If user is null show Login page */}
      {/* If user is not null show Dashboard */}
      {user ? (
        <Dashboard username={user} />
      ) : (
        <Login setUser={setUser} />
      )}
    </div>
  );
}

export default App;
