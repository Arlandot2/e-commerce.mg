export default function SearchBar() {
  return (
    <form className="search-bar" role="search">
      <label className="sr-only" htmlFor="site-search">
        Rechercher un produit
      </label>
      <input
        id="site-search"
        name="search"
        type="search"
        placeholder="Rechercher un produit, une marque, une categorie..."
      />
      <button type="submit">Rechercher</button>
    </form>
  )
}
