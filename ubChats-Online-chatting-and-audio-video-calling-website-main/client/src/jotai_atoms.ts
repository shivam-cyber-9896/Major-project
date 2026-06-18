import { atom } from "jotai";
import {
  ConnectedInboxWithOverview,
  NonConnectedInboxWithOverviewType,
} from "./types";
import { Socket } from "socket.io-client";

export const selectedInboxAtom = atom<
  ConnectedInboxWithOverview | NonConnectedInboxWithOverviewType | null
>(null);

export const messageAtom = atom<string>("");

export const searchTermAtom = atom<HTMLInputElement | null>(null);

export const isSearchListAtom = atom<boolean>(false);

export const connectedInboxesAtom = atom<ConnectedInboxWithOverview[]>([]);

export const searchNonConnectedUsersAtom = atom<boolean>(false);

export const primarySocketAtom = atom<Socket | null>(null);

export const showAIChatAtom = atom<boolean>(false);

// Calling state atoms
export const callingStateAtom = atom<{
  isInCall: boolean;
  isCalling: boolean;
  targetEmail: string | null;
  callType: 'audio' | 'video' | null;
}>({
  isInCall: false,
  isCalling: false,
  targetEmail: null,
  callType: null,
});

export const incomingCallAtom = atom<{
  caller: string;
  callerName: string;
  callId?: string;
  roomId?: string;
  type?: string;
} | null>(null);
