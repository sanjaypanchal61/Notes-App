const KEYWORDS = {
    HIGH: ["important", "urgent", "deadline", "asap"],
    STUDY: ["exam", "notes", "homework", "study"],
    WORK: ["project", "meeting", "task", "office"],
    PERSONAL: ["gym", "travel", "family", "party"]
  };
  
  const getStyle = (word) => {
    const w = word.toLowerCase();
  
    if (KEYWORDS.HIGH.includes(w)) return "text-red-600 font-bold";
    if (KEYWORDS.STUDY.includes(w)) return "text-blue-600 font-semibold";
    if (KEYWORDS.WORK.includes(w)) return "text-green-600 font-semibold";
    if (KEYWORDS.PERSONAL.includes(w)) return "text-purple-600 font-semibold";
  
    return "";
  };
  
  const SmartText = ({ text }) => {
    if (!text) return null;
  
    return (
      <p className="mt-2">
        {text.split(" ").map((w, i) => (
          <span key={i} className={getStyle(w)}>
            {w + " "}
          </span>
        ))}
      </p>
    );
  };
  
  export default SmartText;