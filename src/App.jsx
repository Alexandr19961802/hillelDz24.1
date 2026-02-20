import { useMemo, useState } from "react"

import Header from "./components/Header"
import Footer from "./components/Footer"
import SearchBar from "./components/SearchBar"
import ResultsInfo from "./components/ResultsInfo"
import ResultsGrid from "./components/ResultsGrid"
import DetailsPanel from "./components/DetailsPanel"
import PaginationMock from "./components/PaginationMock"

export default function App() {
  const people = useMemo(
    () => [
      { id: 1, name: "Александр", gender: "мужской", birthYear: "1996", height: 182 },
      { id: 2, name: "Геннадий", gender: "мужской", birthYear: "1973", height: 170 },
      { id: 3, name: "Алена", gender: "женский", birthYear: "1983", height: 160 },
      { id: 4, name: "Владислав", gender: "мужской", birthYear: "2000", height: 1993 }
    ],
    []
  );

  const [query, setQuery] = useState("")
  const [selectedId, setSelectedId] = useState(1)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return people
    return people.filter((p) => p.name.toLowerCase().includes(q))
  }, [people, query])

  const selected = useMemo(
    () => people.find((p) => p.id === selectedId) ?? people[0],
    [people, selectedId]
  );

  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      <Header />

      <main className="container py-4 flex-grow-1">
        <div className="row g-3">
          <div className="col-12 col-lg-8">
            <SearchBar query={query} onChange={setQuery} />
            <ResultsInfo total={people.length} shown={filtered.length} />
            <ResultsGrid
              items={filtered}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
            <PaginationMock />
          </div>

          <div className="col-12 col-lg-4">
            <DetailsPanel person={selected} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
