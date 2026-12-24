#ifndef EDGE_TIME_H
#define EDGE_TIME_H
typedef long long time_t;
struct timespec { time_t tv_sec; long tv_nsec; };
#define CLOCK_REALTIME 0
#define CLOCK_MONOTONIC 1
int clock_gettime(int clock, struct timespec *now);
struct tm { int tm_sec, tm_min, tm_hour, tm_mday, tm_mon, tm_year, tm_wday, tm_yday, tm_isdst; long tm_gmtoff; };
time_t time(time_t *);
struct tm *localtime_r(const time_t *, struct tm *);
#endif
