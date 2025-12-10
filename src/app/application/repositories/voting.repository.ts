import { Observable } from 'rxjs';
import { IGeneric } from '../interface/generic.repository';
import { IVoting } from '../../domain/entities/voting';

export abstract class VotingRepository {

  abstract createVoting(
    body: IVoting.CreateVoting
  ): Observable<IGeneric.Response<string>>;

  abstract AddRecipients(
    body: IVoting.AddRecipients
  ): Observable<IGeneric.Response<boolean>>;

  abstract EditVotingBeforeStart(
    body: IVoting.EditVotingBeforeStart
  ): Observable<IGeneric.Response<boolean>>;

  abstract ExtendVotingEnd(
    body: IVoting.ExtendVotingEnd
  ): Observable<IGeneric.Response<boolean>>;

  abstract CloseVotingEarly(
    body: IVoting.CloseVotingEarly
  ): Observable<IGeneric.Response<boolean>>;
  
  // Queries
  abstract DashboardSummary(
    adminId: string
  ): Observable<IGeneric.Response<{ upcoming: number; active: number; closed: number }>>;

  abstract AdminGetVotingRecipients(
    body: IVoting.AdminGetVotingRecipients
  ): Observable<IGeneric.Response<string[]>>;

  abstract GetVotingDetail(
    body: IVoting.GetVotingDetail
  ): Observable<IGeneric.Response<IVoting.VotingDetailDto>>;

  abstract GetVotingParticipantsSeparated(
    body: IVoting.GetVotingParticipantsSeparated
  ): Observable<IGeneric.Response<{ yes: string[]; no: string[] }>>;

  abstract ListByCreator(
    body: IVoting.ListByCreator
  ): Observable<IGeneric.ResponsePaginate<IVoting.VotingListItemDto[]>>;

  abstract ListForRecipient(
    body: IVoting.ListForRecipient
  ): Observable<IGeneric.ResponsePaginate<IVoting.VotingListItemDto[]>>;

  abstract ListVotingParticipants(
    body: IVoting.ListVotingParticipants
  ): Observable<IGeneric.Response<string[]>>;
}
