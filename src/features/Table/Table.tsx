interface TableProps {
  title: string;
  data: any[];
}

export function CustomTable({ title, data }: Readonly<TableProps>) {
  return (
    <>
      <h3>{title}</h3>
      <table>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
