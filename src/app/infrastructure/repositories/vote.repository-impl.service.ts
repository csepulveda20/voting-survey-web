import { inject, Injectable } from "@angular/core";
import { HttpService } from "../services/http.service";
import { UrlService } from "../services/url.service";
import { VoteRepository } from "../../application/repositories/vote.repository";
import { Observable } from 'rxjs';
import { IGeneric } from "../../application/interface/generic.repository";
import { IVote } from "../../domain/entities/vote";

@Injectable({
  providedIn: 'root',
})
export class VoteRepositoryImpl implements VoteRepository {
  private readonly url = inject(UrlService);
  private readonly http = inject(HttpService); 

  selectVote(
    body: IVote.SelectVote
  ): Observable<IGeneric.Response<boolean>> {
    // POST /Vote/{votingId} with userId and option
    return this.http.post<IGeneric.Response<boolean>>(
      this.url.vote(body.votingId),
      body
    );
  }

  confirmVote(
    body: IVote.ConfirmVote
  ): Observable<IGeneric.Response<boolean>> {
    // PUT /Vote/{votingId}/confirm with userId
    return this.http.put<IGeneric.Response<boolean>>(
      this.url.confirmVote(body.votingId),
      body
    );
  }

  getUserVoteStatus(
    body: IVote.GetUserVoteStatus
  ): Observable<IGeneric.Response<string | null>> {
    // GET /Vote/{votingId}/status?UserId=... (use query params)
    return this.http.get<IGeneric.Response<string | null>>(
      this.url.getStatus(body.votingId),
      { params: { UserId: body.userId } as any }
    );
  }
}

