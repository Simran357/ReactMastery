import React, {useState} from 'react';
import { useLocation } from 'react-router-dom';
import useApiCustomHook from './ApiCustomHook';
import SingleTodo from './SingleTodo';

const FetchingApi = () => {
  const location = useLocation();
  const searchTerm = location.state?.searchTerm || '';

  const apiUrl = `https://api.github.com/search/users?q=${searchTerm}`
 const [editedId, setEditedId] = useState(null);
  const [editedValue, setEditedValue] = useState('');
const { task, isLoading, isError, dispatch } = useApiCustomHook(apiUrl);

  const handleEditClick = (id, currentValue) => {
    setEditedId(id);
    setEditedValue(currentValue);
  };

  const handleSave = (id) => {
  dispatch({
    type: 'EditSave',
    payload: { id, newValue: editedValue }
  });

  setEditedId(null);
};

  if (isLoading) return <h2 className="text-center mt-10">Loading...</h2>;
  if (isError) return <h2 className="text-center mt-10 text-red-500">Error occurred</h2>;

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 p-3">
      {task.map((todoItem, index) => (

        <SingleTodo
          key={todoItem.id}
          todo={todoItem.login}
          id={todoItem.index}
          isEditing={editedId === todoItem.id}
          editedValue={editedValue}
          onEditClick={() => handleEditClick(todoItem.id, todoItem.login)}
          onChange={(e) => setEditedValue(e.target.value)}
          onSave={() => handleSave(todoItem.id)}
          />
      ))}
    </div>
  );
};

export default FetchingApi;
