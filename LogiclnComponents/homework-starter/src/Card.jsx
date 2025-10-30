import { useRef, useEffect } from "react";
import "./Card.css";

export const Card = ({
  id,
  title,
  onTitleChange,
  done,
  onToggle,
  onDelete,
  autoFocusId,
}) => {
  const inputRef = useRef();

  const isFocus = useRef(false);

  useEffect(() => {
    if (id === autoFocusId && inputRef.current) {
      inputRef.current.focus();
      isFocus.current = true;
    }
  }, [autoFocusId]);

  const handleTitleChange = (event) => {
    onTitleChange(id, event.target.value);
  };

  const handleCheckboxChange = () => {
    onToggle(id);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onToggle(id);
  };

  const handleTitleBlur = () => {
    if (title === "" && isFocus.current) {
      onDelete(id);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <input
        className="card__done"
        type="checkbox"
        checked={done}
        onChange={handleCheckboxChange}
        tabIndex={-1}
      />

      <input
        className="card__title"
        ref={inputRef}
        type="text"
        value={title}
        onChange={handleTitleChange}
        onBlur={handleTitleBlur}
      />
    </form>
  );
};
