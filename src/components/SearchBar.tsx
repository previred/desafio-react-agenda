import { useState, useEffect } from 'react';
import { Input, Grid } from 'antd';
import { useDebounce } from '../hooks/useDebounce';
import { useUsersContext } from '../context/UsersContext';

const { Search } = Input;

/**
 * SearchBar
 * Input with debounce used to update global query in UsersContext
 */
const SearchBar = () => {
  const { setQ } = useUsersContext();
  const [value, setValue] = useState('');
  const screens = Grid.useBreakpoint();
  const debounced = useDebounce(value, 400);

  useEffect(() => {
    setQ(debounced);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  return (
    <Search
      placeholder="Buscar contactos..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
      style={{ width: screens.md ? 320 : '100%' }}
      allowClear
      aria-label="Buscar contactos"
    />
  );
};

export default SearchBar;
