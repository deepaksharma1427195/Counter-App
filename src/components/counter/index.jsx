import { Component } from "react";
import "./index.css";

class Counter extends Component {
  state = {
    counter: 0,
    bgColor: "#1c1c1c" // default dark background
  };

  handleInc = () => {
    this.setState(prevState => ({ counter: prevState.counter + 1 }));
  };

  handleDec = () => {
    this.setState(prevState => ({
      counter: prevState.counter > 0 ? prevState.counter - 1 : 0
    }));
  };

  handleRes = () => {
    this.setState({ counter: 0 });
  };

  changebgColor = (color) => {
    this.setState({ bgColor: color });
  };

  getCardColor = (bgColor) => {
    switch (bgColor) {
      case "#ff4d4d": return "#fff0f0"; // red card
      case "#28a745": return "#e6ffe6"; // green card
      case "#007bff": return "#e6f0ff"; // blue card
      case "#1c1c1c": return "#2a2a2a"; // dark card for black background
      default: return "white";
    }
  };

  getThemeStyles = (bgColor) => {
    switch (bgColor) {
      case "#ff4d4d":
        return { textColor: "#990000" };
      case "#28a745":
        return { textColor: "#1e4620" };
      case "#007bff":
        return { textColor: "#003366" };
      case "#1c1c1c":
        return { textColor: "#ffffff" };
      default:
        return { textColor: "#000000" };
    }
  };

  render() {
    const { bgColor, counter } = this.state;
    const { textColor } = this.getThemeStyles(bgColor);

    return (
      <div className="background" style={{ backgroundColor: bgColor }}>
        <div className="card" style={{ backgroundColor: this.getCardColor(bgColor) }}>
          <h1 className="heading" style={{ color: textColor }}>Counter</h1>
          <p className="counter" style={{ color: textColor }}>{counter}</p>

          <div className="row-btn">
            <button className="btn btn-dark" onClick={this.handleInc}>+</button>
            <button className="btn btn-dark" onClick={this.handleRes}>Reset</button>
            <button className="btn btn-dark" onClick={this.handleDec}>-</button>
          </div>

          <hr style={{ width: "80%", margin: "15px 0" }} />

          <div className="row-btn">
            <button className="btn btn-red" onClick={() => this.changebgColor("#ff4d4d")}>Red</button>
            <button className="btn btn-green" onClick={() => this.changebgColor("#28a745")}>Green</button>
            <button className="btn btn-blue" onClick={() => this.changebgColor("#007bff")}>Blue</button>
          </div>
        </div>
      </div>
    );
  }
}

export default Counter;
