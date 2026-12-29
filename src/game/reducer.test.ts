import { describe, it, expect } from "vitest";
import { gameReducer, initialState } from "./reducer";
import { getConfig } from "./constants";
import type { GameState } from "./types";

const start = (): GameState =>
  gameReducer(initialState(), { type: "START_GAME", playerName: "Tester" });

describe("gameReducer", () => {
  it("START_GAME resets the run and keeps the player name", () => {
    const state = start();
    expect(state.gameStatus).toBe("playing");
    expect(state.score).toBe(0);
    expect(state.hp).toBe(5);
    expect(state.level).toBe(1);
    expect(state.playerName).toBe("Tester");
  });

  it("SPAWN_TASK adds a task with a real title", () => {
    const state = gameReducer(start(), { type: "SPAWN_TASK" });
    expect(state.tasks).toHaveLength(1);
    expect(state.tasks[0].title.length).toBeGreaterThan(0);
  });

  it("SPAWN_TASK on a full board costs one HP", () => {
    const base = start();
    const max = getConfig(1).maxTasks;
    let state = base;
    for (let i = 0; i < max; i++) {
      state = gameReducer(state, { type: "SPAWN_TASK" });
    }
    expect(state.tasks).toHaveLength(max);
    const overflow = gameReducer(state, { type: "SPAWN_TASK" });
    expect(overflow.hp).toBe(base.hp - 1);
  });

  it("ASSIGN_MEMBER takes the member and refuses a busy one", () => {
    let state = gameReducer(start(), { type: "SPAWN_TASK" });
    const taskId = state.tasks[0].id;
    state = gameReducer(state, {
      type: "ASSIGN_MEMBER",
      taskId,
      memberId: "dev",
    });
    expect(state.tasks[0].assignedTo).toBe("dev");
    expect(state.team.find((m) => m.id === "dev")?.available).toBe(false);

    state = gameReducer(state, { type: "SPAWN_TASK" });
    const secondId = state.tasks[1].id;
    state = gameReducer(state, {
      type: "ASSIGN_MEMBER",
      taskId: secondId,
      memberId: "dev",
    });
    expect(state.tasks[1].assignedTo).toBeNull();
  });

  it("TICK resolves an assigned task and scores it", () => {
    let state = gameReducer(start(), { type: "SPAWN_TASK" });
    const taskId = state.tasks[0].id;
    state = gameReducer(state, {
      type: "ASSIGN_MEMBER",
      taskId,
      memberId: "dev",
    });
    const before = state.score;
    for (let i = 0; i < 10; i++) {
      state = gameReducer(state, { type: "TICK", delta: 1000 });
    }
    expect(state.tasks.find((t) => t.id === taskId)).toBeUndefined();
    expect(state.score).toBeGreaterThan(before);
    expect(state.tasksResolved).toBe(1);
  });

  it("TICK crashes an expired task and costs HP", () => {
    let state = gameReducer(start(), { type: "SPAWN_TASK" });
    const taskId = state.tasks[0].id;
    for (let i = 0; i < 60; i++) {
      state = gameReducer(state, { type: "TICK", delta: 1000 });
    }
    expect(state.tasks.find((t) => t.id === taskId)).toBeUndefined();
    expect(state.tasksCrashed).toBeGreaterThan(0);
    expect(state.hp).toBeLessThan(5);
  });

  it("PAUSE freezes the level clock and RESUME shifts it forward", () => {
    const state = start();
    const paused = gameReducer(state, { type: "PAUSE" });
    expect(paused.gameStatus).toBe("paused");
    expect(paused.pausedAt).toBeGreaterThan(0);

    // Pretend the pause happened five seconds ago.
    const fiveSecondsAgo = { ...paused, pausedAt: Date.now() - 5000 };
    const resumed = gameReducer(fiveSecondsAgo, { type: "RESUME" });
    expect(resumed.gameStatus).toBe("playing");
    expect(resumed.levelStartTime).toBeGreaterThanOrEqual(
      state.levelStartTime + 4900,
    );
    expect(resumed.pausedAt).toBe(0);
  });

  it("TICK ends the run at zero HP", () => {
    let state: GameState = { ...start(), hp: 1 };
    state = gameReducer(state, { type: "SPAWN_TASK" });
    for (let i = 0; i < 60; i++) {
      state = gameReducer(state, { type: "TICK", delta: 1000 });
    }
    expect(state.gameStatus).toBe("gameover");
    expect(state.hp).toBe(0);
  });
});
