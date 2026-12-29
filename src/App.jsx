
import PlayersList from "./components/PlayersList";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <header className="text-center mb-5">
        <h1 className="display-4 fw-bold">
          ⚽ FIFA PLAYER CARDS
        </h1>

        <p className="text-light">
          Explore some of the world's finest football players
        </p>
      </header>

      <PlayersList />

      <footer className="text-center mt-5">
        <p>Built with React, Vite and Bootstrap</p>
      </footer>
    </div>
  );
}

export default App;

