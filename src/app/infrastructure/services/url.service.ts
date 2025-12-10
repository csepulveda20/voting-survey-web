import { Injectable } from "@angular/core";
import { environment } from "../../../../core/env/Environment";

@Injectable({
  providedIn: "root",
})
export class UrlService{
    private get baseUrl(): string {
        return `${environment.apiUrl}/Voting/`;
    }

    public get create(): string{
        return `${this.baseUrl}/create`;
    }

    public addRecipients(id: string): string{
        return `${this.baseUrl}${id}/recipients`;
    }

    public edit(id: string): string{
        return `${this.baseUrl}${id}/edit`;
    }

    public extendEnd(id: string): string{
        return `${this.baseUrl}${id}/extend-end`;
    }

    public closeEarly(id: string): string{
        return `${this.baseUrl}${id}/close-early`;
    }

    public getDetail(id: string): string{
        return `${this.baseUrl}${id}`;
    }

    public get listByCreator(): string{
        return `${this.baseUrl}creator`;
    }

    public get listForRecipient(): string{
        return `${this.baseUrl}recipient`;
    }

    public participants(id: string): string{
        return `${this.baseUrl}${id}/participants`;
    }

    public participantsSeparated(id: string): string{
        return `${this.baseUrl}${id}/participants-separated`;
    }

    public adminRecipients(id: string): string{
        return `${this.baseUrl}${id}/recipients`;
    }

    public get dashboardSummary(): string{
        return `${this.baseUrl}dashboard/summary`;
    }

    private get baseVoteUrl(): string{
        return `${environment.apiUrl}/Vote/`;
    }

    public vote(id: string): string{
        return `${this.baseVoteUrl}${id}`;
    }

    public confirmVote(id: string): string{
        return `${this.baseVoteUrl}${id}/confirm`;
    }

    public getStatus(id: string): string{   
        return `${this.baseVoteUrl}${id}/status`;
    }
}