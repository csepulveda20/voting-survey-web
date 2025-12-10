import { VoteOption } from '../value-objects/vote-enums';

export namespace IVote {
  export interface Entity {
    id: string;
    votingId: string;
    userId: string;
    option: VoteOption;
    createdAt: string; // ISO
    confirmed: boolean;
    confirmedAt?: string | null; // ISO or null
  }

  // Commands
  export interface SelectVote {
    votingId: string;
    userId: string;
    option: VoteOption;
  }

  export interface ConfirmVote {
    votingId: string;
    userId: string;
  }

  // Query
  export interface GetUserVoteStatus {
    votingId: string;
    userId: string;
  }
}
