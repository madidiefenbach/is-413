import './App.css'

const bandNames = [
  { name: "Dire Straits", members: "Mark, David, John", formed: 1977 },
  { name: "R.E.M.", members: "Michael, Peter", formed: 1980 },
  { name: "Collective Soul", members: "Ed Roland", formed: 1992 }
];

function BandList() {
  return (
    <>
      {bandNames.map((singleBand) => (
        <Band key={singleBand.name} {...singleBand} />
      ))}
    </>
  );
}

function Welcome() {
  return <h1>Criminally Underated Bands</h1>
}

function Band({ name, members, formed }: { name: string, members: string, formed: number }) {
  return (
    <>
      <img />
      <h2>{name}</h2>
      <h3>Original Members: {members}</h3>
      <h3>Formed: {formed}</h3>
    </>
  );
}

function App() {
  return (
    <>
      <Welcome />
      <BandList />
    </>
  )
}

export default App