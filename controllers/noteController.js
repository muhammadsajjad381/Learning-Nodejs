const notes = ["Learn MVC", "Practice Express"];

exports.getNoteForm = (req, res) => {
  res.send(`
        <form action="/add-note" method="POST">
      <input type="text" name="note" placeholder="Enter a note" required />
      <button type="submit">Save Note</button>
    </form>
    `);
};

exports.postAddNote = (req, res) => {
  const newNote = req.body.note;
  notes.push(newNote);
  res.redirect("/notes");
};

exports.getAllNotes = (req, res) => {
  res.json({ notes });
};
