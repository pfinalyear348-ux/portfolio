import { useState } from "react";

// Keep only letters and numbers, in capitals.
const clean = (text) => text.toUpperCase().replace(/[^A-Z0-9]/g, "");

// Columnar transposition: write the message in rows under the key,
// then read the columns in the alphabetical order of the key's letters.
export function encrypt(message, key) {
  const letters = [...clean(message)];
  const keyLetters = [...clean(key)];
  const columns = keyLetters.map((letter, i) => ({
    letter,
    cells: letters.filter((_, position) => position % keyLetters.length === i),
  }));
  const readingOrder = columns
    .map((_, i) => i)
    .sort((a, b) => columns[a].letter.localeCompare(columns[b].letter) || a - b);
  readingOrder.forEach((column, i) => (columns[column].order = i + 1));
  return { columns, result: readingOrder.map((i) => columns[i].cells.join("")).join(" ") };
}

export default function Cipher() {
  // useState gives the component a memory. When it changes, React redraws.
  const [message, setMessage] = useState("Meet me in Alor Setar");
  const [key, setKey] = useState("CIPHER");
  const { columns, result } = encrypt(message, key);

  return (
    <section className="bg-neutral-950 text-white rounded-lg p-6 md:p-10" aria-label="Try a transposition cipher">
      <div className="grid sm:grid-cols-[2fr_1fr] gap-4 mb-8">
        <label className="grid gap-2 text-sm">
          Message
          <input className="bg-transparent border border-white/40 rounded px-4 py-3 text-base w-full" value={message} maxLength={30} onChange={(e) => setMessage(e.target.value)} />
        </label>
        <label className="grid gap-2 text-sm">
          Key
          <input className="bg-transparent border border-white/40 rounded px-4 py-3 text-base w-full" value={key} maxLength={8} onChange={(e) => setKey(e.target.value)} />
        </label>
      </div>

      <div className="flex gap-1.5 max-w-xl" aria-hidden="true">
        {columns.map((column, i) => (
          <div className="flex-1 grid gap-1.5 content-start text-center" key={i}>
            <b className="text-lime-400 text-xl">{column.letter}</b>
            <small className="text-white/70">{column.order}</small>
            {column.cells.map((cell, j) => <span className="bg-white text-black rounded-sm py-2" key={j}>{cell}</span>)}
          </div>
        ))}
      </div>

      <p className="mt-8 text-xl md:text-2xl font-bold text-lime-400 break-words">{result || "Type a message and a key"}</p>
      <p className="mt-3 text-white/70">Change the message or key, then read the columns in number order.</p>
    </section>
  );
}
