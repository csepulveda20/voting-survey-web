import { inject } from "@angular/core";
import { VotingRepository } from "../repositories/voting.repository";
import { IVoting } from "../../domain/entities/voting";
import { Observable } from 'rxjs';
import { IGeneric } from "../interface/generic.repository";

export class VotingUseCase {
    private repository = inject(VotingRepository);

    public create(body: IVoting.CreateVoting) {
        return this.repository.createVoting(body);
    }    

    public addRecipients(body: IVoting.AddRecipients): Observable<IGeneric.Response<boolean>> {
        return this.repository.AddRecipients(body);
    }

    public editBeforeStart(body: IVoting.EditVotingBeforeStart): Observable<IGeneric.Response<boolean>> {
        return this.repository.EditVotingBeforeStart(body);
    }

    public extendEnd(body: IVoting.ExtendVotingEnd): Observable<IGeneric.Response<boolean>> {
        return this.repository.ExtendVotingEnd(body);
    }

    public closeEarly(body: IVoting.CloseVotingEarly): Observable<IGeneric.Response<boolean>> {
        return this.repository.CloseVotingEarly(body);
    }

    public dashboardSummary(adminId: string): Observable<IGeneric.Response<{ upcoming: number; active: number; closed: number }>> {
        return this.repository.DashboardSummary(adminId);
    }

    public adminGetRecipients(body: IVoting.AdminGetVotingRecipients): Observable<IGeneric.Response<string[]>> {
        return this.repository.AdminGetVotingRecipients(body);
    }

    public getDetail(body: IVoting.GetVotingDetail): Observable<IGeneric.Response<IVoting.VotingDetailDto>> {
        return this.repository.GetVotingDetail(body);
    }

    public getParticipantsSeparated(body: IVoting.GetVotingParticipantsSeparated): Observable<IGeneric.Response<{ yes: string[]; no: string[] }>> {
        return this.repository.GetVotingParticipantsSeparated(body);
    }

    public listByCreator(body: IVoting.ListByCreator): Observable<IGeneric.ResponsePaginate<IVoting.VotingListItemDto[]>> {
        return this.repository.ListByCreator(body);
    }

    public listForRecipient(body: IVoting.ListForRecipient): Observable<IGeneric.ResponsePaginate<IVoting.VotingListItemDto[]>> {
        return this.repository.ListForRecipient(body);
    }

    public listParticipants(body: IVoting.ListVotingParticipants): Observable<IGeneric.Response<string[]>> {
        return this.repository.ListVotingParticipants(body);
    }
}