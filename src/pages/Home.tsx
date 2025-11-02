import WordCompletion from "../components/WordCompletion"

function Home() {
  return (
    <div className="h-screen p-3">
      <h1 className="text-3xl font-bold mb-7 text-center">Big O Notation Practice App</h1>

      <WordCompletion />
    </div>
  )
}

export default Home