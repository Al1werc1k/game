import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ReactDOM from "react-dom/client";
import reportWebVitals from "./reportWebVitals";
import "./style/index.css";
import aos from "aos";
import "aos/dist/aos.css";
import Home from "./quiz";
import TicTacToe from "./tic-tac-toe";
import QuizApp from "./quiz";
import Memoryapp from "./mem"


aos.init();
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
	<React.StrictMode>
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Home />} />
			    <Route path="/t"element={< TicTacToe />} />
				 <Route path="/q"element={< QuizApp />} />
				  <Route path="/m"element={< Memoryapp />} />
			</Routes>
		</BrowserRouter>
	</React.StrictMode>
);

reportWebVitals();
