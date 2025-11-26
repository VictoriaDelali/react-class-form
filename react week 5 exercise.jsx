import React, { Component, useState } from "react";

// CLASS COMPONENT COUNTER
class ClassCounter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increaseCount = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <>
        <p>Count: {this.state.count}</p>
        <button
          onClick={this.increaseCount}
        >
          Increase
        </button>
      </>
    );
  }
}

// FUNCTIONAL COMPONENT 
const FunctionalCounter = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>Functional Component Counter</h2>
      <p>Count: {count}</p>
      <button
        onClick={() => setCount(count + 1)}
      >
        Increase
      </button>
    </>
  );
};

export default function App() {
  return (
    <div>
      <ClassCounter />
      <FunctionalCounter />
    </div>

  )
}
