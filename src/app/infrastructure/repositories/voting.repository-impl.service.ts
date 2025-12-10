import { inject, Injectable } from '@angular/core';
import { UrlService } from '../services/url.service';
import { HttpService } from '../services/http.service';
import { VotingRepository } from '../../application/repositories/voting.repository';
import { Observable } from 'rxjs';
import { IGeneric } from '../../application/interface/generic.repository';
import { IVoting } from '../../domain/entities/voting';

@Injectable({
  providedIn: 'root',
})
export class VotingRepositoryImpl extends VotingRepository {
  private readonly url = inject(UrlService);
  private readonly http = inject(HttpService);

  createVoting(
    body: IVoting.CreateVoting
  ): Observable<IGeneric.Response<string>> {
    return this.http.post<IGeneric.Response<string>>(this.url.create, body);
  }

  AddRecipients(
    body: IVoting.AddRecipients
  ): Observable<IGeneric.Response<boolean>> {
    return this.http.post<IGeneric.Response<boolean>>(
      this.url.addRecipients(body.votingId),
      body
    );
  }

  EditVotingBeforeStart(
    body: IVoting.EditVotingBeforeStart
  ): Observable<IGeneric.Response<boolean>> {
    return this.http.put<IGeneric.Response<boolean>>(
      this.url.edit(body.votingId),
      body
    );
  }

  ExtendVotingEnd(
    body: IVoting.ExtendVotingEnd
  ): Observable<IGeneric.Response<boolean>> {
    return this.http.put<IGeneric.Response<boolean>>(
      this.url.extendEnd(body.votingId),
      body
    );
  }

  CloseVotingEarly(
    body: IVoting.CloseVotingEarly
  ): Observable<IGeneric.Response<boolean>> {
    return this.http.put<IGeneric.Response<boolean>>(
      this.url.closeEarly(body.votingId),
      body
    );
  }
  
  DashboardSummary(adminId: string): Observable<IGeneric.Response<{ upcoming: number; active: number; closed: number }>> {
    // AdminId se envía vía header según backend; aquí lo incluimos como custom header
    return this.http.get<IGeneric.Response<{ upcoming: number; active: number; closed: number }>>(
      this.url.dashboardSummary,
      { customHeaders: { 'UserId': adminId } }
    );
  }

  AdminGetVotingRecipients(
    body: IVoting.AdminGetVotingRecipients
  ): Observable<IGeneric.Response<string[]>> {
    return this.http.get<IGeneric.Response<string[]>>(
      this.url.adminRecipients(body.votingId),
      { customHeaders: { 'UserId': body.adminId } }
    );
  }

  GetVotingDetail(
    body: IVoting.GetVotingDetail
  ): Observable<IGeneric.Response<IVoting.VotingDetailDto>> {
    const headers = body.userId ? { 'UserId': body.userId } : undefined;
    return this.http.get<IGeneric.Response<IVoting.VotingDetailDto>>(
      this.url.getDetail(body.votingId),
      { customHeaders: headers }
    );
  }

  GetVotingParticipantsSeparated(
    body: IVoting.GetVotingParticipantsSeparated
  ): Observable<IGeneric.Response<{ yes: string[]; no: string[] }>> {
    return this.http.get<IGeneric.Response<{ yes: string[]; no: string[] }>>(
      this.url.participantsSeparated(body.votingId)
    );
  }

  ListByCreator(
    body: IVoting.ListByCreator
  ): Observable<IGeneric.ResponsePaginate<IVoting.VotingListItemDto[]>> {
    return this.http.get<IGeneric.ResponsePaginate<IVoting.VotingListItemDto[]>>(
      this.url.listByCreator,
      { customHeaders: { 'UserId': body.creatorId }, params: body.query as any }
    );
  }

  ListForRecipient(
    body: IVoting.ListForRecipient
  ): Observable<IGeneric.ResponsePaginate<IVoting.VotingListItemDto[]>> {
    return this.http.get<IGeneric.ResponsePaginate<IVoting.VotingListItemDto[]>>(
      this.url.listForRecipient,
      { customHeaders: { 'UserId': body.userId }, params: body.query as any }
    );
  }

  ListVotingParticipants(
    body: IVoting.ListVotingParticipants
  ): Observable<IGeneric.Response<string[]>> {
    return this.http.get<IGeneric.Response<string[]>>(
      this.url.participants(body.votingId)
    );
  }
  
}
