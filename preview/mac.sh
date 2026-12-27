set -e
mkdir -p shots
A=$1
D="$HOME/Library/Application Support/ir.mjavadsf.mtask"
"$A/Contents/MacOS/mTask" > out.log 2>&1 & sleep 14
screencapture -x shots/m1.png
echo "RESULT running $(pgrep -x mTask | wc -l)"
pkill -x mTask; sleep 2
T=$(( $(date +%s) * 1000 ))
sqlite3 "$D/mtask.db" "INSERT INTO tasks(title,status,created_at,updated_at,estimate_minutes) VALUES('بازبینی کد','running',$T,$T,60),('تماس با بیمه','paused',$T,$T,NULL),('نوشتن مستندات','idle',$T,$T,NULL); INSERT INTO sessions(task_id,started_at) SELECT id,$T-1500000 FROM tasks WHERE status='running'; INSERT INTO settings(key,value) VALUES('mini_open','1') ON CONFLICT(key) DO UPDATE SET value='1';"
"$A/Contents/MacOS/mTask" >> out.log 2>&1 & sleep 12
screencapture -x shots/m2.png
osascript -e 'tell application "System Events" to tell process "mTask" to get {name, position, size} of windows' && true
osascript -e 'tell application "System Events" to tell process "mTask" to set value of attribute "AXFullScreen" of window 1 to true' || true
sleep 4; screencapture -x shots/m3.png
grep -iE "error|not allowed|panick" out.log | head || true
