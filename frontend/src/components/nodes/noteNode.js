import { useState } from "react";
import { StickyNote } from "lucide-react";

import { BaseNode } from "./BaseNode";
import { Textarea } from "../../ui/Textarea";

/**
 * NoteNode — a free-text annotation node with no handles.
 */
export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || "");

  return (
    <BaseNode
      id={id}
      title="Note"
      description="Adds a sticky note for documentation."
      icon={StickyNote}
      handles={[]}
    >
      <Textarea
        label="Note:"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={4}
        placeholder="Add a note..."
      />
    </BaseNode>
  );
};
