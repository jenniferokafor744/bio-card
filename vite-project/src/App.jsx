import { useState } from "react";
import "./App.css";

const API_URL= "http://127.0.0.1:8000/bio";

function App(){
  const [formData, setFormData] = useState({
    name:"", 
    role:"", 
    fun_fact:"",
  });

  const [bio, setBio] = useState(null);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const {name, value} = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]:value,
  }));
  }

  async function handleSubmit(event){
    event.preventDefault();

    setLoading(true);
    setError("");

    try{ // error handling 
      const response = await fetch(API_URL,{
        method:"POST",
        headers:{
          "Content-Type":"application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Unable to create your bio card.");
      }

      const data = await response.json();
      setBio(data);
      
    }catch (requestError){
      setError(
        requestError.message || "Something went wrong. Make sure the backend is running."
      );
    }finally{
      setLoading(false);
    }
  }

  function handleGoBack(){
    setBio(null);
    setError("");

    setFormData({name:"", role:"", fun_fact:"",});
  }

  return(
    <main className="app">
      <div className="container">
        {!bio ?(
          <section className="form-card">
            <div className="heading">
              <h1>Create your bio card</h1>
              <p>
                Enter a few details and generate a personalised profile card
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>

                <input 
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
                 />
              </div>

              <div className="form-group">
                <label htmlFor="role">Role</label>

                <input 
                id="role"
                name="role"
                type="text"
                placeholder="Developer, designer, student..."
                value={formData.role}
                onChange={handleChange}
                required
                 />
              </div>

              <div className="form-group">
                <label htmlFor="fun_fact">Fun fact</label>

                <textarea
                id="fun_fact"
                name="fun_fact"
                placeholder="Tell us something intresting about yourself"
                value={formData.fun_fact}
                onChange={handleChange}
                rows="4"
                required
                />

              </div>

              {error && <p className="error-message">{error}</p>}

              <button
              className="primary-button"
              type="submit"
              disabled={isLoading}
              >
                {isLoading ? "Creating card...":"Create Bio Card"}  
              </button>
            </form>
          </section>
        ):(

          <section 
          className="bio-card"
          style={{borderColor:
            bio.card_color,
            backgroundColor:
            bio.card_color,   

          }}>
          <div className="card-accent" style={{backgroundColor:bio.card_color}}></div>
          <div className="avatar">
            {bio.name.charAt(0).toUpperCase()}
          </div>
          <p className="greeting">{bio.greeting}</p>

            <h1>{bio.name}</h1>

            <span 
            className="role" 
            style={{
              color:bio.card_color,
              }}
              >
                {bio.role}
              </span>

              <div className="fact-box">
                <span>Fun fact</span>
                <p>{bio.fun_fact}</p>
              </div>

              <button 
              className="secondary-button"
              type="button"
              onClick={handleGoBack}
              >
                Go Back
              </button>
              </section>
        )}
      </div>
    </main>
  );
    
  


}

export default App;