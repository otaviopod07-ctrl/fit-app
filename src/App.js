import React, { useState, useEffect } from "react";

const WORKOUT_A = {
  name: "Treino A",
  exercises: [
    { name: "Flexão", reps: 12 },
    { name: "Agachamento", reps: 15 },
    { name: "Abdominal", reps: 20 }
  ]
};

export default function App() {
  const [workout, setWorkout] = useState(null);
  const [history, setHistory] = useState([]);
  const [screen, setScreen] = useState("home");

  useEffect(() => {
    const saved = localStorage.getItem("history");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("history", JSON.stringify(history));
  }, [history]);

  function startWorkout() {
    setWorkout({
      ...WORKOUT_A,
      current: 0
    });
    setScreen("workout");
  }

  function nextExercise() {
    if (workout.current < workout.exercises.length - 1) {
      setWorkout({
        ...workout,
        current: workout.current + 1
      });
    } else {
      finishWorkout();
    }
  }

  function finishWorkout() {
    const newHistory = [
      ...history,
      { date: new Date().toLocaleDateString() }
    ];
    setHistory(newHistory);
    setWorkout(null);
    setScreen("home");
    alert("Treino concluído!");
  }

  if (screen === "home") {
    return (
      <div style={{ padding: 20 }}>
        <h1>FitPro Apex</h1>

        <button onClick={startWorkout}>
          Iniciar Treino
        </button>

        <h2>Histórico</h2>
        {history.map((h, i) => (
          <div key={i}>{h.date}</div>
        ))}
      </div>
    );
  }

  if (screen === "workout") {
    const current = workout.exercises[workout.current];

    return (
      <div style={{ padding: 20 }}>
        <h1>{workout.name}</h1>

        <h2>{current.name}</h2>
        <p>{current.reps} repetições</p>

        <button onClick={nextExercise}>
          Próximo
        </button>
      </div>
    );
  }
}po