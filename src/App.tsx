import { Routes, Route } from "react-router-dom";
import {
  BootScreen,
  NotesPage,
  NoteView,
  Graveyard,
  SystemPage,
} from "./root/pages";
import RootLayout from "./root/RootLayout";
const App = () => {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<BootScreen />} />
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/note/:id" element={<NoteView />} />
        <Route path="/graveyard" element={<Graveyard />} />
        <Route path="/system" element={<SystemPage />} />
      </Route>
    </Routes>
  );
};

export default App;
