mkdir -p shots; adb install -r w.apk; adb shell settings put system system_locales fa-IR; adb shell wm dismiss-keyguard
for m in no yes; do adb shell cmd uimode night $m; sleep 2
for p in 1 2; do adb shell am force-stop ir.mjavadsf.mtask; adb shell am start -n ir.mjavadsf.mtask/ir.mjavadsf.mtask.timer.Show --ei page $p --ez dark $([ $m = yes ] && echo true || echo false); sleep 5; adb exec-out screencap -p > shots/w-$m-$p.png; done; done
adb logcat -d -b crash | tail -20 | sed 's/^/RESULT /'
