import { Play, Cpu, Send, Type, StickyNote, Code, Filter, Globe, ArrowDownAZ } from "lucide-react";
import { PipelineNode } from "./pipelineNode";
import { SubmitButton } from "../submitButton";

export const PipelineToolbar = () => {
  return (
    <div className="pipeline-toolbar">
      <div className="toolbar-container">
        <PipelineNode
          type="customInput"
          label="Input"
          icon={Play}
        />
        <PipelineNode
          type="llm"
          label="LLM"
          icon={Cpu}
        />
        <PipelineNode
          type="customOutput"
          label="Output"
          icon={Send}
        />
        <PipelineNode
          type="text"
          label="Text"
          icon={Type}
        />
        <PipelineNode
          type="note"
          label="Note"
          icon={StickyNote}
        />
        <PipelineNode
          type="code"
          label="Code"
          icon={Code}
        />
        <PipelineNode
          type="filter"
          label="Filter"
          icon={Filter}
        />
        <PipelineNode
          type="request"
          label="Request"
          icon={Globe}
        />
        <PipelineNode
          type="sort"
          label="Sort"
          icon={ArrowDownAZ}
        />
      </div>
      <SubmitButton />
    </div>
  );
};
