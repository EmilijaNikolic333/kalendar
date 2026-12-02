import { formatDate } from "../utils/dates.js";

// Jedna stavka u listi ("Sledeće" i dijalog za dan)
export default function EventItem({ ev, showDate, onToggle, onDelete }) {
  let time = ev.time;
  if (ev.type === "lecture") time = `${ev.time}–${ev.end} · ${ev.room}`;
  if (ev.type === "fon") time = ev.range ?? "ceo dan";
  // višednevna aktivnost u listi "Sledeće" već ima raspon datuma
  const date = showDate && !(ev.type === "fon" && ev.range) ? formatDate(ev.date) + " · " : "";
  const when = date + time;
  const cls = ev.type === "task" ? "task" + (ev.done ? " done" : "") : ev.type;

  return (
    <li className={"item " + cls}>
      <div className="when">{when}</div>
      <div className="what">
        {ev.type === "lecture" && ev.cancelled ? (
          <>
            <s>{ev.text}</s> (otkazano)
          </>
        ) : (
          ev.text
        )}
      </div>
      {ev.type === "task" && onToggle && (
        <div className="actions">
          <button onClick={() => onToggle(ev.id)}>{ev.done ? "Vrati" : "Završeno"}</button>
          <button onClick={() => onDelete(ev.id)}>Obriši</button>
        </div>
      )}
    </li>
  );
}
