import './App.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHandBackFist, faHand, faHandScissors, faComputer, faPerson } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';

function App() {

  // defining the state and the reducer function
  const [state, updateState] = useState({
    cpuWeapon : '',
    playerWeapon : '',
    cpuScore : 0,
    playerScore : 0,
    ready : true
  });

  if (state.playerScore === 10) {
    alert('Congrats, You won!');
    updateState({
      cpuWeapon : '',
      playerWeapon : '',
      cpuScore : 0,
      playerScore : 0,
      ready : true
    });
  } 
  if (state.cpuScore === 10) {
    alert('CPU wins, better luck next time');
    updateState({
      cpuWeapon : '',
      playerWeapon : '',
      cpuScore : 0,
      playerScore : 0,
      ready : true
    });
  }

  const weaponsToChoose = ['ROCK', 'PAPER', 'SCISSORS'];

  // choose weapon function
  const chooseWeapon = (e) => {
    // choose a random weapon for the computer
    const cpuWeapon = weaponsToChoose[Math.floor(Math.random() * weaponsToChoose.length)];
    const playerWeapon = e.target.id;

    // logic for who wins the point
    if (cpuWeapon === playerWeapon) {
      // if the same - it is a tie
      updateState({
        ...state,
        cpuWeapon : cpuWeapon,
        playerWeapon : playerWeapon,
        ready : false
      });
    } else if (cpuWeapon === 'ROCK') {
        // cpu chooses rock
        if (playerWeapon === 'SCISSORS') {
          // cpu wins the point
          updateState({
            ...state,
            cpuWeapon : cpuWeapon,
            playerWeapon : playerWeapon,
            cpuScore : state.cpuScore + 1,
            ready : false
          });
        } else {
          // player wins the point
          updateState({
            ...state,
            cpuWeapon : cpuWeapon,
            playerWeapon : playerWeapon,
            playerScore : state.playerScore + 1,
            ready : false
          });
        }
    } else if (cpuWeapon === 'SCISSORS') {
        // cpu chooses scissors
        if (playerWeapon === 'ROCK') {
          // player wins the point
          updateState({
            ...state,
            cpuWeapon : cpuWeapon,
            playerWeapon : playerWeapon,
            playerScore : state.playerScore + 1,
            ready : false
          });
        } else {
          // cpu wins the point
          updateState({
            ...state,
            cpuWeapon : cpuWeapon,
            playerWeapon : playerWeapon,
            cpuScore : state.cpuScore + 1,
            ready : false
          });
        }
    } else {
        // cpu chooses paper 
        if (playerWeapon === 'ROCK') {
          // cpu wins the point
          updateState({
            ...state,
            cpuWeapon : cpuWeapon,
            playerWeapon : playerWeapon,
            cpuScore : state.cpuScore + 1,
            ready : false
          });
        } else {
          // player wins the point
          updateState({
            ...state,
            cpuWeapon : cpuWeapon,
            playerWeapon : playerWeapon,
            playerScore : state.playerScore + 1,
            ready : false
          });
        }
    }
  }

  // restart game function
  const restartGame = () => {
    updateState({
      cpuWeapon : '',
      playerWeapon : '',
      cpuScore : 0,
      playerScore : 0,
      ready : true
    });
  }

  // refresh icons function
  const refreshIcons = () => {
    updateState({
      ...state,
      playerWeapon : '',
      cpuWeapon : '',
      ready : true
    });
  }

  return (
    <div className="App">
      <div className="iconContainer">
        
        {state.cpuWeapon === 'ROCK' ? <FontAwesomeIcon icon={faHandBackFist}/> :
        state.cpuWeapon === 'SCISSORS' ? <FontAwesomeIcon icon={faHandScissors}/> :
        state.cpuWeapon === 'PAPER' ? <FontAwesomeIcon icon={faHand}/> :
        <FontAwesomeIcon icon={faComputer} /> }

        {state.playerWeapon === 'ROCK' ? <FontAwesomeIcon icon={faHandBackFist}/> :
        state.playerWeapon === 'SCISSORS' ? <FontAwesomeIcon icon={faHandScissors}/> :
        state.playerWeapon === 'PAPER' ? <FontAwesomeIcon icon={faHand}/> :
        <FontAwesomeIcon icon={faPerson} /> }

      </div> 
      <div className="scoreContainer" >
        <p>{state.cpuScore}</p>
        <p>{state.playerScore}</p>
      </div>
      <div className="refreshContainer">
        {!state.ready && <p className="resultDisplay"><span className="refresh" onClick={refreshIcons}>Refresh</span></p>}
      </div>
      <div className="buttonsContainer" >
        <button id="ROCK" onClick={state.ready ? chooseWeapon : null} >ROCK</button>
        <button id="PAPER" onClick={state.ready ? chooseWeapon : null} >PAPER</button>
        <button id="SCISSORS" onClick={state.ready ? chooseWeapon : null} >SCISSORS</button>
        <button className="restartButton" onClick={restartGame} >RESTART</button>
      </div>
    </div>
  );
}

export default App;