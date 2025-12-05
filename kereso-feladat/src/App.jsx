import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const url = 'https://retoolapi.dev/yEtUV8/data';

  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [nev, setNev] = useState('');
  const [munka, setMunka] = useState('');
  const [lakohely, setLakohely] = useState('');
  const [azonosito, setAzonosito] = useState('');

  // Adatok lekérése
  useEffect(() => {
    const source = axios.CancelToken.source();

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(url, { cancelToken: source.token });
        setData(response.data);
        setFilteredData(response.data);
      } catch (err) {
        if (!axios.isCancel(err)) setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();

    return () => {
      source.cancel("Komponens unmount → kérés megszakítva");
    };
  }, []);

  // Keresés
const handleSearch = () => {
  const result = data.filter(item => {
    return (
      (!nev || (item.TeljesNev && item.TeljesNev.toLowerCase().includes(nev.toLowerCase()))) &&
      (!munka || (item.Munkakor && item.Munkakor.toLowerCase().includes(munka.toLowerCase()))) &&
      (!lakohely || (item.Lakohely && item.Lakohely.toLowerCase().includes(lakohely.toLowerCase()))) &&
      (!azonosito || item.id === Number(azonosito))
    );
  });
  setFilteredData(result);
};


  return (
    <div className="app">
      <h1>Kereső alkalmazás</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Név"
          value={nev}
          onChange={(e) => setNev(e.target.value)}
        />
        <input
          type="text"
          placeholder="Szakma"
          value={munka}
          onChange={(e) => setMunka(e.target.value)}
        />
        <input
          type="text"
          placeholder="Lakóhely"
          value={lakohely}
          onChange={(e) => setLakohely(e.target.value)}
        />
        <input type="number" placeholder="Azonosító" value={azonosito} onChange={(e) => setAzonosito(e.target.value)}/>
        <button onClick={handleSearch}>Keresés</button>
      </div>

      <div className="output-container">
        {loading && <p>Betöltés...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {filteredData.length > 0 ? (
          filteredData.map(item => (
            <div key={item.id} className="result-item">
              <strong>{item.TeljesNev}</strong> - {item.Munkakor} - {item.Lakohely} (ID: {item.id})
            </div>
          ))
        ) : (
          !loading && <p>Nincs találat</p>
        )}
      </div>
    </div>
  );
}

export default App;
