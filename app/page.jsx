// File path: /app/page.jsx
import Header from "../components/Header";
import Overview from "../components/Overview";
import Highlights from "../components/Highlights"; // Import the new component

export default function Home() {
  return (
    <main>
      <Header />
      <Overview />
      <Highlights /> 
      
      {/* Placeholders for the next sections */}
      <div className="container mt-5">
        <section id="coe" style={{ height: "100vh" }}><h2>COE Section</h2></section>
      </div>
    </main>
  );
}