import myImage from "./reactimg.jpg";
function App() {
  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold text-blue-500">
        Hello, Tailwind Works 
      </h1>
<img src={myImage} alt="My Image" />
    </div>
  );
}

export default App;