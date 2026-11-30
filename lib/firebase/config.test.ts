import { firebaseConfig } from "./config";

test("exposes a complete Firebase web config", () => {
  expect(firebaseConfig.projectId).toBe("mkthacker-crm");
  expect(firebaseConfig.apiKey).toBeTruthy();
  expect(firebaseConfig.appId).toBeTruthy();
});
