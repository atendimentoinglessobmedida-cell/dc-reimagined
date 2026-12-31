import {createRoot} from "react-dom/client";
import Bible from "./Bible";

createRoot(document.getElementById("root")!).render(<Bible/>);
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register(import.meta.env.BASE_URL+"sw.js").catch(console.error);
}
