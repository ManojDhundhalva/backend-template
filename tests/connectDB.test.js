import { test, mock, beforeEach, afterEach } from "node:test";
import assert from "node:assert";
import mongoose from "mongoose";

import connectDB from "../src/config/db.js";

// Mock mongoose.connect and process.exit
let mockConnect;
let mockExit;

beforeEach(() => { // Create fresh mocks for each test
  mockConnect = mock.method(mongoose, "connect");
  mockExit = mock.method(process, "exit", () => {});
});

afterEach(() => { // Restore mocks after each test
  mockConnect.mock.restore();
  mockExit.mock.restore();
});

test("connectDB connects successfully", async () => {
  mockConnect.mock.mockImplementation(async () => Promise.resolve(mongoose));

  await connectDB();

  assert.strictEqual(mockConnect.mock.callCount(), 1, "mongoose.connect should be called once");
  assert.strictEqual(mockExit.mock.callCount(), 0, "process.exit should not be called");
});

test("connectDB handles connection failure", async () => {
  mockConnect.mock.mockImplementation(async () => {
    throw new Error("Connection failed");
  });

  await connectDB();

  assert.strictEqual(mockConnect.mock.callCount(), 1, "mongoose.connect should be called once");
  assert.strictEqual(mockExit.mock.callCount(), 1, "process.exit should be called once");
});
