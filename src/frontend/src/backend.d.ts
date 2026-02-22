import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SearchRecord {
    platform: string;
    timestamp: bigint;
    searchQuery: string;
}
export interface UserPreferences {
    preferredPlatforms: Array<string>;
}
export interface backendInterface {
    getSearchHistory(): Promise<Array<SearchRecord>>;
    getUserPreferences(): Promise<UserPreferences | null>;
    recordSearch(searchQuery: string, platform: string, timestamp: bigint): Promise<void>;
    updatePreferences(preferredPlatforms: Array<string>): Promise<void>;
}
