import React, { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import debounce from 'lodash/debounce';;

const TriggersearchTerm = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isValidResult, setIsValidResult] = useState(false); // to track if result found
  const navigate = useNavigate();

  // ✅ Function to check API result (without navigating yet)
  const checkApiForTerm = async (term) => {
    try {
      const res = await fetch(`https://api.github.com/search/users?q=${term}`);
      const data = await res.json();

      // If valid result found, update the flag
      if (data?.items?.length > 0) {
        setIsValidResult(true);
        // ✅ Navigate now (after debounce)
        navigate('/FetchingApi', { state: { searchTerm: term } });
      } else {
        setIsValidResult(false);
      }
    } catch (err) {
      setIsValidResult(false);
    }
  };

  // ✅ Debounced version of API checker
  const debouncedCheckApi = useCallback(
    debounce((value) => {
      checkApiForTerm(value);
    }, 500),
    []
  );

  // ✅ Trigger debounce whenever input changes
  useEffect(() => {
    if (searchTerm.trim() !== '' ) {
      debouncedCheckApi(searchTerm);
    }
    return debouncedCheckApi.cancel;
  }, [searchTerm, debouncedCheckApi]);

  return (
    <div className="flex flex-col gap-5 items-center p-6 bg-white shadow-lg rounded-xl max-w-md mt-8">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="rounded-xl p-2 border"
        placeholder="Search"
      />
      <button
        className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white  p-2 rounded-xl text-sm font-medium shadow-lg hover:scale-105 transition"
        onClick={() => navigate('/FetchingApi', { state: { searchTerm } })}
        disabled={!isValidResult}
      >
        Call API
      </button>
    </div>
  );
};

export default TriggersearchTerm;
