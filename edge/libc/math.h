#ifndef EDGE_MATH_H
#define EDGE_MATH_H
/* What the target has an instruction for is asked of the compiler; exp and log live in runtime.c. */
#define NAN __builtin_nanf("")
#define INFINITY __builtin_inff()
#define HUGE_VAL __builtin_huge_val()
#define isnan(x) __builtin_isnan(x)
#define isinf(x) __builtin_isinf(x)
#define isfinite(x) __builtin_isfinite(x)
#define signbit(x) __builtin_signbit(x)
double exp(double); double log(double); double pow(double, double);
double sqrt(double); double floor(double); double ceil(double); double trunc(double); double fabs(double);
double round(double); double rint(double); double nearbyint(double); double fmod(double, double); double copysign(double, double);
double sin(double); double cos(double); double tan(double); double asin(double); double acos(double); double atan(double); double atan2(double, double);
double sinh(double); double cosh(double); double tanh(double); double log2(double); double log10(double); double cbrt(double); double exp2(double);
double frexp(double, int *); double ldexp(double, int);
float sqrtf(float); float floorf(float); float ceilf(float); float fabsf(float); float truncf(float);
#endif
