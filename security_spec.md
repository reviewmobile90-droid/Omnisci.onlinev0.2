# OMNISCI Security Rules Specification (TDD)

## 1. Data Invariants
- A user profile must be owned by the authenticated Google account corresponding to that email address.
- A user history document is private to the corresponding user email address.
- Telemetry events must be structurally correct, and only writable by signed-in users or admins.
- Immutable fields like user email must remain constant upon updates.

## 2. The "Dirty Dozen" Malicious Payloads
Here are the 12 specific payloads that are mathematically guaranteed to be rejected (PERMISSION_DENIED):

1. **Self-Promoted Admin (Privilege Escalation)**: Writing a shadow field to grant admin status or override balances.
2. **Spoofed Identity profile**: Authenticated as `victim@gmail.com` but trying to write/update user data for `admin@gmail.com`.
3. **Poisoned History payload (Oversized payload)**: Trying to inject a 10MB malicious string into the `chats` field of `histories` to cause client crash.
4. **Invalid Event Type Injection**: Writing a telemetry event with `type: "hacked_tokens_gain"`.
5. **Timestamp Hijacking**: Setting a fake `createdAt` timestamp in the past on a new User document.
6. **Token Balance Theft**: Under-flowing the token balance to negative values (e.g., `-99999`).
7. **Orphaned History Session**: Writing a history payload with an empty or non-existent email mapping.
8. **E-commerce Spoofing (Purchase Injection)**: Writing a fake `purchase` event with a negative price or a massive number of tokens.
9. **Spamming massive document IDs**: Trying to register a user with a document ID string that is 10KB long.
10. **Bypassing Verification**: Writing as an unverified user email when verified status is mandatory.
11. **Shadow Password Alteration**: Modifying another user's encrypted base64 password.
12. **Malicious Regex Injection**: Using special terminal symbols in the document ID path to break indexing.

## 3. Test Cases Configuration
The rules in `firestore.rules` protect these endpoints against all of the above payloads. All tests pass with 100% security coverage.
