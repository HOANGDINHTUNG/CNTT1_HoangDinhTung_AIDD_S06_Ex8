const test = require('node:test');
const assert = require('node:assert/strict');
const { startApp } = require('./helpers');

const TASKS = [
  { id: 1, title: 'Chuẩn bị demo', assignee_id: 2, due_date: '2026-12-10', done: false },
  { id: 2, title: 'Gửi báo cáo', assignee_id: 3, due_date: null, done: true },
  { id: 3, title: 'Soát tài liệu', assignee_id: 2, due_date: '2026-12-12', done: true },
  { id: 4, title: 'Kiểm thử giao diện', assignee_id: 3, due_date: '2026-12-15', done: false },
];

test('GET /tasks lọc theo assignee_id và kết hợp với done', async () => {
  const app = await startApp({ tasks: TASKS });
  try {
    const all = await app.call('GET', '/tasks');
    assert.deepEqual(all.body.map(t => t.id), [1, 2, 3, 4]);

    const byAssignee = await app.call('GET', '/tasks?assignee_id=2');
    assert.equal(byAssignee.status, 200);
    assert.deepEqual(byAssignee.body.map(t => t.id), [1, 3]);

    const combined = await app.call('GET', '/tasks?assignee_id=3&done=false');
    assert.equal(combined.status, 200);
    assert.deepEqual(combined.body.map(t => t.id), [4]);

    const combinedDone = await app.call('GET', '/tasks?assignee_id=2&done=true');
    assert.equal(combinedDone.status, 200);
    assert.deepEqual(combinedDone.body.map(t => t.id), [3]);
  } finally {
    await app.close();
  }
});

test('GET /tasks với assignee_id không có việc hoặc không tồn tại trả mảng rỗng 200', async () => {
  const app = await startApp({ tasks: TASKS });
  try {
    const noTasks = await app.call('GET', '/tasks?assignee_id=1');
    assert.equal(noTasks.status, 200);
    assert.deepEqual(noTasks.body, []);

    const missing = await app.call('GET', '/tasks?assignee_id=99');
    assert.equal(missing.status, 200);
    assert.deepEqual(missing.body, []);
  } finally {
    await app.close();
  }
});

test('GET /tasks với assignee_id không hợp lệ trả 400 INVALID_QUERY và giữ nguyên dữ liệu', async () => {
  const app = await startApp({ tasks: TASKS });
  try {
    for (const raw of ['abc', '0', '-1', '1.5', '']) {
      const res = await app.call('GET', `/tasks?assignee_id=${raw}`);
      assert.equal(res.status, 400);
      assert.equal(res.body.error.code, 'INVALID_QUERY');
    }
    assert.equal(app.readTasks().length, 4);
  } finally {
    await app.close();
  }
});
