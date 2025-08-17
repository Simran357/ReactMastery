import { useReducer, useEffect } from 'react';

const initialState = {
  task: [],
  isLoading: false,
  isError: false
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'TaskList':
      return {
        task: action.payload,
        isLoading: false,
        isError: false,
      };
    case 'Loading':
      return {
        task: [],
        isLoading: true,
        isError: false,
      };
    case 'isError':
      return {
        task: [],
        isLoading: false,
        isError: true,
      };
       case 'EditSave':
  const updatedTasks = state.task.map((item) =>
    item.id === action.payload.id
      ? { ...item, login: action.payload.newValue }
      : item
  );
   return {
    ...state,
    task: updatedTasks,
    isLoading: false,
    isError: false,
  };;

    default:
      return state;
  }
};

const useApiCustomHook = (url) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const fetchTaskList = async () => {
    dispatch({ type: 'Loading' });

    try {
      const res = await fetch(url);
      const result = await res.json();

      if (result && result.items) {
        dispatch({ type: 'TaskList', payload: result.items });
      } else {
        dispatch({ type: 'isError' });
      }
    } catch (error) {
      dispatch({ type: 'isError' });
    }
  };

  useEffect(() => {
    if (url) fetchTaskList();
  }, [url]);

  return { ...state, dispatch };

};

export default useApiCustomHook;
