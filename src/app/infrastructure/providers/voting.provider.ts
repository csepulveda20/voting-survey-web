import { VotingRepository } from "../../application/repositories/voting.repository";
import { VotingUseCase } from "../../application/use-cases/voting.use-case";
import { VotingRepositoryImpl } from "../repositories/voting.repository-impl.service";

export const votingProvider = [
    {
        provide: VotingRepository,
        useClass: VotingRepositoryImpl
    },
    {
        provide: VotingUseCase,
        useClass: VotingUseCase
    }
];