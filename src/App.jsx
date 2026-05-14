const App = () => {
  let users = [
    {
      nome: "anna", cognome: "dop"
    },
    {
      nome: "mbene", cognome: "dieye"
    }]
  let nomi = users.map(user => user.nome)
  let cognome = users.map(user => user.cognome)
  console.log(nomi, cognome)
  return (
    <>
      <p className="bg-blue-400">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ullam, architecto.</p>
    </>
  )
}
export default App;