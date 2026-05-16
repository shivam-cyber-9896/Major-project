import { useAtom } from "jotai";
import { selectedInboxAtom } from "../../jotai_atoms";
import { FaCircle } from "react-icons/fa";
import { useQuery } from "react-query";
import { useAuthUser } from "@react-query-firebase/auth";
import { getInboxListWithOverView } from "../../controllers/query_controllers/inboxController";
import auth from "../../firebase/firebaseConfig";
import { toast } from "react-toastify";

import { BiPhoneCall } from "react-icons/bi";
import { AiOutlineVideoCamera } from "react-icons/ai";
import { ConnectedInboxWithOverview } from "../../types";

let status: string | boolean;

export function InboxHeader() {
  const [selectedInbox] = useAtom(selectedInboxAtom);
  const { data: user } = useAuthUser(["user"], auth!);
  const { data: inboxListWithOverView } = useQuery({
    queryKey: ["api", "inbox_list_with_overview", user?.email],
    queryFn: getInboxListWithOverView,
    enabled: !!user,
  });

  if (selectedInbox && inboxListWithOverView) {
    status = inboxListWithOverView.find(
      (inboxWithOverview: ConnectedInboxWithOverview) =>
        inboxWithOverview.userEmail === selectedInbox?.userEmail
    )?.status;
  }

  const handleAudioCall = () => {
    toast.info("Feature coming soon!");
  };

  const handleVideoCall = () => {
    toast.info("Feature coming soon!");
  };

  const getStatusDotClass = () => {
    if (status && status === "typing") return "inbox-header-status-dot inbox-header-status-typing";
    if (status) return "inbox-header-status-dot inbox-header-status-online";
    return "inbox-header-status-dot inbox-header-status-offline";
  };

  const getStatusText = () => {
    if (status && status === "typing") return "Typing...";
    if (status) return "Online";
    return "Offline";
  };

  return (
    <div className="inbox-header">
      <div className="inbox-header-avatar">
        {selectedInbox && selectedInbox.userDisplayName[0].toUpperCase()}
      </div>
      <div className="inbox-header-info">
        <div className="inbox-header-name">
          {selectedInbox && selectedInbox.userDisplayName}
        </div>
        <div className="inbox-header-status">
          <FaCircle className={getStatusDotClass()} size={8} />
          <span>{getStatusText()}</span>
        </div>
      </div>
      <div className="inbox-header-actions">
        <button className="inbox-header-btn inbox-header-btn-call" onClick={handleAudioCall}>
          <BiPhoneCall size={25} />
        </button>
        <button className="inbox-header-btn inbox-header-btn-video" onClick={handleVideoCall}>
          <AiOutlineVideoCamera size={25} />
        </button>
      </div>
    </div>
  );
}
