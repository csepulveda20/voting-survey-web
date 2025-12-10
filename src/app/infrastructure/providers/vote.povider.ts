import { VoteRepository } from "../../application/repositories/vote.repository";
import { VoteUseCase } from "../../application/use-cases/vote.use-case";
import { VoteRepositoryImpl } from "../repositories/vote.repository-impl.service";

export const voteProvider = [
    {
        provide: VoteRepository,
        useClass: VoteRepositoryImpl
    },
    {
        provide: VoteUseCase,
        useClass: VoteUseCase
    }
];