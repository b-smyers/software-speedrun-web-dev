import me from '/me.jpg'
import './App.css'

function App() {

    const onDownload = () => {
    const link = document.createElement('a');
    link.download = `resume.pdf`;
    link.href = 'resume.pdf';
    link.click();
  };
  return (
    <>
          <img src={me} className="logo" alt="Vite logo" />
      <h1 className='animate-bounce'>I am brendan smyers I am the president of software development club and you really should join and I also like climbing but dont really have the time this semester, I also say yes way too often and end up filling my schedule up to the brim with things to do</h1>

      <a href='https://github.com/b-smyers/'>github</a>
      <a href='https://www.linkedin.com/in/b-smyers/'>linkedin</a>
      <a href='mailto:bs602422@ohio.edu'>email</a>

      <button onClick={onDownload}>Download my resume</button>
    </>
  )
}

export default App
