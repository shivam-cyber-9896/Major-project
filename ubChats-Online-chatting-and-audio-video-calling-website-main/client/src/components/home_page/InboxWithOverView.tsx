import {
  ConnectedInboxWithOverview,
  NonConnectedInboxWithOverviewType,
} from "../../types";
import { useAtom } from "jotai";
import { selectedInboxAtom, showAIChatAtom } from "../../jotai_atoms";
import { FaCircle } from "react-icons/fa";

interface InboxWithOverViewPropsType {
  inboxWithOverView?: ConnectedInboxWithOverview;
  user?: NonConnectedInboxWithOverviewType;
}

export function InboxWithOverView({
  inboxWithOverView,
  user,
}: InboxWithOverViewPropsType) {
  const [, setSelectedInbox] = useAtom(selectedInboxAtom);
  const [, setShowAIChat] = useAtom(showAIChatAtom);
  const handleClick = () => {
    setShowAIChat(false);
    if (inboxWithOverView) {
      setSelectedInbox(inboxWithOverView);
    }
    if (user) {
      setSelectedInbox(user);
    }
  };

  const displayName = inboxWithOverView
    ? inboxWithOverView.userDisplayName
    : user?.userDisplayName;

  const isOnline = inboxWithOverView && inboxWithOverView?.status;

  return (
    <div className="inbox-item" onClick={handleClick}>
      <div className={`inbox-item-avatar ${!isOnline ? "inbox-item-avatar-offline" : ""}`}>
        {displayName?.[0].toUpperCase()}
      </div>
      <div className="inbox-item-info">
        <div className="inbox-item-name">{displayName}</div>
        <div className="inbox-item-preview">
          <FaCircle color={isOnline ? "#22C55E" : "#EF4444"} size={8} />
          <span style={{ marginLeft: "4px" }}>
            {isOnline ? "Online" : "Offline"}
          </span>
        </div>
      </div>
    </div>
  );
}
