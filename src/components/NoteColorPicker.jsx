const colors = ["#fef08a", "#93c5fd", "#86efac", "#fca5a5"];

const NoteColorPicker = ({ selectedColor, setSelectedColor }) => {
  return (
    <div className="flex gap-2 mt-2">
      {colors.map((color) => (
        <div
          key={color}
          onClick={() => setSelectedColor(color)}
          style={{ backgroundColor: color }}
          className={`w-6 h-6 rounded-full cursor-pointer border ${
            selectedColor === color ? "border-black" : "border-gray-300"
          }`}
        />
      ))}
    </div>
  );
};

export default NoteColorPicker;