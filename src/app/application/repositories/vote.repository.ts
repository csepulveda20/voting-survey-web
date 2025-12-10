import { Observable } from 'rxjs';
import { IGeneric } from '../interface/generic.repository';
import { IVote } from '../../domain/entities/vote';

export abstract class VoteRepository {
	abstract selectVote(
		body: IVote.SelectVote
	): Observable<IGeneric.Response<boolean>>;

	abstract confirmVote(
		body: IVote.ConfirmVote
	): Observable<IGeneric.Response<boolean>>;

	abstract getUserVoteStatus(
		body: IVote.GetUserVoteStatus
	): Observable<IGeneric.Response<string | null>>;
}