import { InboxList } from "./InboxList";
import InboxContent from "./InboxContent";
import { useEffect, useState } from "react";
import { useAuthUser } from "@react-query-firebase/auth";
import auth from "../../firebase/firebaseConfig";
import "./Home.css";
import { useQueryClient } from "react-query";
import { useAtom } from "jotai";
import { selectedInboxAtom, showAIChatAtom } from "../../jotai_atoms";
import socket from "../../utils/socket";

import { BsArrowLeftCircle } from "react-icons/bs";
import { AiOutlineMenu } from "react-icons/ai";
import { Link } from "react-router-dom";

import { useAuthSignOut } from "@react-query-firebase/auth";

export default function Home() {
  const signOutMutation = useAuthSignOut(auth!);
  const queryClient = useQueryClient();
  const { data: user } = useAuthUser(["user"], auth!);
  const [selectedInbox, setSelectedInbox] = useAtom(selectedInboxAtom);
  const [showAIChat, setShowAIChat] = useAtom(showAIChatAtom);

  const [isHover, setIsHover] = useState(false);

  useEffect(() => {
    if (socket && user) {
      socket.auth = { email: user.email };
      socket.connect();
      socket.on("new-message", (message) => {
        if (
          selectedInbox &&
          "inboxId" in selectedInbox &&
          selectedInbox.userEmail === message?.sender
        ) {
          queryClient.setQueriesData(
            ["api", "messages", selectedInbox.inboxId],
            (messages: any) => {
              return [...messages, message];
            }
          );
        } else {
          queryClient.invalidateQueries({
            queryKey: ["api", "inbox_list_with_overview", user?.email],
          });
        }
      });
      socket.on("user-online", (userEmail) => {
        queryClient.setQueryData(
          ["api", "inbox_list_with_overview", user?.email],
          (inboxes: any) => {
            return inboxes.map((inbox: any) => {
              if (inbox.userEmail === userEmail) {
                return {
                  ...inbox,
                  status: true,
                };
              }
              return inbox;
            });
          }
        );
      });
      socket.on("user-offline", (userEmail) => {
        queryClient.setQueryData(
          ["api", "inbox_list_with_overview", user?.email],
          (inboxes: any) => {
            return inboxes.map((inbox: any) => {
              if (inbox.userEmail === userEmail) {
                return {
                  ...inbox,
                  status: false,
                };
              }
              return inbox;
            });
          }
        );
      });
      socket.on("user-typing", (inboxId) => {
        if (
          selectedInbox &&
          "inboxId" in selectedInbox &&
          selectedInbox?.inboxId === inboxId
        ) {
          queryClient.setQueryData(
            ["api", "inbox_list_with_overview", user?.email],
            (inboxes: any) => {
              return inboxes.map((inbox: any) => {
                if (inbox.inboxId === inboxId) {
                  return {
                    ...inbox,
                    status: "typing",
                  };
                }
                return inbox;
              });
            }
          );
        }
      });
      socket.on("user-not-typing", (inboxId) => {
        if (
          selectedInbox &&
          "inboxId" in selectedInbox &&
          selectedInbox?.inboxId === inboxId
        ) {
          queryClient.setQueryData(
            ["api", "inbox_list_with_overview", user?.email],
            (inboxes: any) => {
              return inboxes.map((inbox: any) => {
                if (inbox.inboxId === inboxId) {
                  return {
                    ...inbox,
                    status: true,
                  };
                }
                return inbox;
              });
            }
          );
        }
      });
    }
    return () => {
      socket.off("user-online");
      socket.off("user-offline");
      socket.off("new-message");
      socket.off("user-typing");
      socket.off("user-not-typing");
      socket && socket.disconnect();
    };
  }, [queryClient, selectedInbox, user]);

  const handleBack = () => {
    setSelectedInbox(null);
    setShowAIChat(false);
  };

  const handleMouseEnter = () => {
    setIsHover(true);
  };

  const handleMouseLeave = () => {
    setIsHover(false);
  };

  const handleLogout = (event: React.MouseEvent<HTMLLIElement>) => {
    event.preventDefault();
    signOutMutation.mutate();
    setSelectedInbox(null);
  };

  return (
    <main className="home-page">
      <div className="home-container">
        <div className="home-header">
          <button
            className={`home-back-button ${
              isHover ? "home-back-button-hover" : ""
            } ${selectedInbox || showAIChat ? "" : "home-back-button-hidden"}`}
            onClick={handleBack}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <BsArrowLeftCircle size={30} />
          </button>

          <Link to="/" className={`home-logo ${selectedInbox || showAIChat ? "home-logo-hidden-mobile" : ""}`}>
            <div className="home-logo-icon">
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div className="home-logo-text">
              <span className="home-logo-stream">Stream</span>
              <span className="home-logo-chat">Chat</span>
            </div>
          </Link>

          <h1 className={`home-title home-title-mobile ${selectedInbox || showAIChat ? "" : "home-title-hidden"}`}>
            {showAIChat ? "AI Assistant" : selectedInbox ? "Messages" : "Inbox List"}
          </h1>
          <h1 className="home-title home-title-desktop">Messages</h1>

          <button className="home-menu-button">
            <AiOutlineMenu size={25} />
            <ul className="home-menu-dropdown">
              <li className="home-menu-item" onClick={handleLogout}>
                Logout
              </li>
            </ul>
          </button>
        </div>

        <div className="home-chat-card">
          <div className="home-chat-layout">
            <InboxList />
            <InboxContent />
          </div>
        </div>
      </div>
    </main>
  );
}
