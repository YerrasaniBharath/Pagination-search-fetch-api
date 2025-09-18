import React, { useEffect, useState } from 'react';

const App = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const recordsPerPage = 5;

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => setData(data));
  }, []);

  // filter first
  const filteredData = data.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  // total pages after filtering
  const totalPages = Math.ceil(filteredData.length / recordsPerPage);

  // calculate slice
  const startIndex = (page - 1) * recordsPerPage;
  const endIndex = startIndex + recordsPerPage;
  const currentRecords = filteredData.slice(startIndex, endIndex);

  return (
    <div>
      <input
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1); // reset to first page on search
        }}
        placeholder="Search product name"
      />

      {currentRecords.map(item => (
        <div key={item.id}>
          <div>{item.title}</div>
          <img src={item.image} height="200px" width="200px" alt={item.title} />
        </div>
      ))}

      <div style={{ marginTop: "20px" }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
        <span style={{ margin: "0 10px" }}>
          Page {page} of {totalPages || 1}
        </span>
        <button disabled={page === totalPages || totalPages === 0} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
};

export default App;
