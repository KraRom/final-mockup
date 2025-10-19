import { createPages } from "./pages";
import "./swiper";
import "../assets/scss/style.scss";

const root = document.getElementById("root");
const pages = createPages();
root.appendChild(pages);
