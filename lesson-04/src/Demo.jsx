// demo
function Hello() {
  return <p>Привет из компонента!</p>;
}

export default function Demo() {
  return (
    <div>
      <Hello />
      <Hello />
    </div>
  );
}
