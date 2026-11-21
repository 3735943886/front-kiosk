#!/system/bin/sh
# Magisk late_start service: keep adbd listening on TCP 5555, always.
# phh-remotectl.rc resets persist.adb.tcp.port to 0 (and restarts adbd) whenever
# persist.sys.phh.remote=false is re-applied, e.g. when Phh Treble Settings is opened.
PORT=5555
[ "$(settings get global adb_enabled)" = 1 ] || settings put global adb_enabled 1
while :; do
  if [ "$(getprop persist.adb.tcp.port)" != "$PORT" ] || [ "$(getprop service.adb.tcp.port)" != "$PORT" ]; then
    setprop service.adb.tcp.port "$PORT"
    setprop persist.adb.tcp.port "$PORT"
    setprop ctl.restart adbd
    log -t adb5555 "adb tcp port reset to $PORT"
  fi
  resetprop -w persist.adb.tcp.port "$PORT" 2>/dev/null || sleep 30
done
