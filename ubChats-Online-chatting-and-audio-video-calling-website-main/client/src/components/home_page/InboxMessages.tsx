import { useRef, useLayoutEffect } from "react";
import { useQuery } from "react-query";
import { useAtom } from "jotai";
import { getMessages } from "../../controllers/query_controllers/inboxController";
import { selectedInboxAtom } from "../../jotai_atoms";
import { MessageType } from "../../types";
import { useAuthUser } from "@react-query-firebase/auth";
import auth from "../../firebase/firebaseConfig";

export function InboxMessages() {
  const { data: user } = useAuthUser(["user"], auth!);
  const chatMessagesRef = useRef<HTMLDivElement>(null);
  const [selectedInbox] = useAtom(selectedInboxAtom);
  const { data: messages } = useQuery({
    queryKey: [
      "api",
      "messages",
      selectedInbox && "inboxId" in selectedInbox && selectedInbox?.inboxId,
    ],
    queryFn: getMessages,
    enabled: selectedInbox
      ? "inboxId" in selectedInbox
        ? true
        : false
      : false,
  });

  useLayoutEffect(() => {
    if (chatMessagesRef.current) {
      if (chatMessagesRef.current.scrollHeight) {
        chatMessagesRef.current.scrollTop =
          chatMessagesRef.current.scrollHeight;
      }
    }
  });

  return (
    <div className="inbox-messages">
      <div className="inbox-messages-scroll" ref={chatMessagesRef}>
        {messages &&
          messages.map((message: MessageType, index: number) => {
            const isSent = message.sender === user?.email;
            return (
              <div
                className={`message-wrapper ${
                  isSent ? "message-wrapper-sent" : "message-wrapper-received"
                }`}
                key={index}
              >
                <div className={`message-avatar ${isSent ? "message-avatar-me" : ""}`}>
                  {isSent
                    ? "ME"
                    : selectedInbox &&
                      selectedInbox.userDisplayName[0].toUpperCase()}
                </div>
                <div className="message-content">
                  <div className={`message-bubble ${isSent ? "message-bubble-sent" : "message-bubble-received"}`}>
                    <div className="message-sender">
                      {isSent ? "You" : selectedInbox?.userDisplayName}
                    </div>
                    <div className="message-text">{message.message}</div>
                  </div>
                  <div className="message-time">
                    {new Date(message.data).toLocaleTimeString("en-BD", {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
