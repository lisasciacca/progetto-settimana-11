import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout'
import AlbumPage from './pages/AlbumPage'
import ArtistPage from './pages/ArtistPage'
import Favorites from './pages/Favorites'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import SearchResults from './pages/SearchResults'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="preferiti" element={<Favorites />} />
        <Route path="artista/:artistName" element={<ArtistPage />} />
        <Route path="album/:albumId" element={<AlbumPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
