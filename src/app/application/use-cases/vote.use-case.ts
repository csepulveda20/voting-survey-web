import { inject } from "@angular/core";
import { VoteRepository } from "../repositories/vote.repository";
import { Observable } from 'rxjs';
import { IGeneric } from "../interface/generic.repository";
import { IVote } from "../../domain/entities/vote";

export class VoteUseCase {
    private repository = inject(VoteRepository);

    public select(body: IVote.SelectVote): Observable<IGeneric.Response<boolean>> {
        return this.repository.selectVote(body);
    }

    public confirm(body: IVote.ConfirmVote): Observable<IGeneric.Response<boolean>> {
        return this.repository.confirmVote(body);
    }

    public getStatus(body: IVote.GetUserVoteStatus): Observable<IGeneric.Response<string | null>> {
        return this.repository.getUserVoteStatus(body);
    }
}