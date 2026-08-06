import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Chinese from "@/pages/Chinese";
import Math from "@/pages/Math";
import English from "@/pages/English";
import Exercise from "@/pages/Exercise";
import Games from "@/pages/Games";
import PinyinMatch from "@/pages/PinyinMatch";
import CatchGoose from "@/pages/CatchGoose";
import Rewards from "@/pages/Rewards";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/chinese" element={<Chinese />} />
          <Route path="/math" element={<Math />} />
          <Route path="/english" element={<English />} />
          <Route path="/exercise" element={<Exercise />} />
          <Route path="/games" element={<Games />} />
          <Route path="/games/pinyin-match" element={<PinyinMatch />} />
          <Route path="/games/catch-goose" element={<CatchGoose />} />
          <Route path="/rewards" element={<Rewards />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
