import os, sqlite3, time, glob
d = glob.glob(os.environ["APPDATA"] + "/ir.mjavadsf.mtask/mtask.db")[0]
c = sqlite3.connect(d); t = int(time.time() * 1000)
print("RESULT old version", c.execute("pragma user_version").fetchone())
for i in range(3):
    c.execute("insert into tasks(title,status,created_at,updated_at) values(?,?,?,?)", (f"old {i}", "paused", t, t))
    k = c.execute("select last_insert_rowid()").fetchone()[0]
    c.execute("insert into sessions(task_id,started_at,ended_at) values(?,?,?)", (k, t - 7200000 + i * 600000, t - 7200000 + i * 600000 + 300000))
c.commit()
