import { useState } from "react";
import { Button, Container } from "react-bootstrap";

export default function GuessTheAnimal() {
  const [guessAnimal, setGuessAnimal] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const animals = [
    "I live in the ocean.",
    "I have 8 arms.",
    "I can change my color to hide from predators.",
  ];

  return (
    <Container
      style={{
        minHeight: "100vh",
        marginTop: "20px",
      }}
    >
      <h2 style={{ fontWeight: "bold", margin: "20px" }}>
        Guess the Mystery Animal
      </h2>
      <p style={{ marginLeft: "20px" }}>
        Click the button to reveal a clue about the mystery animal.
      </p>
      <Button
        style={{ marginLeft: "20px" }}
        onClick={() => setGuessAnimal((prev) => Math.min(prev + 1, 3))}
      >
        Get Clue
      </Button>
      <ul className="mt-3">
        {animals.slice(0, guessAnimal).map((prev, index) => (
          <li style={{ marginBottom: "4px", padding: "8px" }} key={index}>
            {prev}
          </li>
        ))}
      </ul>
      {guessAnimal === 3 && !showAnswer && (
        <Button
          style={{ marginLeft: "20px" }}
          className="btn btn-success"
          onClick={() => setShowAnswer(true)}
        >
          Reveal Answer
        </Button>
      )}
      {showAnswer && <h3 style={{ marginLeft: "20px" }}>Octopus</h3>}
    </Container>
  );
}
