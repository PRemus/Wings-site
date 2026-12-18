import Localized from "@/components/i18n/Localized";
import {
  ArrowRight,
  Check,
  FileSpreadsheet,
  Files,
  MessageSquare,
  NotebookPen,
} from "lucide-react";
import RevealSection from "@/components/marketing/RevealSection";
export default function ProblemSolution() {
  return (
    <Localized>
      <RevealSection className="workflow-band">
        <div className="marketing-container workflow-inner">
          <div className="reveal">
            <p className="section-eyebrow">ONE APP. YOUR ENTIRE WORKFLOW.</p>
            <h2>
              Great coaching.
              <br />
              Without the juggling.
            </h2>
          </div>
          <div className="workflow-comparison reveal">
            <div className="scattered-tools">
              {[
                {
                  icon: FileSpreadsheet,
                  name: "Spreadsheets",
                },
                {
                  icon: Files,
                  name: "PDF plans",
                },
                {
                  icon: NotebookPen,
                  name: "Notes",
                },
                {
                  icon: MessageSquare,
                  name: "Messages",
                },
              ].map(({ icon: Icon, name }) => (
                <span key={name}>
                  <Icon size={18} aria-hidden="true" />
                  {name}
                </span>
              ))}
            </div>
            <ArrowRight
              className="workflow-arrow"
              size={22}
              aria-hidden="true"
            />
            <div className="unified-workflow">
              <Check size={21} aria-hidden="true" />
              <span>
                One connected
                <br />
                <strong>Wings workspace.</strong>
              </span>
            </div>
          </div>
        </div>
      </RevealSection>
    </Localized>
  );
}
