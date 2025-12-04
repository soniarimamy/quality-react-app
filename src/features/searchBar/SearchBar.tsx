import { useState } from 'react';
import { CustomInput } from '../../Components/CustomInput/CustomInput';

export function SearchBarFeature({ onSearch }: any) {
  const [value, setValue] = useState('');

  return (
    <>
      <CustomInput placeholder="Search..." onChange={setValue} />
      <button onClick={() => onSearch(value)}>Search</button>
    </>
  );
}
