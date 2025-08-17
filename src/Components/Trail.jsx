import React, { useState, useCallback } from 'react';
import debounce from 'lodash/debounce';

const DebugDebounce = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Without useCallback
  const badDebounce = debounce((value) => {
    console.log('Creating badDebounce')
    console.log('Bad Debounce API call:', value, new Date().toISOString());
  }, 500);

  // With useCallback
  const goodDebounce = useCallback(
    debounce((value) => {
      console.log('Creating goodDebounce')
      console.log('Good Debounce API call:', value, new Date().toISOString());
    }, 500),
    []
  );

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          console.log('Input changed:', e.target.value);
          badDebounce(e.target.value);
          goodDebounce(e.target.value);
        }}
      />
    </div>
  );
};

export default DebugDebounce;