import React, { useState, useEffect } from 'react';

// Constants
const GITHUB_API_URL = 'https://api.github.com/search/users?q=';

// fetchUsers function
function fetchUsers(term) {
  let status = "pending";
  let result;
  let promise = fetch(`${GITHUB_API_URL}${term}`)
    .then(res => {
      if (!res.ok) throw new Error('API error');
      return res.json();
    })
    .then(data => {
      status = "success";
      result = data.items || [];
      console.log('fetchUsers Success:', { status, result }); //5
    })
    .catch(err => {
      status = "error";
      result = err;
      console.log('fetchUsers Error:', { status, result });
    });

  const resourceObject = {
    readData() {
      console.log('resource.read called:', { status, result }); //6 on button click called lisst ayi api ki
      if (status === "pending") throw promise;
      if (status === "error") throw result;
      return result;
    }
  };
  console.log('resource created:', resourceObject); //4
  return resourceObject;
  
}

// Main App Component
function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [resource, setResource] = useState(null);
  const [users, setUsers] = useState([]);

  // Handle search input and create resource
  useEffect(() => {
    if (searchTerm.trim()) {
      console.log('Creating resource for:', searchTerm); //3
      const fetching = fetchUsers(searchTerm)
      setResource(fetching);
      console.log(fetching,'fetching')
    } else {
      console.log('Clearing resource: searchTerm is empty'); //1
      setResource(null);
      setUsers([]);
    }
  }, [searchTerm]);

  // Handle search button click
  const handleSearch = () => {
    if (resource) {
      try {
        const data = resource.read();
        console.log('Validation data:', data); //7
        if (data.length > 0) {
          console.log('Setting users:', data);//8
          setUsers(data);
        } else {
          console.log('No users found, not updating users');
          setUsers([]);
        }
      } catch (err) {
        console.log('Validation error:', err);
      }
    } else {
      console.log('No resource to validate');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold mb-4">GitHub User Search</h1>
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => {
            console.log('Input changed:', e.target.value);//2
            setSearchTerm(e.target.value);
          }}
          className="rounded-xl p-2 border"
          placeholder="Search GitHub users"
        />
        <button
          onClick={handleSearch}
          disabled={!searchTerm.trim()}
          className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"
        >
          Search
        </button>
      </div>
      <React.Suspense fallback={<h2 className="text-center">Loading...</h2>}>
        {users.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 max-w-md">
            {users.map((user) => (
              <div
                key={user.id}
                className="p-4 bg-white shadow-xl rounded-xl text-center"
              >
                <h3 className="text-lg text-blue-500">{user.login}</h3>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No users to display</p>
        )}
      </React.Suspense>
    </div>
  );
}

export default App;