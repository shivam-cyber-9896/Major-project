import { useAuthUser } from "@react-query-firebase/auth";
import { useQuery } from "react-query";
import {
  getInboxListWithOverView,
  getNonConnectedUsers,
} from "../../controllers/query_controllers/inboxController";
import auth from "../../firebase/firebaseConfig";
import { InboxWithOverView } from "./InboxWithOverView";
import { ConnectedInboxWithOverview } from "../../types";
import { BsSearch } from "react-icons/bs";
import { useAtom } from "jotai";
import {
  searchTermAtom,
  isSearchListAtom,
  connectedInboxesAtom,
  searchNonConnectedUsersAtom,
  selectedInboxAtom,
  showAIChatAtom,
} from "../../jotai_atoms";
import { useRef, useEffect } from "react";
import { NonConnectedInboxWithOverviewType } from "../../types";

export function InboxList() {
  const { data: user } = useAuthUser(["user"], auth!);
  const [, setSearchTerm] = useAtom(searchTermAtom);
  const [isSearchList, setIsSearchList] = useAtom(isSearchListAtom);
  const [searchNonConnectedUsers, setSearchNonConnectedUsers] = useAtom(
    searchNonConnectedUsersAtom
  );
  const [selectedInbox, setSelectedInbox] = useAtom(selectedInboxAtom);
  const [connectedInboxes, setConnectedInboxes] = useAtom(connectedInboxesAtom);
  const [showAIChat, setShowAIChat] = useAtom(showAIChatAtom);
  const searchTermRef = useRef<HTMLInputElement>(null);
  const { data: inboxListWithOverView } = useQuery({
    queryKey: ["api", "inbox_list_with_overview", user?.email],
    queryFn: getInboxListWithOverView,
    enabled: !!user,
  });

  const { data: nonConnectedUsers } = useQuery({
    queryKey: [
      "api",
      "users",
      "non_connected_users",
      searchTermRef.current?.value && searchTermRef.current.value,
    ],
    queryFn: getNonConnectedUsers,
    enabled: !!searchNonConnectedUsers,
  });

  const changeSearchTerm = () => {
    if (searchTermRef.current?.value === "") {
      setIsSearchList(false);
      setSearchNonConnectedUsers(false);
    }
  };

  const handleSearch = () => {
    if (searchTermRef.current?.value === user?.email) {
      return;
    }
    const ci = inboxListWithOverView.filter(
      (inbox: ConnectedInboxWithOverview) =>
        inbox.userEmail === searchTermRef.current?.value
    );
    if (ci.length >= 1) {
      setSearchNonConnectedUsers(false);
      setIsSearchList(true);
      setConnectedInboxes(ci);
    } else {
      setIsSearchList(true);
      setSearchNonConnectedUsers(true);
      setConnectedInboxes([]);
    }
  };

  useEffect(() => {
    if (searchTermRef.current) {
      setSearchTerm(searchTermRef.current);
    }
  }, []);

  return (
    <div className={`inbox-list ${selectedInbox || showAIChat ? "inbox-list-hidden-mobile" : ""}`}>
      <div className="inbox-list-header">
        <div className="inbox-search-container">
          <input
            type="text"
            className="inbox-search-input"
            placeholder="Search By Email"
            onChange={changeSearchTerm}
            ref={searchTermRef}
          />
          <button className="inbox-search-button" onClick={handleSearch}>
            <BsSearch color="white" size={20} />
          </button>
        </div>
      </div>
      <div className="inbox-list-content">
        {/* AI Assistant Item */}
        {!isSearchList && (
          <div
            className={`ai-inbox-item ${showAIChat ? "ai-inbox-item-active" : ""}`}
            onClick={() => {
              setShowAIChat(true);
              setSelectedInbox(null);
              setIsSearchList(false);
            }}
          >
            <div className="ai-inbox-avatar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
            <div className="ai-inbox-info">
              <div className="ai-inbox-name">
                AI Assistant
                <span className="ai-inbox-badge">AI</span>
              </div>
              <div className="ai-inbox-preview">Always here to help</div>
            </div>
          </div>
        )}

        {!isSearchList &&
          inboxListWithOverView &&
          inboxListWithOverView
            .sort(
              (
                a: ConnectedInboxWithOverview,
                b: ConnectedInboxWithOverview
              ) => {
                return (
                  Date.parse(b.lastMessageDate) - Date.parse(a.lastMessageDate)
                );
              }
            )
            .map(
              (
                inboxWithOverView: ConnectedInboxWithOverview,
                index: number
              ) => {
                return (
                  <InboxWithOverView
                    key={index}
                    inboxWithOverView={inboxWithOverView}
                  />
                );
              }
            )}
        {isSearchList &&
          connectedInboxes &&
          connectedInboxes.length >= 1 &&
          connectedInboxes.map(
            (inboxWithOverView: ConnectedInboxWithOverview, index: number) => {
              return (
                <InboxWithOverView
                  key={index}
                  inboxWithOverView={inboxWithOverView}
                />
              );
            }
          )}
        {isSearchList &&
        searchNonConnectedUsers &&
        nonConnectedUsers &&
        nonConnectedUsers.length >= 1
          ? nonConnectedUsers.map(
              (user: NonConnectedInboxWithOverviewType, index: number) => {
                return <InboxWithOverView key={index} user={user} />;
              }
            )
          : ""}
      </div>
      <hr className="mobile-divider" />
    </div>
  );
}
