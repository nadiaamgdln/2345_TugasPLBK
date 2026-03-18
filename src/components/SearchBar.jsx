// src/components/SearchBar.jsx
export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <input
      type="text"
      placeholder="Cari produk..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="input-pill"
      style={{ background: '#fff' }}
    />
  );
}
