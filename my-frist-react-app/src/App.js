 
import logo from './logo.svg';
import './App.css';
import React from 'react';
// import Item from './Myitem';

class StarWars extends React.Component{

  constructor(){  
    super();
      this.state={
        loadedCharacter:false,
        Title:null,
        Country:null,
        Diractor:null,
        Poster:null,
        Ratings:[],


      }

  }

  getNewCharacter(){
  const url="https://www.omdbapi.com/?i=tt3896198&apikey=5b9d19f4";
  fetch(url)
    .then(response => response.json())
    .then(data => {
      this.setState({
        Title: data.Title,
        Country: data.Country,
        Director: data.Director,
        Poster: data.Poster,
        Ratings: data.Ratings,
        loadedCharacter: true
      });
      console.log(data);
    });
}

render() {
  return (
    <div>
      {this.state.loadedCharacter && (
        <div>
          <h1>{this.state.Title}</h1>
          <p>{this.state.Country}</p>
          <p>{this.state.Director}</p>
          <ul>
            {this.state.Ratings.map((rating, index) => (
              <li key={index}>{rating.Source}: {rating.Value}</li>
            ))}
          </ul>
          <img src={this.state.Poster} alt={this.state.Title} />
        </div>
      )}
      <button 
        type='button' 
        onClick={() => this.getNewCharacter()} 
        className="btn">
        Randomize Character
      </button>
    </div>
  );
}

  // getNewCharacter(){
    
  //   const url="http://www.omdbapi.com/?i=tt3896198&apikey=5b9d19f4"
  //   fetch(url)
  //   .then(response=>response.json())
  //   .then(data=>{
  //     this.setState({
  //       Title:data.Title,
  //       Country:data.Country,
  //       Diractor:data.Diractor,
  //       Poster:data.Poster,
  //       Ratings:data.Ratings,
  //       loadedCharacter:true,
  //   })
  //     console.log(data);
  //   })
  // }
// render (){
//   return(
//     <div>
//         {
//           this.state.loadedCharacter &&
//            <div>
//             <h1>{this.state.Title}</h1>
//             <p>{this.state.Country}</p>
//             <p>{this.state.Diractor} </p>
//             <ul>
//              <li>{this.state.Ratings[0]}</li>
//              <li>{this.state.Ratings[1]}</li>
//              <li>{this.state.Ratings[2]}</li>
//             </ul>
//             <img src={this.state.Poster} width="100px" alt='movie poster'></img>
//            </div>

//         }
//     <button 
//         type='button' 
//         onClick={()=>this.getNewCharacter()} 
//         className="btn">
//         Randomize Charaacter
//     </button>
  
//      </div>
//   )
// }

}

function App() {
  return (
    <div className="App">
      <header className="App-header">

        <StarWars />
        
 
      </header>
    </div>
  );
}

export default App;
