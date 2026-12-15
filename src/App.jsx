import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import UserInput from "./components/UserInput.jsx";
import SelectedNote from "./components/SelectedNote.jsx";
import { useState } from "react";

function App() {
  const [projects, setProjects] = useState({
    projectId: undefined,
    notes: [],
  });
  function handleStartAddingNote() {
    setProjects((previousData) => {
      return {
        ...previousData,
        projectId: null,
      };
    });
  }
  function handleCancel() {
    setProjects((previousData) => {
      return {
        ...previousData,
        projectId: undefined,
      };
    });
  }
  function handleSave(newNote) {
    const newId = Math.random();
    setProjects((previousData) => {
      return {
        ...previousData,
        projectId: undefined,
        notes: [
          ...previousData.notes,
          { ...newNote, noteId: newId, isFavourite: false },
        ],
      };
    });
  }
  function handleSelectedNote(id) {
    setProjects((previousData) => {
      return {
        ...previousData,
        projectId: id,
      };
    });
  }
  function handleDelete(id) {
    setProjects((previousData) => {
      return {
        ...previousData,
        notes: previousData.notes.filter((note) => note.noteId !== id),
        projectId: undefined,
      };
    });
  }
  let selectedNote = projects.notes.find(
    (note) => projects.projectId === note.noteId
  );
  function handleFavourite(id) {
    setProjects((previousData) => {
      return {
        ...previousData,
        notes: previousData.notes.map((note) => {
          if (note.noteId === id) {
            return { ...note, isFavourite: !note.isFavourite };
          } else {
            return note;
          }
        }),
      };
    });
  }
  let content = (
    <SelectedNote
      onDelete={handleDelete}
      onCancel={handleCancel}
      note={selectedNote}
      onFavourite={handleFavourite}
    />
  );
  if (projects.projectId === undefined) {
    content = (
      <Header
        onSelect={handleSelectedNote}
        notes={projects.notes}
        onStartAdding={handleStartAddingNote}
      />
    );
  } else if (projects.projectId === null) {
    content = <UserInput onCancel={handleCancel} onSave={handleSave} />;
  }
  return (
    <main className="flex w-full h-screen">
      <Sidebar
        onSelectNote={handleSelectedNote}
        notes={projects.notes}
        onStartAdding={handleStartAddingNote}
      />
      {content}
    </main>
  );
}

export default App;
