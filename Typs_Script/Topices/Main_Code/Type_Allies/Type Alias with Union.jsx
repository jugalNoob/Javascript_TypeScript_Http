Type Alias with Union
type Status = "success" | "error" | "loading";

let state: Status = "success";

Correct

state = "loading";

Wrong

state = "pending";

❌ Error