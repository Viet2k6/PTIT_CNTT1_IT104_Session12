function add(a: number, b: number): number {
  return a + b;
}

function minus(a: number, b: number): number {
  return a - b;
}

function multiply(a: number, b: number): number {
  return a * b;
}

function divide(a: number, b: number): number {
  return a / b;
}

function Calculation() {
  return (
    <div>
      <h3>Danh sách kết quả</h3>
      <ul>
        <li>{`10 + 10 = ${add(10, 10)}`}</li>
        <li>{`10 - 10 = ${minus(10, 10)}`}</li>
        <li>{`10 * 10 = ${multiply(10, 10)}`}</li>
        <li>{`10 / 10 = ${divide(10, 10)}`}</li>
      </ul>
    </div>
  );
}

export default Calculation;
