function CounterButton(props) {
  return (
    <button onClick={props.increase}>
      Increase Count
    </button>
  );
}

export default CounterButton;