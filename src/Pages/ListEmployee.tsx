import { useState } from 'react';
import { CustomTable } from '../features/Table/Table';
import { LogoutButton } from '../features/Logout/Logout';
import { SearchBarFeature } from '../features/searchBar/SearchBar';

export function ListEmployee() {
  const [data, setData] = useState(['Rakoto', 'Rabe', 'Rasoa']);

  const handleSearch = (value: string) => {
    const search = value.trim().toLowerCase();
    if (!search) {
      setData(data);
      return;
    }
    const filtered = data.filter((item) => item.toLowerCase().includes(search));
    setData(filtered);
  };

  return (
    <>
      <SearchBarFeature onSearch={handleSearch} />
      <CustomTable title="Employees" data={data} />
      <LogoutButton />
    </>
  );
}
