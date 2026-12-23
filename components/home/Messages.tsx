const MESSAGES: { from: string; time: string; text: string; fix: string }[] = [
  {
    from: "Student",
    time: "4:02 pm",
    text: "Sir the Zoom link isn't working, can you send it again?",
    fix: "Classes are created in Zoom for you. Students join with one button, on one device, so links can't be passed around.",
  },
  {
    from: "Parent",
    time: "9:15 am",
    text: "October fees paid, sending the receipt screenshot now.",
    fix: "Parents pay online or upload the receipt in the app. You approve it in one click.",
  },
  {
    from: "Student",
    time: "11:48 pm",
    text: "Can someone share yesterday's recording please?",
    fix: "Every recording goes into the right chapter folder, next to the notes and past papers.",
  },
  {
    from: "Parent",
    time: "6:30 pm",
    text: "Was Omar in class on Monday? He says he joined.",
    fix: "Attendance comes straight from Zoom, and parents can see it themselves.",
  },
  {
    from: "Teacher",
    time: "7:10 am",
    text: "Who still hasn't done the chapter 4 test?",
    fix: "Tests mark themselves, and you see who hasn't taken one in a single list.",
  },
];

function Tick() {
  return (
    <svg className="pen-tick" viewBox="0 0 40 32" aria-hidden="true">
      <path d="M3 17 C 8 21, 11 25, 14 29 C 20 18, 28 9, 37 3" pathLength={1} />
    </svg>
  );
}

/** The messages an academy owner answers every day, each marked off with what the LMS does instead. */
export function Messages() {
  return (
    <ul className="msg-list">
      {MESSAGES.map((m) => (
        <li key={m.text} className="msg-row">
          <div className="msg-bubble">
            <p className="msg-meta">
              {m.from}, {m.time}
            </p>
            <p className="msg-text">
              <s className="msg-struck">{m.text}</s>
            </p>
          </div>
          <p className="msg-fix">
            <Tick />
            <span>{m.fix}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
