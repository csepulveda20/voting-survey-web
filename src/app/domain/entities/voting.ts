import { VotingWindow } from '../value-objects/voting-window.vo';
import { IVote } from './vote';
import { IGeneric } from '../../application/interface/generic.repository';

export namespace IVoting {
  export interface Entity {
    id: string;
    communityId: string;
    createdByUserId: string;
    title: string;
    questionDescription: string;
    window: VotingWindow;
    isPublished: boolean;
    createdAt: string; // ISO
    updatedAt?: string | null; // ISO
    recipients: readonly string[]; // user IDs
    votes: readonly IVote.Entity[];
  }

  export type VotingTally = {
    yes: number;
    no: number;
  };

  export interface CreateVoting {
    title: string;
    description: string;
    question: string;
    createdById: string;
    options: string[];
    startDate: string; // ISO
    endDate: string; // ISO
  }

  export interface AddRecipients {
    votingId: string;
    recipientIds: string[];
  }

  export interface CloseVotingEarly {
    votingId: string;
    adminId: string;
  }

  export interface EditVotingBeforeStart {
    votingId: string;
    title: string;
    description: string;
    startDate: string; // ISO
    endDate: string; // ISO
  }

  export interface ExtendVotingEnd {
    votingId: string;
    newEnd: string; // ISO
  }

  // Query DTOs (responses)
  export interface VotingDetailDto {
    id: string;
    title: string;
    description: string;
    startAt: string; // ISO
    endAt: string; // ISO
    state: string; // Upcoming/Active/Closed
    yesCount: number;
    noCount: number;
    yourVote?: 'YES' | 'NO' | null;
  }

  export interface VotingListItemDto {
    id: string;
    title: string;
    startAt: string; // ISO
    endAt: string; // ISO
    state: string; // Upcoming/Active/Closed
  }

  // Query Inputs
  export interface AdminDashboardSummary {
    adminId: string;
  }

  export interface AdminGetVotingRecipients {
    votingId: string;
    adminId: string;
  }

  export interface GetVotingDetail {
    votingId: string;
    userId?: string | null;
  }

  export interface GetVotingParticipantsSeparated {
    votingId: string;
  }

  export interface ListByCreator {
    creatorId: string;
    query: IGeneric.QueryParamsFilter; // Query params filter
  }

  export interface ListForRecipient {
    userId: string;
    query: IGeneric.QueryParamsFilter; // Query params filter
  }

  export interface ListVotingParticipants {
    votingId: string;
  }
}
