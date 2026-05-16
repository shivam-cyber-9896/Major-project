import { InboxFooter } from "./InboxFooter";
import { InboxHeader } from "./InboxHeader";
import { InboxMessages } from "./InboxMessages";
import { selectedInboxAtom, showAIChatAtom } from "../../jotai_atoms";
import { useAtom } from "jotai";
import { AIChat } from "../ai_assistant/AIChat";

const InboxContent = () => {
  const [selectedInbox] = useAtom(selectedInboxAtom);
  const [showAIChat, setShowAIChat] = useAtom(showAIChatAtom);

  if (showAIChat) {
    return (
      <div className="inbox-content">
        <AIChat onClose={() => setShowAIChat(false)} />
      </div>
    );
  }

  return (
    selectedInbox && (
      <div className="inbox-content">
        <InboxHeader />
        <InboxMessages />
        <InboxFooter />
      </div>
    )
  );
};

export default InboxContent;
