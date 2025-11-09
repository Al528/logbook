import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";

export default function NavBar() {
  const navigate = useNavigate();

  return (
    <header className="flex justify-between items-center border-b-4 border-black pb-2 mb-4 font-mono uppercase tracking-tight">
      <h1
        className="text-2xl cursor-pointer"
        onClick={() => navigate("/notes")}
      >
        LOGBOOK.EXE
      </h1>
      <div className="space-x-2">
        <Button
          onClick={() => navigate("/system")}
          className="border-2 border-black px-3 py-1 hover:bg-black hover:text-white transition rounded-none"
        >
          Sistem
        </Button>
        <Button
          onClick={() => navigate("/graveyard")}
          className="border-2 border-black px-3 py-1 hover:bg-black hover:text-white transition rounded-none"
        >
          Kuburan
        </Button>
      </div>
    </header>
  );
}
