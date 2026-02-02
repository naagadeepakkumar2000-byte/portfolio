import './App.css';
import Myskill from './components/Myskill';

function App() {
  let data = [
    { name: "HTML", value: 95 },
    { name: "CSS", value: 98 },
    { name: "JavaScript", value: 80 },
    { name: "React", value: 50 },
    { name: "Mui", value: 99 },
    { name: "Angular", value: 100 },
    { name: "Node", value: 89 },
    { name: "Express", value: 93 },
    { name: "MongoDB", value: 93 },
    { name: "Java", value: 93 },
  ];

  return (
    <>
      <h1 className="skills-title">My Skills</h1>

      <div className='inner'>
        {data.map((item, ind) => (
          <Myskill key={ind} Name={item.name} Percent={item.value} />
        ))}
      </div>
    </>
  );
}

export default App;
