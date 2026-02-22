import Map "mo:core/Map";
import List "mo:core/List";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";

actor {
  type SearchRecord = {
    searchQuery : Text;
    platform : Text;
    timestamp : Int;
  };

  type UserPreferences = {
    preferredPlatforms : [Text];
  };

  module SearchRecord {
    public func compare(a : SearchRecord, b : SearchRecord) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  let searchHistory = Map.empty<Principal, List.List<SearchRecord>>();
  let userPreferences = Map.empty<Principal, UserPreferences>();

  public shared ({ caller }) func recordSearch(searchQuery : Text, platform : Text, timestamp : Int) : async () {
    let record : SearchRecord = {
      searchQuery;
      platform;
      timestamp;
    };

    let currentHistory = switch (searchHistory.get(caller)) {
      case (null) { List.empty<SearchRecord>() };
      case (?history) { history };
    };

    currentHistory.add(record);
    searchHistory.add(caller, currentHistory);
  };

  public shared ({ caller }) func updatePreferences(preferredPlatforms : [Text]) : async () {
    let preferences : UserPreferences = { preferredPlatforms };
    userPreferences.add(caller, preferences);
  };

  public query ({ caller }) func getSearchHistory() : async [SearchRecord] {
    switch (searchHistory.get(caller)) {
      case (null) { [] };
      case (?history) {
        history.toArray().sort();
      };
    };
  };

  public query ({ caller }) func getUserPreferences() : async ?UserPreferences {
    userPreferences.get(caller);
  };
};
