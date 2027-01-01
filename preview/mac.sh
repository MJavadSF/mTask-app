mkdir -p shots
A=$1
D="$HOME/Library/Application Support/ir.mjavadsf.mtask"
curl -sSL -o old.tgz https://github.com/MJavadSF/mTask-app/releases/download/v1.7.1/mTask_1.7.1_aarch64.app.tar.gz && mkdir old && tar xzf old.tgz -C old && xattr -cr old
"$(ls -d old/*.app)/Contents/MacOS/mTask" > /dev/null 2>&1 & sleep 12
pkill -x mTask; sleep 2
T=$(( $(date +%s) * 1000 ))
echo "RESULT old $(sqlite3 "$D/mtask.db" 'pragma user_version')"
sqlite3 "$D/mtask.db" "INSERT INTO tasks(title,status,created_at,updated_at,estimate_minutes) VALUES('بازبینی کد','running',$T,$T,60),('تماس با بیمه','paused',$T,$T,NULL),('نوشتن مستندات','idle',$T,$T,NULL); INSERT INTO sessions(task_id,started_at) SELECT id,$T-1500000 FROM tasks WHERE status='running'; INSERT INTO settings(key,value) VALUES('mini_open','1') ON CONFLICT(key) DO UPDATE SET value='1';"
"$A/Contents/MacOS/mTask" > out.log 2>&1 & sleep 14
screencapture -x shots/m2.png
echo "RESULT running $(pgrep -x mTask | wc -l) version $(sqlite3 "$D/mtask.db" 'pragma user_version') tasks $(sqlite3 "$D/mtask.db" 'select count(*) from tasks')"
plutil -p "$A/Contents/Info.plist" | grep LocalNetwork
osascript -e 'tell application "System Events" to tell process "mTask" to get {name, position, size} of windows' && true
grep -iE "error|not allowed|panick" out.log | head || true
