import './ColorBox.css';

type ColorBoxProps = {
  color: string;
};

function ColorBox({ color }: ColorBoxProps) {
  return (
    <div className="box" style={{ backgroundColor: color }}>
      <span>Box</span>
    </div>
  );
}

export default ColorBox;
